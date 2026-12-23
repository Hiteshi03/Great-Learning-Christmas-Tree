import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Wish } from '../types/wish';
import { createOrnamentGroup, createRealisticChristmasTree } from '../utils/createChristmasTreeScene';

interface ThreeTreeStageProps {
  wishes: Wish[];
  autoSpin: boolean;
  onSelectWish: (wishId: number) => void;
}

export function ThreeTreeStage({ wishes, autoSpin, onSelectWish }: ThreeTreeStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tagRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const autoSpinRef = useRef(autoSpin);
  const onSelectWishRef = useRef(onSelectWish);
  const wishesRef = useRef(wishes);
  const rebuildOrnamentsRef = useRef<(() => void) | null>(null);
  const [webglError, setWebglError] = useState(false);

  autoSpinRef.current = autoSpin;
  onSelectWishRef.current = onSelectWish;
  wishesRef.current = wishes;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const width = stage.clientWidth || 1280;
    const height = stage.clientHeight || 800;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 2.3, 10.4);
    camera.lookAt(0, 0.35, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.domElement.className = 'block w-full h-full';
    stage.insertBefore(renderer.domElement, stage.firstChild);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const rig = createRealisticChristmasTree(scene);
    const { treeGroup } = rig;

    let ornamentMeshes: THREE.Group[] = [];

    function buildOrnaments() {
      ornamentMeshes.forEach((m) => treeGroup.remove(m));
      ornamentMeshes = [];

      wishesRef.current.forEach((wish) => {
        const group = createOrnamentGroup(wish.ornament, false);
        group.position.set(wish.px, wish.py, wish.pz);
        group.rotation.y = Math.atan2(wish.px, wish.pz);
        group.userData.wishId = wish.id;
        treeGroup.add(group);
        ornamentMeshes.push(group);
      });
    }

    rebuildOrnamentsRef.current = buildOrnaments;
    buildOrnaments();

    let isDragging = false;
    let dragMoved = false;
    let prevX = 0;
    let prevY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handlePointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('button')) return;
      isDragging = true;
      dragMoved = false;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const handlePointerUp = () => {
      isDragging = false;
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragMoved = true;
      treeGroup.rotation.y += dx * 0.01;
      camera.position.y = Math.max(1.2, Math.min(3.2, camera.position.y - dy * 0.01));
      camera.lookAt(0, 0.35, 0);
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const handleStageClick = (e: MouseEvent) => {
      if (dragMoved || (e.target as HTMLElement).closest('button')) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(ornamentMeshes, true);
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj && typeof obj.userData.wishId !== 'number') {
          obj = obj.parent;
        }
        const wishId = obj?.userData.wishId as number | undefined;
        if (typeof wishId === 'number') {
          onSelectWishRef.current(wishId);
        }
      }
    };

    stage.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove);
    stage.addEventListener('click', handleStageClick);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let clock = 0;
    let rafId = 0;
    const tempV = new THREE.Vector3();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!prefersReducedMotion) {
        clock += 0.02;
        if (autoSpinRef.current && !isDragging) treeGroup.rotation.y += 0.0032;
        rig.update(clock);
      }

      const w = stage.clientWidth;
      const h = stage.clientHeight;
      ornamentMeshes.forEach((group) => {
        const wishId = group.userData.wishId as number;
        const el = tagRefs.current.get(wishId);
        if (!el) return;
        group.getWorldPosition(tempV);
        const isFront = tempV.z > -0.2;
        tempV.project(camera);
        const left = (tempV.x * 0.5 + 0.5) * w;
        const top = (-tempV.y * 0.5 + 0.5) * h + 16;
        el.style.transform = `translate3d(${left}px, ${top}px, 0) translateX(-50%)`;
        el.style.opacity = isFront ? '1' : '0.25';
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      stage.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('click', handleStageClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      rebuildOrnamentsRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === stage) {
        stage.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    rebuildOrnamentsRef.current?.();
  }, [wishes]);

  return (
    <div id="tree-3d-stage" ref={stageRef} className="absolute inset-0 z-10">
      {webglError && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-light-surface-container-lowest/95 border border-light-outline-variant rounded-xl px-6 py-4 shadow-md text-center max-w-sm">
            <p className="font-title text-title-md text-light-on-surface">3D Tree View Unavailable</p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              You can still browse and hang wishes using the buttons around the room.
            </p>
          </div>
        </div>
      )}

      {/* Projected 3D Ornament Name Tags */}
      <div id="name-tags-layer" className="absolute inset-0 pointer-events-none overflow-hidden">
        {wishes.map((wish) => (
          <button
            key={wish.id}
            type="button"
            ref={(el) => {
              if (el) {
                tagRefs.current.set(wish.id, el);
              } else {
                tagRefs.current.delete(wish.id);
              }
            }}
            onClick={() => onSelectWish(wish.id)}
            style={{ top: 0, left: 0 }}
            className="pointer-events-auto absolute px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant shadow-sm font-label text-label-sm text-light-on-surface whitespace-nowrap hover:bg-light-surface-variant transition-colors cursor-pointer"
          >
            {wish.name.split(' ')[0]} · <span className="tabular-nums">{wish.likes}</span> ♥
          </button>
        ))}
      </div>
    </div>
  );
}
