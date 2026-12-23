import * as THREE from 'three';
import type { OrnamentId } from '../types/wish';
import { createSoftSpriteTexture, createStarGeometry } from './threeHelpers';

let cachedCandyTex: THREE.CanvasTexture | null = null;
let cachedSnowflakeTex: THREE.CanvasTexture | null = null;

function getCandyCaneTexture(): THREE.CanvasTexture {
  if (cachedCandyTex) return cachedCandyTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#FFFDFB';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#B91C1C';
    for (let i = -128; i < 256; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 15, 0);
      ctx.lineTo(i - 48, 128);
      ctx.lineTo(i - 63, 128);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 1);
  cachedCandyTex = tex;
  return tex;
}

function getSapphireSnowflakeTexture(): THREE.CanvasTexture {
  if (cachedSnowflakeTex) return cachedSnowflakeTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, '#3B82F6');
    bg.addColorStop(0.5, '#1D4ED8');
    bg.addColorStop(1, '#071952');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 256);

    const drawSnowflake = (cx: number, cy: number, r: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.stroke();

        // Chevron tips
        ctx.beginPath();
        ctx.moveTo(-r * 0.25, -r * 0.65);
        ctx.lineTo(0, -r * 0.48);
        ctx.lineTo(r * 0.25, -r * 0.65);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };

    // Equirectangular projection: front (x=128) and back (x=384)
    drawSnowflake(128, 128, 56);
    drawSnowflake(384, 128, 56);
  }
  const tex = new THREE.CanvasTexture(c);
  cachedSnowflakeTex = tex;
  return tex;
}

function addCapAndLoop(group: THREE.Group, capY: number, capColor = 0xd4a017, includeCap = true) {
  const mat = new THREE.MeshStandardMaterial({
    color: capColor,
    metalness: 0.78,
    roughness: 0.22,
  });
  if (includeCap) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.045, 12), mat);
    cap.position.y = capY;
    group.add(cap);
  }
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.007, 8, 14), mat);
  loop.position.y = capY + (includeCap ? 0.036 : 0.015);
  group.add(loop);
}

function createHeartGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, -0.14);
  s.bezierCurveTo(0.16, -0.04, 0.175, 0.11, 0.08, 0.145);
  s.bezierCurveTo(0.028, 0.16, 0, 0.115, 0, 0.082);
  s.bezierCurveTo(0, 0.115, -0.028, 0.16, -0.08, 0.145);
  s.bezierCurveTo(-0.175, 0.11, -0.16, -0.04, 0, -0.14);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.018,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

function createGingerbreadGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  // Start at top of neck/right shoulder
  s.moveTo(0.032, 0.045);
  // Right arm
  s.lineTo(0.125, 0.042);
  s.quadraticCurveTo(0.145, 0.02, 0.122, -0.005);
  s.lineTo(0.052, -0.008);
  // Right leg
  s.lineTo(0.075, -0.135);
  s.quadraticCurveTo(0.06, -0.16, 0.025, -0.14);
  s.lineTo(0, -0.072);
  // Left leg
  s.lineTo(-0.025, -0.14);
  s.quadraticCurveTo(-0.06, -0.16, -0.075, -0.135);
  s.lineTo(-0.052, -0.008);
  // Left arm
  s.lineTo(-0.122, -0.005);
  s.quadraticCurveTo(-0.145, 0.02, -0.125, 0.042);
  s.lineTo(-0.032, 0.045);
  // Head
  s.bezierCurveTo(-0.07, 0.06, -0.075, 0.155, 0, 0.155);
  s.bezierCurveTo(0.075, 0.155, 0.07, 0.06, 0.032, 0.045);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.038,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createStockingGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.055, 0.11);
  s.lineTo(0.065, 0.11);
  s.lineTo(0.065, -0.03);
  s.quadraticCurveTo(0.075, -0.065, 0.115, -0.095);
  s.quadraticCurveTo(0.135, -0.145, 0.06, -0.15);
  s.lineTo(-0.045, -0.125);
  s.quadraticCurveTo(-0.085, -0.105, -0.055, -0.045);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.052,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function createOrnamentGroup(ornamentId: OrnamentId, isPreview = false): THREE.Group {
  const group = new THREE.Group();
  const emissiveBoost = isPreview ? 0.38 : 0.16;

  switch (ornamentId) {
    case 'bauble': {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xb8293d,
        metalness: 0.5,
        roughness: 0.14,
        emissive: 0x8c1222,
        emissiveIntensity: emissiveBoost,
      });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.148, 24, 24), mat);
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.149, 0.008, 8, 28),
        new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.78, roughness: 0.22 }),
      );
      band.rotation.x = Math.PI / 2 - 0.16;
      group.add(sphere, band);
      addCapAndLoop(group, 0.155, 0xd4a017, true);
      break;
    }

    case 'emerald': {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x166534,
        metalness: 0.48,
        roughness: 0.15,
        emissive: 0x0b4224,
        emissiveIntensity: emissiveBoost,
      });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.148, 24, 24), mat);
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.78, roughness: 0.22 });
      const bandTop = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.007, 8, 24), goldMat);
      bandTop.rotation.x = Math.PI / 2 + 0.25;
      bandTop.position.y = 0.048;
      const bandBot = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.007, 8, 24), goldMat);
      bandBot.rotation.x = Math.PI / 2 - 0.25;
      bandBot.position.y = -0.048;
      group.add(sphere, bandTop, bandBot);
      addCapAndLoop(group, 0.155, 0xd4a017, true);
      break;
    }

    case 'star': {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        metalness: 0.72,
        roughness: 0.2,
        emissive: 0xca8a04,
        emissiveIntensity: isPreview ? 0.5 : 0.25,
      });
      const star = new THREE.Mesh(createStarGeometry(0.185, 0.085, 0.052), mat);
      group.add(star);
      addCapAndLoop(group, 0.18, 0xd4a017, false);
      break;
    }

    case 'bell': {
      const pts = [
        new THREE.Vector2(0.001, 0.14),
        new THREE.Vector2(0.048, 0.132),
        new THREE.Vector2(0.082, 0.075),
        new THREE.Vector2(0.102, -0.02),
        new THREE.Vector2(0.148, -0.095),
        new THREE.Vector2(0.158, -0.115),
        new THREE.Vector2(0.132, -0.115),
      ];
      const bellMat = new THREE.MeshStandardMaterial({
        color: 0xeab308,
        metalness: 0.78,
        roughness: 0.2,
        emissive: 0x92400e,
        emissiveIntensity: emissiveBoost,
      });
      const bell = new THREE.Mesh(new THREE.LatheGeometry(pts, 22), bellMat);
      const clapper = new THREE.Mesh(
        new THREE.SphereGeometry(0.038, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4 }),
      );
      clapper.position.y = -0.125;

      // Holly leaves + berries on crown
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55 });
      const leafGeo = new THREE.SphereGeometry(0.045, 10, 10);
      const leafL = new THREE.Mesh(leafGeo, leafMat);
      leafL.scale.set(1.25, 0.42, 0.65);
      leafL.position.set(-0.055, 0.135, 0.035);
      leafL.rotation.z = 0.4;
      const leafR = new THREE.Mesh(leafGeo, leafMat);
      leafR.scale.set(1.25, 0.42, 0.65);
      leafR.position.set(0.055, 0.135, 0.035);
      leafR.rotation.z = -0.4;

      const berryMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 });
      const berry1 = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), berryMat);
      berry1.position.set(0, 0.145, 0.05);
      const berry2 = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), berryMat);
      berry2.position.set(-0.026, 0.132, 0.052);

      group.add(bell, clapper, leafL, leafR, berry1, berry2);
      addCapAndLoop(group, 0.155, 0xb45309, false);
      break;
    }

    case 'snowflake': {
      const mat = new THREE.MeshStandardMaterial({
        map: getSapphireSnowflakeTexture(),
        metalness: 0.35,
        roughness: 0.18,
        emissive: 0x0e39a9,
        emissiveIntensity: isPreview ? 0.35 : 0.18,
      });
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.148, 24, 24), mat);
      // Orient front snowflake toward +Z
      globe.rotation.y = -Math.PI / 2;
      group.add(globe);
      addCapAndLoop(group, 0.155, 0xe2e8f0, true);
      break;
    }

    case 'gingerbread': {
      const cookieMat = new THREE.MeshStandardMaterial({
        color: 0xb4622a,
        roughness: 0.72,
        metalness: 0.05,
        emissive: 0x78350f,
        emissiveIntensity: isPreview ? 0.25 : 0.08,
      });
      const body = new THREE.Mesh(createGingerbreadGeometry(), cookieMat);
      group.add(body);

      const icingMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.45 });
      const eyeGeo = new THREE.SphereGeometry(0.011, 8, 8);
      const eyeL = new THREE.Mesh(eyeGeo, icingMat);
      eyeL.position.set(-0.022, 0.105, 0.032);
      const eyeR = new THREE.Mesh(eyeGeo, icingMat);
      eyeR.position.set(0.022, 0.105, 0.032);

      // Icing smile
      const smile = new THREE.Mesh(
        new THREE.TorusGeometry(0.022, 0.005, 6, 12, Math.PI),
        icingMat,
      );
      smile.rotation.z = Math.PI;
      smile.position.set(0, 0.082, 0.031);

      // Red bowtie
      const bowMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
      const bow = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.02, 0.018), bowMat);
      bow.position.set(0, 0.04, 0.032);

      // Icing buttons
      const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), icingMat);
      btn1.position.set(0, 0.002, 0.032);
      const btn2 = new THREE.Mesh(
        new THREE.SphereGeometry(0.013, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.4 }),
      );
      btn2.position.set(0, -0.035, 0.032);

      group.add(eyeL, eyeR, smile, bow, btn1, btn2);
      addCapAndLoop(group, 0.165, 0xb45309, false);
      break;
    }

    case 'heart': {
      const heartMat = new THREE.MeshStandardMaterial({
        color: 0xc85a32,
        roughness: 0.25,
        metalness: 0.18,
        emissive: 0x7c2d12,
        emissiveIntensity: isPreview ? 0.35 : 0.15,
      });
      const heart = new THREE.Mesh(createHeartGeometry(), heartMat);
      group.add(heart);

      // Cream icing dot outline along heart front
      const dotGeo = new THREE.SphereGeometry(0.009, 6, 6);
      const dotMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.5 });
      const pts: Array<[number, number]> = [
        [0, -0.105],
        [0.055, -0.065],
        [0.105, -0.005],
        [0.115, 0.06],
        [0.08, 0.105],
        [0.025, 0.085],
        [0, 0.055],
        [-0.025, 0.085],
        [-0.08, 0.105],
        [-0.115, 0.06],
        [-0.105, -0.005],
        [-0.055, -0.065],
      ];
      pts.forEach(([x, y]) => {
        const dot = new THREE.Mesh(dotGeo, dotMat);
        dot.position.set(x, y, 0.048);
        group.add(dot);
      });

      addCapAndLoop(group, 0.13, 0xb45309, false);
      break;
    }

    case 'candy': {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.042, -0.16, 0),
        new THREE.Vector3(0.042, 0.05, 0),
        new THREE.Vector3(0.025, 0.125, 0),
        new THREE.Vector3(-0.032, 0.14, 0),
        new THREE.Vector3(-0.075, 0.095, 0),
      ]);
      const cane = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 26, 0.03, 12, false),
        new THREE.MeshStandardMaterial({
          map: getCandyCaneTexture(),
          roughness: 0.2,
          metalness: 0.1,
          emissive: 0x991b1b,
          emissiveIntensity: isPreview ? 0.28 : 0.1,
        }),
      );

      // Green festive bow on stem
      const bowMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.45 });
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), bowMat);
      knot.position.set(0.042, 0.0, 0.024);
      const wingGeo = new THREE.ConeGeometry(0.028, 0.055, 10);
      const wingL = new THREE.Mesh(wingGeo, bowMat);
      wingL.rotation.z = -Math.PI / 2;
      wingL.position.set(0.008, 0.0, 0.024);
      const wingR = new THREE.Mesh(wingGeo, bowMat);
      wingR.rotation.z = Math.PI / 2;
      wingR.position.set(0.076, 0.0, 0.024);

      group.add(cane, knot, wingL, wingR);
      addCapAndLoop(group, 0.155, 0xb45309, false);
      break;
    }

    case 'stocking': {
      const sockMat = new THREE.MeshStandardMaterial({
        color: 0xb91c1c,
        roughness: 0.65,
        metalness: 0.08,
        emissive: 0x7f1d1d,
        emissiveIntensity: isPreview ? 0.3 : 0.12,
      });
      const sock = new THREE.Mesh(createStockingGeometry(), sockMat);

      // Fluffy white/cream fur cuff at top
      const cuff = new THREE.Mesh(
        new THREE.BoxGeometry(0.155, 0.062, 0.092),
        new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.85 }),
      );
      cuff.position.set(-0.015, 0.105, 0);

      // Gold heel/toe stitch accent
      const goldTrim = new THREE.Mesh(
        new THREE.TorusGeometry(0.032, 0.006, 6, 12, Math.PI * 0.7),
        new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.6, roughness: 0.3 }),
      );
      goldTrim.position.set(0.01, -0.055, 0.042);

      group.add(sock, cuff, goldTrim);
      addCapAndLoop(group, 0.145, 0xd4a017, false);
      break;
    }
  }

  if (isPreview) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createSoftSpriteTexture(0.95),
        color: 0xffe082,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    halo.scale.set(0.68, 0.68, 1);
    group.add(halo);
  }

  group.scale.setScalar(0.56);
  return group;
}
