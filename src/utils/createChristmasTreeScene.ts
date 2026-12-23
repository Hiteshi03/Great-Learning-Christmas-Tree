import * as THREE from 'three';
import { createPineFoliageTexture, createSoftSpriteTexture, createStarGeometry } from './threeHelpers';
export { createOrnamentGroup } from './createOrnamentMesh';

export interface RealisticTreeRig {
  treeGroup: THREE.Group;
  foliageMeshes: THREE.Object3D[];
  update: (clock: number) => void;
}

export function createRealisticChristmasTree(scene: THREE.Scene): RealisticTreeRig {
  // Warm Hearth & Window Lighting (from original Stitch 3D scene)
  scene.add(new THREE.AmbientLight(0xfff3e0, 0.72));
  const hearthLight = new THREE.PointLight(0xff9e44, 1.8, 16);
  hearthLight.position.set(4.5, 2.2, 3.8);
  scene.add(hearthLight);

  const windowLight = new THREE.DirectionalLight(0xb3d4fc, 0.85);
  windowLight.position.set(-5, 5, 3);
  scene.add(windowLight);

  const starLight = new THREE.PointLight(0xffd54f, 1.7, 7);
  starLight.position.set(0.18, 3.3, 0.5);
  scene.add(starLight);

  // Position treeGroup directly over the center of the round green rug
  const treeGroup = new THREE.Group();
  treeGroup.position.set(0.18, -0.36, 0);
  scene.add(treeGroup);

  // Soft Radial Contact Shadow on the Rug
  const shadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 4.4),
    new THREE.MeshBasicMaterial({
      map: createSoftSpriteTexture(0.72),
      color: 0x040b06,
      transparent: true,
      depthWrite: false,
    }),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -1.77;
  treeGroup.add(shadowDisc);

  // Textured Bark Trunk visibly seated on the rug
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.34, 1.28, 16),
    new THREE.MeshStandardMaterial({ color: 0x4a2e1f, roughness: 0.95 }),
  );
  trunk.position.y = -1.14;
  treeGroup.add(trunk);

  // 9 Overlapping Sculpted Evergreen Bough Tiers with Pine-Needle Texture
  const pineTex = createPineFoliageTexture();
  const boughColors = [0x0d4b29, 0x115932, 0x15683b];
  const foliageMeshes: THREE.Object3D[] = [];

  const tierCount = 9;
  for (let tIdx = 0; tIdx < tierCount; tIdx++) {
    const t = tIdx / (tierCount - 1);
    const r = (1 - t * 0.84) * 1.66;
    const h = 1.0 - t * 0.4;
    const y = -0.5 + t * 3.45;

    const geo = new THREE.ConeGeometry(r, h, 36, 4, false);
    const pos = geo.attributes.position;
    for (let v = 0; v < pos.count; v++) {
      const vx = pos.getX(v);
      const vy = pos.getY(v);
      const vz = pos.getZ(v);
      const dist = Math.sqrt(vx * vx + vz * vz);
      if (dist > 0.05) {
        const ang = Math.atan2(vz, vx);
        const wave = 1 + 0.09 * Math.sin(ang * (10 - Math.floor(t * 4)) + tIdx * 1.4);
        const droop = (dist / r) * 0.13;
        pos.setXYZ(v, vx * wave, vy - droop, vz * wave);
      }
    }
    geo.computeVertexNormals();

    const tierMesh = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        map: pineTex,
        color: boughColors[tIdx % boughColors.length],
        roughness: 0.9,
        metalness: 0.02,
      }),
    );
    tierMesh.position.y = y;
    treeGroup.add(tierMesh);
    foliageMeshes.push(tierMesh);
  }

  // Glowing 5-Pointed 3D Star Topper
  const topper = new THREE.Mesh(
    createStarGeometry(0.36, 0.16, 0.09),
    new THREE.MeshStandardMaterial({
      color: 0xffe082,
      emissive: 0xe6a817,
      emissiveIntensity: 0.95,
      metalness: 0.35,
      roughness: 0.2,
    }),
  );
  topper.position.y = 3.36;
  treeGroup.add(topper);

  const starHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createSoftSpriteTexture(0.85),
      color: 0xffe082,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    }),
  );
  starHalo.position.y = 3.36;
  starHalo.scale.set(1.25, 1.25, 1);
  treeGroup.add(starHalo);

  // Warm Twinkling Fairy Lights nestled along the pine boughs
  const fairyLights: THREE.Mesh[] = [];
  const bulbGeo = new THREE.SphereGeometry(0.036, 8, 8);
  for (let i = 0; i < 64; i++) {
    const t = i / 63;
    const y = -0.68 + t * 3.72;
    const radius = (1 - t * 0.85) * 1.72;
    const angle = t * Math.PI * 11;
    const bulb = new THREE.Mesh(
      bulbGeo,
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfff3c4 : 0xfbbf24 }),
    );
    bulb.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    bulb.userData.phase = i * 0.38;
    treeGroup.add(bulb);
    fairyLights.push(bulb);
  }

  // Subtle Golden Spiral Sparkle Trail
  const sparkleCount = 140;
  const sparklePos = new Float32Array(sparkleCount * 3);
  for (let i = 0; i < sparkleCount; i++) {
    const t = i / (sparkleCount - 1);
    const y = -0.68 + t * 3.85;
    const radius = (1 - t * 0.86) * 1.8 + (Math.random() - 0.5) * 0.08;
    const angle = t * Math.PI * 7.5 + (Math.random() - 0.5) * 0.16;
    sparklePos[i * 3] = Math.cos(angle) * radius;
    sparklePos[i * 3 + 1] = y;
    sparklePos[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const sparkleGeo = new THREE.BufferGeometry();
  sparkleGeo.setAttribute('position', new THREE.BufferAttribute(sparklePos, 3));
  const sparkleMat = new THREE.PointsMaterial({
    size: 0.1,
    map: createSoftSpriteTexture(1.0),
    color: 0xffe58f,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  treeGroup.add(new THREE.Points(sparkleGeo, sparkleMat));

  // Detailed Realistic 3D Steam Train + Wooden Track on the Rug
  const trainGroup = new THREE.Group();
  trainGroup.position.y = -1.75;
  treeGroup.add(trainGroup);

  const trackRadius = 1.66;
  const railMat = new THREE.MeshStandardMaterial({ color: 0x7a4e2d, metalness: 0.35, roughness: 0.55 });
  const outerRail = new THREE.Mesh(new THREE.TorusGeometry(trackRadius + 0.065, 0.018, 8, 72), railMat);
  outerRail.rotation.x = Math.PI / 2;
  const innerRail = new THREE.Mesh(new THREE.TorusGeometry(trackRadius - 0.065, 0.018, 8, 72), railMat);
  innerRail.rotation.x = Math.PI / 2;
  trainGroup.add(outerRail, innerRail);

  const tieMat = new THREE.MeshStandardMaterial({ color: 0x4a2e1b, roughness: 0.88 });
  const tieGeo = new THREE.BoxGeometry(0.2, 0.022, 0.048);
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    const tie = new THREE.Mesh(tieGeo, tieMat);
    tie.position.set(Math.cos(a) * trackRadius, -0.008, Math.sin(a) * trackRadius);
    tie.rotation.y = -a;
    trainGroup.add(tie);
  }

  const wheelGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.19, 14);
  wheelGeo.rotateX(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x262626, metalness: 0.6, roughness: 0.35 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xd4a017, metalness: 0.7, roughness: 0.25 });

  function addWheels(car: THREE.Group, xs: number[]) {
    xs.forEach((wx) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.042, 0);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 10), rimMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.042, 0);
      car.add(w, hub);
    });
  }

  const loco = new THREE.Group();
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.05, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x1f1f1f, roughness: 0.6 }),
  );
  chassis.position.y = 0.065;
  const boiler = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.25, 16),
    new THREE.MeshStandardMaterial({ color: 0x9e2a2b, metalness: 0.3, roughness: 0.4 }),
  );
  boiler.rotation.z = Math.PI / 2;
  boiler.position.set(0.05, 0.145, 0);

  const goldBand = new THREE.Mesh(new THREE.CylinderGeometry(0.079, 0.079, 0.025, 16), rimMat);
  goldBand.rotation.z = Math.PI / 2;
  goldBand.position.set(0.08, 0.145, 0);

  const cab = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.19, 0.17),
    new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.45 }),
  );
  cab.position.set(-0.12, 0.18, 0);
  const cabRoof = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.025, 0.19),
    new THREE.MeshStandardMaterial({ color: 0xd4a017, metalness: 0.5, roughness: 0.3 }),
  );
  cabRoof.position.set(-0.12, 0.285, 0);

  const smokestack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.022, 0.11, 12),
    new THREE.MeshStandardMaterial({ color: 0x262626, metalness: 0.5, roughness: 0.4 }),
  );
  smokestack.position.set(0.12, 0.24, 0);

  const headlamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.026, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xfff3c4 }),
  );
  headlamp.position.set(0.185, 0.155, 0);

  const cowcatcher = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.11, 4), rimMat);
  cowcatcher.rotation.z = -Math.PI / 2;
  cowcatcher.rotation.x = Math.PI / 4;
  cowcatcher.position.set(0.22, 0.06, 0);

  loco.add(chassis, boiler, goldBand, cab, cabRoof, smokestack, headlamp, cowcatcher);
  addWheels(loco, [-0.14, 0, 0.13]);

  const steamPuffs: THREE.Sprite[] = [];
  const steamTex = createSoftSpriteTexture(0.7);
  for (let s = 0; s < 5; s++) {
    const puff = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: steamTex, color: 0xf8fafc, transparent: true, opacity: 0.5 }),
    );
    puff.userData.offset = s / 5;
    loco.add(puff);
    steamPuffs.push(puff);
  }

  function createCargoCar(bodyColor: number, cargoColor: number, hasMiniTree: boolean) {
    const car = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.11, 0.16),
      new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.45 }),
    );
    base.position.y = 0.11;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.025, 0.17), rimMat);
    trim.position.y = 0.165;
    car.add(base, trim);

    if (hasMiniTree) {
      const miniTree = new THREE.Mesh(
        new THREE.ConeGeometry(0.065, 0.16, 12),
        new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.8 }),
      );
      miniTree.position.set(0, 0.24, 0);
      car.add(miniTree);
    } else {
      const parcel1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.09, 0.11),
        new THREE.MeshStandardMaterial({ color: cargoColor, roughness: 0.5 }),
      );
      parcel1.position.set(-0.06, 0.2, 0);
      const parcel2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 0.07, 0.09),
        new THREE.MeshStandardMaterial({ color: 0xb8293d, roughness: 0.5 }),
      );
      parcel2.position.set(0.07, 0.19, 0);
      car.add(parcel1, parcel2);
    }
    addWheels(car, [-0.1, 0.1]);
    return car;
  }

  const trainCars = [
    loco,
    createCargoCar(0x14532d, 0xd4a017, false),
    createCargoCar(0x9e2a2b, 0xfef3c7, true),
  ];
  trainCars.forEach((c) => trainGroup.add(c));

  // Abundant, Cohesive Gift Clusters piled warmly around the base of the tree
  function addGift(
    x: number,
    z: number,
    w: number,
    h: number,
    d: number,
    boxColor: number,
    ribbonColor: number,
    rotY: number,
    baseY = -1.78,
  ) {
    const g = new THREE.Group();
    g.position.set(x, baseY + h / 2, z);
    g.rotation.y = rotY;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: boxColor, roughness: 0.55 }),
    );
    const r1 = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.015, h + 0.012, w * 0.18),
      new THREE.MeshStandardMaterial({ color: ribbonColor, roughness: 0.35 }),
    );
    const r2 = new THREE.Mesh(
      new THREE.BoxGeometry(d * 0.18, h + 0.012, d + 0.015),
      new THREE.MeshStandardMaterial({ color: ribbonColor, roughness: 0.35 }),
    );
    const bow = new THREE.Mesh(
      new THREE.TorusGeometry(w * 0.14, 0.02, 8, 14),
      new THREE.MeshStandardMaterial({ color: ribbonColor, roughness: 0.35 }),
    );
    bow.rotation.x = Math.PI / 2;
    bow.position.y = h / 2 + 0.018;
    g.add(box, r1, r2, bow);
    treeGroup.add(g);
  }

  // Front-left cozy gift pile (nested + stacked)
  addGift(-0.56, 0.72, 0.38, 0.28, 0.36, 0xe8d5b7, 0xb8293d, 0.28);
  addGift(-0.54, 0.72, 0.24, 0.18, 0.24, 0x9e2a2b, 0xd4a017, 0.62, -1.78 + 0.28);
  addGift(-0.92, 0.48, 0.32, 0.24, 0.3, 0x166534, 0xd4a017, -0.35);
  addGift(-0.84, 0.82, 0.24, 0.2, 0.24, 0xd4a017, 0x7d1017, 0.12);

  // Front-center & front-right abundant cluster
  addGift(-0.14, 0.88, 0.36, 0.22, 0.3, 0x0e39a9, 0xfef3c7, -0.18);
  addGift(-0.12, 0.88, 0.22, 0.16, 0.2, 0xfef3c7, 0x0e39a9, 0.22, -1.78 + 0.22);
  addGift(0.32, 0.82, 0.34, 0.26, 0.32, 0xb8293d, 0xfef3c7, 0.42);
  addGift(0.68, 0.66, 0.38, 0.3, 0.34, 0x14532d, 0xe6be53, -0.26);
  addGift(0.68, 0.66, 0.24, 0.18, 0.22, 0xe6be53, 0x9e2a2b, 0.18, -1.78 + 0.3);
  addGift(0.98, 0.36, 0.28, 0.22, 0.28, 0xf3e8d2, 0x166534, 0.55);

  // Side & back clusters so all 360° angles look richly gift-laden
  addGift(0.84, -0.42, 0.36, 0.26, 0.34, 0x9e2a2b, 0xd4a017, 0.22);
  addGift(0.86, -0.42, 0.22, 0.16, 0.22, 0x0e39a9, 0xfef3c7, -0.35, -1.78 + 0.26);
  addGift(0.54, -0.78, 0.32, 0.24, 0.3, 0x166534, 0xfef3c7, -0.48);
  addGift(0.08, -0.9, 0.38, 0.28, 0.34, 0xd4a017, 0x7d1017, 0.15);
  addGift(-0.42, -0.82, 0.34, 0.24, 0.32, 0x0e39a9, 0xd4a017, 0.65);
  addGift(-0.82, -0.46, 0.36, 0.28, 0.32, 0xb8293d, 0xfef3c7, -0.22);
  addGift(-0.82, -0.46, 0.22, 0.18, 0.2, 0xf4ead8, 0x166534, 0.4, -1.78 + 0.28);
  addGift(-1.02, -0.02, 0.28, 0.2, 0.28, 0x14532d, 0xd4a017, 0.3);

  function update(clock: number) {
    topper.rotation.y += 0.018;
    starHalo.scale.setScalar(1.2 + 0.14 * Math.sin(clock * 2.4));

    fairyLights.forEach((b) => {
      const s = 0.8 + 0.35 * Math.sin(clock * 2.2 + (b.userData.phase as number));
      b.scale.set(s, s, s);
    });

    const baseAngle = clock * 0.42;
    trainCars.forEach((car, idx) => {
      const a = baseAngle - idx * 0.25;
      car.position.set(Math.cos(a) * trackRadius, 0.01, Math.sin(a) * trackRadius);
      car.rotation.y = -a + Math.PI / 2;
    });

    steamPuffs.forEach((puff) => {
      const life = (clock * 0.35 + (puff.userData.offset as number)) % 1;
      puff.position.set(0.12 - life * 0.18, 0.31 + life * 0.32, 0);
      const ps = 0.06 + life * 0.12;
      puff.scale.set(ps, ps, 1);
      (puff.material as THREE.SpriteMaterial).opacity = (1 - life) * 0.48;
    });

    sparkleMat.opacity = 0.65 + 0.22 * Math.sin(clock * 2.5);
  }

  return { treeGroup, foliageMeshes, update };
}
