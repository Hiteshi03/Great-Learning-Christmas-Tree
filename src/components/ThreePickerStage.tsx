import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { OrnamentId, Wish } from '../types/wish';
import { createOrnamentGroup, createRealisticChristmasTree } from '../utils/createChristmasTreeScene';

export interface PlacementPoint {
  x: number;
  y: number;
  z: number;
}

interface ThreePickerStageProps {
  selectedOrnament: OrnamentId;
  existingWishes: Wish[];
  point: PlacementPoint;
  onChangePoint: (next: PlacementPoint) => void;
}

export function ThreePickerStage({
  selectedOrnament,
  existingWishes,
  point,
  onChangePoint,
}: ThreePickerStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const treeGroupRef = useRef<THREE.Group | null>(null);
  const previewOrnRef = useRef<THREE.Group | null>(null);
  const existingGroupRef = useRef<THREE.Group | null>(null);
  const pointRef = useRef(point);
  const onChangePointRef = useRef(onChangePoint);
  const [webglError, setWebglError] = useState(false);

  pointRef.current = point;
  onChangePointRef.current = onChangePoint;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const w = stage.clientWidth || 760;
    const h = stage.clientHeight || 460;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0.18, 2.05, 9.6);
    camera.lookAt(0.18, 0.45, 0);

    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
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

    // Use the exact same realistic tree rig as the main 3D room
    const rig = createRealisticChristmasTree(scene);
    const { treeGroup, foliageMeshes } = rig;
    treeGroupRef.current = treeGroup;

    // Container for existing ornaments on the tree so user sees occupied spots
    const existingGroup = new THREE.Group();
    existingGroupRef.current = existingGroup;
    treeGroup.add(existingGroup);

    existingWishes.forEach((wish) => {
      const orn = createOrnamentGroup(wish.ornament, false);
      orn.position.set(wish.px, wish.py, wish.pz);
      orn.rotation.y = Math.atan2(wish.px, wish.pz);
      existingGroup.add(orn);
    });

    // User's live highlighted ornament preview
    const previewOrn = createOrnamentGroup(selectedOrnament, true);
    previewOrn.position.set(pointRef.current.x, pointRef.current.y, pointRef.current.z);
    previewOrn.rotation.y = Math.atan2(pointRef.current.x, pointRef.current.z);
    previewOrnRef.current = previewOrn;
    treeGroup.add(previewOrn);

    let isDragging = false;
    let dragMoved = false;
    let prevX = 0;
    let prevY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handlePointerDown = (e: PointerEvent) => {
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
      treeGroup.rotation.y += dx * 0.012;
      camera.position.y = Math.max(1.0, Math.min(3.2, camera.position.y - dy * 0.01));
      camera.lookAt(0.18, 0.45, 0);
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const handleClick = (e: MouseEvent) => {
      if (dragMoved) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(foliageMeshes, false);
      if (hits.length > 0) {
        const localPt = treeGroup.worldToLocal(hits[0].point.clone());
        // Nudge outward radially from tree trunk so ornament hangs cleanly on the outer needles
        const radial = new THREE.Vector3(localPt.x, 0, localPt.z);
        if (radial.lengthSq() > 0.0001) {
          radial.normalize().multiplyScalar(0.14);
          localPt.add(radial);
        }
        const next = {
          x: Number(localPt.x.toFixed(3)),
          y: Number(localPt.y.toFixed(3)),
          z: Number(localPt.z.toFixed(3)),
        };
        if (previewOrnRef.current) {
          previewOrnRef.current.position.set(next.x, next.y, next.z);
          previewOrnRef.current.rotation.y = Math.atan2(next.x, next.z);
        }
        onChangePointRef.current(next);
      }
    };

    stage.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove);
    stage.addEventListener('click', handleClick);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let clock = 0;
    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!prefersReducedMotion) {
        clock += 0.02;
        rig.update(clock);
        if (previewOrnRef.current) {
          const pulse = 0.56 * (1.06 + 0.07 * Math.sin(clock * 4));
          previewOrnRef.current.scale.setScalar(pulse);
        }
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const nw = stage.clientWidth;
      const nh = stage.clientHeight;
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      stage.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('click', handleClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      treeGroupRef.current = null;
      previewOrnRef.current = null;
      existingGroupRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === stage) {
        stage.removeChild(renderer.domElement);
      }
    };
    // Initialize picker scene once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const treeGroup = treeGroupRef.current;
    if (!treeGroup) return;
    if (previewOrnRef.current) {
      treeGroup.remove(previewOrnRef.current);
    }
    const nextOrn = createOrnamentGroup(selectedOrnament, true);
    nextOrn.position.set(pointRef.current.x, pointRef.current.y, pointRef.current.z);
    nextOrn.rotation.y = Math.atan2(pointRef.current.x, pointRef.current.z);
    previewOrnRef.current = nextOrn;
    treeGroup.add(nextOrn);
  }, [selectedOrnament]);

  useEffect(() => {
    const existingGroup = existingGroupRef.current;
    if (!existingGroup) return;
    existingGroup.clear();
    existingWishes.forEach((wish) => {
      const orn = createOrnamentGroup(wish.ornament, false);
      orn.position.set(wish.px, wish.py, wish.pz);
      orn.rotation.y = Math.atan2(wish.px, wish.pz);
      existingGroup.add(orn);
    });
  }, [existingWishes]);

  useEffect(() => {
    const ornMesh = previewOrnRef.current;
    if (ornMesh) {
      ornMesh.position.set(point.x, point.y, point.z);
      ornMesh.rotation.y = Math.atan2(point.x, point.z);
    }
  }, [point]);

  return (
    <div id="picker-3d-stage" ref={stageRef} className="absolute inset-0 z-10">
      <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant font-label text-label-sm text-light-on-surface pointer-events-none">
        <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
          360
        </span>
        <span>Drag to rotate · Click any branch to move ornament</span>
      </div>

      {webglError && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-light-surface-container-lowest/95 border border-light-outline-variant rounded-xl px-5 py-3 shadow-md text-center max-w-xs">
            <p className="font-title text-title-md text-light-on-surface">Default Placement Ready</p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Click “Place on Tree” below to hang your ornament.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
