import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface SectionAnchor {
  id: string;
  stage: number;
}

interface TramaCanvas3DProps {
  sectionRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
}

const PARTICLE_COUNT = 4200;

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createIconTileTexture(kind: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  // Outer soft glow
  const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
  grad.addColorStop(0, 'rgba(184, 249, 71, 0.28)');
  grad.addColorStop(0.65, 'rgba(56, 229, 120, 0.10)');
  grad.addColorStop(1, 'rgba(56, 229, 120, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // Rounded glass square
  const x = 26;
  const y = 26;
  const s = 76;
  const r = 18;
  ctx.beginPath();
  ctx.roundRect(x, y, s, s, r);
  ctx.fillStyle = 'rgba(18, 30, 18, 0.78)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(184, 249, 71, 0.55)';
  ctx.stroke();

  // Inner icon glyph
  ctx.strokeStyle = '#D7FF82';
  ctx.fillStyle = '#D7FF82';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cx = 64;
  const cy = 64;

  switch (kind % 6) {
    case 0: // Database cylinder
      ctx.beginPath();
      ctx.ellipse(cx, cy - 11, 14, 5.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy - 11);
      ctx.lineTo(cx - 14, cy + 11);
      ctx.ellipse(cx, cy + 11, 14, 5.5, 0, Math.PI, 0, true);
      ctx.lineTo(cx + 14, cy - 11);
      ctx.stroke();
      break;
    case 1: // Table grid
      ctx.strokeRect(cx - 14, cy - 12, 28, 24);
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy - 3);
      ctx.lineTo(cx + 14, cy - 3);
      ctx.moveTo(cx - 2, cy - 12);
      ctx.lineTo(cx - 2, cy + 12);
      ctx.stroke();
      break;
    case 2: // Chart bars
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy + 12);
      ctx.lineTo(cx - 12, cy + 2);
      ctx.moveTo(cx, cy + 12);
      ctx.lineTo(cx, cy - 11);
      ctx.moveTo(cx + 12, cy + 12);
      ctx.lineTo(cx + 12, cy - 4);
      ctx.stroke();
      break;
    case 3: // Cloud / sync node
      ctx.beginPath();
      ctx.arc(cx - 5, cy + 2, 9, Math.PI * 0.5, Math.PI * 1.65);
      ctx.arc(cx + 3, cy - 4, 10, Math.PI * 1.1, Math.PI * 1.95);
      ctx.arc(cx + 10, cy + 3, 7, Math.PI * 1.5, Math.PI * 0.5);
      ctx.closePath();
      ctx.stroke();
      break;
    case 4: // Document lines
      ctx.strokeRect(cx - 11, cy - 14, 22, 28);
      ctx.beginPath();
      ctx.moveTo(cx - 6, cy - 5);
      ctx.lineTo(cx + 6, cy - 5);
      ctx.moveTo(cx - 6, cy + 2);
      ctx.lineTo(cx + 6, cy + 2);
      ctx.moveTo(cx - 6, cy + 9);
      ctx.lineTo(cx + 2, cy + 9);
      ctx.stroke();
      break;
    default: // Spark / lightning node
      ctx.beginPath();
      ctx.moveTo(cx + 2, cy - 14);
      ctx.lineTo(cx - 10, cy + 2);
      ctx.lineTo(cx, cy + 2);
      ctx.lineTo(cx - 2, cy + 14);
      ctx.lineTo(cx + 10, cy - 2);
      ctx.lineTo(cx, cy - 2);
      ctx.closePath();
      ctx.stroke();
      break;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const TramaCanvas3D: React.FC<TramaCanvas3DProps> = ({ sectionRefs }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Precompute target states for PARTICLE_COUNT particles
    const heroPos = new Float32Array(PARTICLE_COUNT * 3);
    const corePos = new Float32Array(PARTICLE_COUNT * 3);
    const terrainPos = new Float32Array(PARTICLE_COUNT * 3);
    const shieldPos = new Float32Array(PARTICLE_COUNT * 3);
    const globePos = new Float32Array(PARTICLE_COUNT * 3);
    const plansPos = new Float32Array(PARTICLE_COUNT * 3);
    const rootsPos = new Float32Array(PARTICLE_COUNT * 3);

    const heroHeat = new Float32Array(PARTICLE_COUNT);
    const coreHeat = new Float32Array(PARTICLE_COUNT);
    const terrainHeat = new Float32Array(PARTICLE_COUNT);
    const shieldHeat = new Float32Array(PARTICLE_COUNT);
    const globeHeat = new Float32Array(PARTICLE_COUNT);
    const plansHeat = new Float32Array(PARTICLE_COUNT);
    const rootsHeat = new Float32Array(PARTICLE_COUNT);

    const terrainCols = 70;
    const terrainRows = 60;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const r1 = seededRandom(i * 1.13 + 1);
      const r2 = seededRandom(i * 2.37 + 7);
      const r3 = seededRandom(i * 3.71 + 19);
      const r4 = seededRandom(i * 5.19 + 31);

      // 0: HERO - Ambient organic spores + luminous center canopy
      {
        const isCanopy = i < PARTICLE_COUNT * 0.25;
        if (isCanopy) {
          const angle = r1 * Math.PI * 2;
          const dist = Math.pow(r2, 0.7) * 5.5;
          heroPos[i3] = Math.cos(angle) * dist * 1.5;
          heroPos[i3 + 1] = Math.sin(angle) * dist * 0.6 + 1.4;
          heroPos[i3 + 2] = (r3 - 0.5) * 4.0 - 1.0;
          heroHeat[i] = 0.5 + r4 * 0.5;
        } else {
          heroPos[i3] = (r1 - 0.5) * 18.0;
          heroPos[i3 + 1] = (r2 - 0.5) * 10.5;
          heroPos[i3 + 2] = (r3 - 0.5) * 9.0 - 2.0;
          heroHeat[i] = r4 * 0.65;
        }
      }

      // 1: CONECTAR - Núcleo (Dense radiant sphere + radial fiber halo)
      {
        const isAmbient = i > PARTICLE_COUNT * 0.84;
        if (isAmbient) {
          const theta = r1 * Math.PI * 2;
          const rad = 2.6 + r2 * 4.2;
          corePos[i3] = Math.cos(theta) * rad;
          corePos[i3 + 1] = (r3 - 0.5) * 6.5;
          corePos[i3 + 2] = Math.sin(theta) * rad * 0.7 - 1.5;
          coreHeat[i] = 0.25 + r4 * 0.35;
        } else if (i < PARTICLE_COUNT * 0.42) {
          // Dense glowing core
          const u = r1 * 2 - 1;
          const theta = r2 * Math.PI * 2;
          const rad = Math.pow(r3, 1.4) * 1.05;
          const s = Math.sqrt(Math.max(0, 1 - u * u));
          corePos[i3] = s * Math.cos(theta) * rad;
          corePos[i3 + 1] = u * rad;
          corePos[i3 + 2] = s * Math.sin(theta) * rad;
          coreHeat[i] = 0.88 + (1 - rad) * 0.12;
        } else {
          // Radial energy streams / shell
          const u = r1 * 2 - 1;
          const theta = r2 * Math.PI * 2;
          const rad = 1.05 + Math.pow(r3, 1.2) * 1.6;
          const s = Math.sqrt(Math.max(0, 1 - u * u));
          corePos[i3] = s * Math.cos(theta) * rad;
          corePos[i3 + 1] = u * rad;
          corePos[i3 + 2] = s * Math.sin(theta) * rad;
          coreHeat[i] = 0.42 + (1 - (rad - 1.05) / 1.6) * 0.48;
        }
      }

      // 2: ENTENDER - Terreno (Topographic undulating particle landscape)
      {
        if (i < terrainCols * terrainRows) {
          const col = i % terrainCols;
          const row = Math.floor(i / terrainCols);
          const nx = col / (terrainCols - 1) - 0.5;
          const nz = row / (terrainRows - 1) - 0.5;
          const x = nx * 6.2;
          const z = nz * 5.2;
          const peak1 = 1.35 * Math.exp(-((nx + 0.14) ** 2 * 16 + (nz - 0.05) ** 2 * 16));
          const peak2 = 1.05 * Math.exp(-((nx - 0.2) ** 2 * 20 + (nz + 0.12) ** 2 * 20));
          const peak3 = 0.65 * Math.exp(-((nx - 0.05) ** 2 * 14 + (nz - 0.24) ** 2 * 18));
          const wave = Math.sin(nx * 10.0) * Math.cos(nz * 8.0) * 0.16;
          const y = peak1 + peak2 + peak3 + wave - 0.55;

          // Tilt slightly toward viewer
          const tilt = 0.52;
          terrainPos[i3] = x;
          terrainPos[i3 + 1] = y * Math.cos(tilt) - z * Math.sin(tilt) * 0.48;
          terrainPos[i3 + 2] = y * Math.sin(tilt) + z * Math.cos(tilt);
          terrainHeat[i] = Math.min(1, 0.22 + (peak1 + peak2 + peak3) * 0.68);
        } else {
          terrainPos[i3] = (r1 - 0.5) * 14;
          terrainPos[i3 + 1] = (r2 - 0.5) * 8;
          terrainPos[i3 + 2] = (r3 - 0.5) * 6 - 2;
          terrainHeat[i] = 0.2;
        }
      }

      // 3: PROTEGER - Escudo (Bright core + 3 tilted orbital atom rings)
      {
        if (i < PARTICLE_COUNT * 0.34) {
          // Central core
          const u = r1 * 2 - 1;
          const theta = r2 * Math.PI * 2;
          const rad = Math.pow(r3, 1.35) * 0.85;
          const s = Math.sqrt(Math.max(0, 1 - u * u));
          shieldPos[i3] = s * Math.cos(theta) * rad;
          shieldPos[i3 + 1] = u * rad;
          shieldPos[i3 + 2] = s * Math.sin(theta) * rad;
          shieldHeat[i] = 0.85 + (1 - rad) * 0.15;
        } else if (i < PARTICLE_COUNT * 0.88) {
          // 3 distinct tilted orbital rings
          const ringIdx = i % 3;
          const t = r1 * Math.PI * 2;
          const R = 2.05 + (r2 - 0.5) * 0.14;
          const thickness = (r3 - 0.5) * 0.12;
          let rx = Math.cos(t) * R;
          let ry = thickness;
          let rz = Math.sin(t) * R;

          const euler =
            ringIdx === 0
              ? new THREE.Euler(0.65, 0.2, 0.55)
              : ringIdx === 1
                ? new THREE.Euler(-0.7, 0.4, -0.52)
                : new THREE.Euler(1.38, -0.25, 0.12);
          const v = new THREE.Vector3(rx, ry, rz).applyEuler(euler);
          shieldPos[i3] = v.x;
          shieldPos[i3 + 1] = v.y;
          shieldPos[i3 + 2] = v.z;
          shieldHeat[i] = 0.72 + r4 * 0.28;
        } else {
          shieldPos[i3] = (r1 - 0.5) * 14;
          shieldPos[i3 + 1] = (r2 - 0.5) * 9;
          shieldPos[i3 + 2] = (r3 - 0.5) * 5 - 2;
          shieldHeat[i] = 0.2;
        }
      }

      // 4: CRESCER - Globo neural (Swirling woven sphere of luminous filaments)
      {
        if (i < PARTICLE_COUNT * 0.86) {
          const band = i % 14;
          const t = r1 * Math.PI * 2;
          const phiBase = (band / 14) * Math.PI;
          const wobble = Math.sin(t * 3 + band) * 0.16 + (r2 - 0.5) * 0.08;
          const R = 2.08 + (r3 - 0.5) * 0.12;

          // Great-circle bands rotated around Y/X
          const lx = Math.cos(t) * R;
          const ly = Math.sin(t) * Math.sin(phiBase + wobble) * R;
          const lz = Math.sin(t) * Math.cos(phiBase + wobble) * R;
          const rot = new THREE.Euler(band * 0.42, band * 0.71, band * 0.23);
          const vec = new THREE.Vector3(lx, ly, lz).applyEuler(rot);

          globePos[i3] = vec.x;
          globePos[i3 + 1] = vec.y;
          globePos[i3 + 2] = vec.z;
          globeHeat[i] = 0.55 + r4 * 0.45;
        } else {
          globePos[i3] = (r1 - 0.5) * 14;
          globePos[i3 + 1] = (r2 - 0.5) * 9;
          globePos[i3 + 2] = (r3 - 0.5) * 5 - 2;
          globeHeat[i] = 0.18;
        }
      }

      // 5: PLANOS - Gentle recessed ambient starfield
      {
        plansPos[i3] = (r1 - 0.5) * 18;
        plansPos[i3 + 1] = (r2 - 0.5) * 11;
        plansPos[i3 + 2] = -2.5 - r3 * 4.5;
        plansHeat[i] = 0.18 + r4 * 0.32;
      }

      // 6: FINAL CTA ("Deixe crescer.") - Expanding luminous roots / branches bursting from center
      {
        if (i < PARTICLE_COUNT * 0.85) {
          const branch = i % 24;
          const side = branch % 2 === 0 ? 1 : -1;
          const progress = Math.pow(r1, 0.78); // 0 near center -> 1 at tips
          const baseAngle = ((branch / 24) - 0.5) * Math.PI * 0.85;
          const reach = progress * 6.4;
          const bend = Math.sin(progress * Math.PI * 1.4 + branch) * (0.45 + progress * 0.7);
          const spread = (r2 - 0.5) * (0.08 + progress * 0.45);

          rootsPos[i3] = side * reach * Math.cos(baseAngle * 0.35);
          rootsPos[i3 + 1] = Math.sin(baseAngle) * reach * 0.58 + bend * 0.45 + spread;
          rootsPos[i3 + 2] = (r3 - 0.5) * (0.4 + progress * 1.6) - progress * 0.5;
          rootsHeat[i] = Math.max(0.2, 1.0 - progress * 0.55 + r4 * 0.2);
        } else {
          rootsPos[i3] = (r1 - 0.5) * 16;
          rootsPos[i3 + 1] = (r2 - 0.5) * 10;
          rootsPos[i3 + 2] = (r3 - 0.5) * 5 - 2;
          rootsHeat[i] = 0.25;
        }
      }
    }

    // Active geometry attributes
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const heats = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = heroPos[i * 3];
      positions[i * 3 + 1] = heroPos[i * 3 + 1];
      positions[i * 3 + 2] = heroPos[i * 3 + 2];
      heats[i] = heroHeat[i];
      sizes[i] = 0.7 + seededRandom(i * 7.7) * 1.55;
    }

    const geometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    const heatAttr = new THREE.BufferAttribute(heats, 1);
    heatAttr.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute('position', posAttr);
    geometry.setAttribute('aHeat', heatAttr);
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uOpacity: { value: 0.92 },
      },
      vertexShader: `
        attribute float aHeat;
        attribute float aSize;
        varying float vHeat;
        uniform float uPixelRatio;
        void main() {
          vHeat = aHeat;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          float distScale = 24.0 / max(1.5, -mvPosition.z);
          gl_PointSize = clamp(aSize * uPixelRatio * distScale, 1.5, 22.0);
        }
      `,
      fragmentShader: `
        varying float vHeat;
        uniform float uOpacity;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;
          float core = exp(-d * d * 24.0);
          float halo = exp(-d * d * 6.5) * 0.55;
          float alpha = (core + halo) * uOpacity;
          vec3 deepEmerald = vec3(0.10, 0.68, 0.34);
          vec3 electricLime = vec3(0.72, 0.98, 0.28);
          vec3 hotWhite = vec3(0.94, 1.0, 0.88);
          vec3 col = mix(deepEmerald, electricLime, smoothstep(0.15, 0.75, vHeat));
          col = mix(col, hotWhite, smoothstep(0.78, 1.0, vHeat) * core);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const morphGroup = new THREE.Group();
    const points = new THREE.Points(geometry, particleMaterial);
    morphGroup.add(points);
    scene.add(morphGroup);

    // Extra overlay group 1: Conectar orbiting icon tiles & arcs
    const conectarGroup = new THREE.Group();
    const tileTextures = [0, 1, 2, 3, 4, 5].map(createIconTileTexture);
    const tileSprites: { sprite: THREE.Sprite; angle: number; radius: number; yOff: number; speed: number }[] = [];
    const arcLines: THREE.Line[] = [];

    for (let k = 0; k < 6; k++) {
      const mat = new THREE.SpriteMaterial({
        map: tileTextures[k],
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(0.82, 0.82, 1);
      const angle = (k / 6) * Math.PI * 2;
      const radius = 2.55 + (k % 2) * 0.45;
      const yOff = Math.sin(k * 1.7) * 0.9;
      conectarGroup.add(sprite);
      tileSprites.push({ sprite, angle, radius, yOff, speed: 0.24 + (k % 3) * 0.05 });

      const curveGeo = new THREE.BufferGeometry();
      const curvePts = new Float32Array(20 * 3);
      curveGeo.setAttribute('position', new THREE.BufferAttribute(curvePts, 3));
      const curveMat = new THREE.LineBasicMaterial({
        color: 0xb8f947,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(curveGeo, curveMat);
      conectarGroup.add(line);
      arcLines.push(line);
    }
    morphGroup.add(conectarGroup);

    // Extra overlay group 2: Proteger glowing orbital rings
    const shieldRingsGroup = new THREE.Group();
    const ringEulers = [
      new THREE.Euler(0.65, 0.2, 0.55),
      new THREE.Euler(-0.7, 0.4, -0.52),
      new THREE.Euler(1.38, -0.25, 0.12),
    ];
    const shieldRingMats: THREE.LineBasicMaterial[] = [];
    ringEulers.forEach((euler) => {
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 96; s++) {
        const a = (s / 96) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * 2.06, 0, Math.sin(a) * 2.06));
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      const m = new THREE.LineBasicMaterial({
        color: 0xc8ff68,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      });
      const loop = new THREE.Line(g, m);
      loop.rotation.copy(euler);
      shieldRingsGroup.add(loop);
      shieldRingMats.push(m);
    });
    morphGroup.add(shieldRingsGroup);

    // Extra overlay group 3: Crescer globe filaments
    const globeLinesGroup = new THREE.Group();
    const globeLineMats: THREE.LineBasicMaterial[] = [];
    for (let b = 0; b < 10; b++) {
      const pts: THREE.Vector3[] = [];
      const phi = (b / 10) * Math.PI;
      for (let s = 0; s <= 72; s++) {
        const t = (s / 72) * Math.PI * 2;
        const R = 2.08;
        pts.push(
          new THREE.Vector3(
            Math.cos(t) * R,
            Math.sin(t) * Math.sin(phi) * R,
            Math.sin(t) * Math.cos(phi) * R
          )
        );
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      const m = new THREE.LineBasicMaterial({
        color: b % 2 === 0 ? 0x62f59a : 0xc5fc64,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(g, m);
      line.rotation.set(b * 0.42, b * 0.71, b * 0.23);
      globeLinesGroup.add(line);
      globeLineMats.push(m);
    }
    morphGroup.add(globeLinesGroup);

    // Extra overlay group 4: Final CTA branching light fibers
    const rootsLinesGroup = new THREE.Group();
    const rootsLineMats: THREE.LineBasicMaterial[] = [];
    for (let b = 0; b < 22; b++) {
      const side = b % 2 === 0 ? 1 : -1;
      const baseAngle = ((b / 22) - 0.5) * Math.PI * 0.85;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(side * 1.8, Math.sin(baseAngle) * 0.9, 0.2),
        new THREE.Vector3(side * 3.8, Math.sin(baseAngle) * 2.1 + Math.cos(b) * 0.4, -0.2),
        new THREE.Vector3(side * 6.0, Math.sin(baseAngle) * 3.1, -0.6),
      ]);
      const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(28));
      const m = new THREE.LineBasicMaterial({
        color: b % 3 === 0 ? 0xc8ff68 : 0x38e578,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      });
      rootsLinesGroup.add(new THREE.Line(g, m));
      rootsLineMats.push(m);
    }
    morphGroup.add(rootsLinesGroup);

    const statesPos = [heroPos, corePos, terrainPos, shieldPos, globePos, plansPos, rootsPos];
    const statesHeat = [heroHeat, coreHeat, terrainHeat, shieldHeat, globeHeat, plansHeat, rootsHeat];

    // Stage X offsets for desktop split sections
    const stageCenterX = [0, 2.35, -2.35, 2.35, 2.35, 0, 0];
    const stageCenterY = [0.2, 0.15, -0.15, 0.1, 0.25, 0, 0.35];

    const stageOrder = ['hero', 'conectar', 'entender', 'proteger', 'crescer', 'planos', 'cta'];

    const computeScrollStage = (): number => {
      const vh = window.innerHeight || 900;
      const midY = window.scrollY + vh * 0.48;
      const centers: number[] = [];

      for (const id of stageOrder) {
        const el = sectionRefs.current[id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const absTop = rect.top + window.scrollY;
        const center = id === 'hero' ? absTop + vh * 0.38 : absTop + rect.height * 0.42;
        centers.push(center);
      }

      if (centers.length < 2) return 0;
      if (midY <= centers[0]) return 0;
      const last = centers.length - 1;
      if (midY >= centers[last]) return last;

      for (let s = 0; s < last; s++) {
        if (midY >= centers[s] && midY <= centers[s + 1]) {
          const span = Math.max(1, centers[s + 1] - centers[s]);
          const t = (midY - centers[s]) / span;
          // Smoothstep easing between sections
          const eased = t * t * (3 - 2 * t);
          return s + eased;
        }
      }
      return 0;
    };

    let currentStage = computeScrollStage();
    let targetStage = currentStage;
    let pointerX = 0;
    let pointerY = 0;

    const onScroll = () => {
      targetStage = computeScrollStage();
    };
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      particleMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
      targetStage = computeScrollStage();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();

      currentStage += (targetStage - currentStage) * 0.085;
      const idxA = Math.min(statesPos.length - 1, Math.max(0, Math.floor(currentStage)));
      const idxB = Math.min(statesPos.length - 1, idxA + 1);
      const blend = currentStage - idxA;

      const posA = statesPos[idxA];
      const posB = statesPos[idxB];
      const heatA = statesHeat[idxA];
      const heatB = statesHeat[idxB];

      const isMobile = window.innerWidth < 1024;
      const xScale = isMobile ? 0 : 1;
      const targetGroupX =
        (stageCenterX[idxA] * (1 - blend) + stageCenterX[idxB] * blend) * xScale +
        pointerX * 0.18;
      const targetGroupY =
        stageCenterY[idxA] * (1 - blend) + stageCenterY[idxB] * blend - pointerY * 0.14;

      morphGroup.position.x += (targetGroupX - morphGroup.position.x) * 0.09;
      morphGroup.position.y += (targetGroupY - morphGroup.position.y) * 0.09;

      // Subtle global rotation depending on state
      const coreOrShieldOrGlobe =
        Math.max(0, 1 - Math.abs(currentStage - 1)) +
        Math.max(0, 1 - Math.abs(currentStage - 3)) +
        Math.max(0, 1 - Math.abs(currentStage - 4));
      const terrainWeight = Math.max(0, 1 - Math.abs(currentStage - 2));

      morphGroup.rotation.y =
        elapsed * 0.18 * Math.min(1, coreOrShieldOrGlobe + 0.15) + pointerX * 0.12;
      morphGroup.rotation.x =
        Math.sin(elapsed * 0.25) * 0.08 + terrainWeight * 0.12 + pointerY * 0.08;

      // Update particles
      const arr = posAttr.array as Float32Array;
      const hArr = heatAttr.array as Float32Array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        let x = posA[i3] + (posB[i3] - posA[i3]) * blend;
        let y = posA[i3 + 1] + (posB[i3 + 1] - posA[i3 + 1]) * blend;
        let z = posA[i3 + 2] + (posB[i3 + 2] - posA[i3 + 2]) * blend;

        // Live organic ripple in Entender terrain and ambient drift
        if (!prefersReducedMotion) {
          if (terrainWeight > 0.05 && i < terrainCols * terrainRows) {
            y += Math.sin(x * 1.4 + elapsed * 1.8) * Math.cos(z * 1.3 + elapsed * 1.3) * 0.14 * terrainWeight;
          } else {
            const phase = i * 0.017;
            x += Math.sin(elapsed * 0.9 + phase) * 0.035;
            y += Math.cos(elapsed * 0.8 + phase * 1.3) * 0.035;
          }
        }

        arr[i3] = x;
        arr[i3 + 1] = y;
        arr[i3 + 2] = z;
        hArr[i] = heatA[i] + (heatB[i] - heatA[i]) * blend;
      }

      posAttr.needsUpdate = true;
      heatAttr.needsUpdate = true;

      // Opacity fade for Plans section so pricing cards stay ultra-legible
      const plansFade = Math.max(0, 1 - Math.abs(currentStage - 5) * 1.25);
      particleMaterial.uniforms.uOpacity.value = 0.92 - plansFade * 0.48;

      // Conectar orbiting tiles & arcs
      const conectarAlpha = Math.max(0, 1 - Math.abs(currentStage - 1) * 1.65);
      conectarGroup.visible = conectarAlpha > 0.01;
      if (conectarGroup.visible) {
        tileSprites.forEach((item, k) => {
          const a = item.angle + elapsed * item.speed;
          const sx = Math.cos(a) * item.radius;
          const sz = Math.sin(a) * item.radius * 0.72;
          const sy = item.yOff + Math.sin(elapsed * 1.2 + k) * 0.18;
          item.sprite.position.set(sx, sy, sz);
          item.sprite.material.opacity = conectarAlpha * 0.92;

          const line = arcLines[k];
          const linePos = (line.geometry.getAttribute('position') as THREE.BufferAttribute)
            .array as Float32Array;
          for (let p = 0; p < 20; p++) {
            const t = p / 19;
            const arcLift = Math.sin(t * Math.PI) * 0.42;
            linePos[p * 3] = sx * t;
            linePos[p * 3 + 1] = sy * t + arcLift;
            linePos[p * 3 + 2] = sz * t;
          }
          line.geometry.getAttribute('position').needsUpdate = true;
          (line.material as THREE.LineBasicMaterial).opacity = conectarAlpha * 0.35;
        });
      }

      // Proteger orbital rings
      const shieldAlpha = Math.max(0, 1 - Math.abs(currentStage - 3) * 1.65);
      shieldRingsGroup.visible = shieldAlpha > 0.01;
      if (shieldRingsGroup.visible) {
        shieldRingsGroup.rotation.z = elapsed * 0.28;
        shieldRingsGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.12;
        shieldRingMats.forEach((m) => {
          m.opacity = shieldAlpha * 0.55;
        });
      }

      // Crescer globe filaments
      const globeAlpha = Math.max(0, 1 - Math.abs(currentStage - 4) * 1.65);
      globeLinesGroup.visible = globeAlpha > 0.01;
      if (globeLinesGroup.visible) {
        globeLinesGroup.rotation.y = elapsed * 0.22;
        globeLineMats.forEach((m) => {
          m.opacity = globeAlpha * 0.28;
        });
      }

      // Final CTA roots filaments
      const rootsAlpha = Math.max(0, 1 - Math.abs(currentStage - 6) * 1.5);
      rootsLinesGroup.visible = rootsAlpha > 0.01;
      if (rootsLinesGroup.visible) {
        rootsLineMats.forEach((m, idx) => {
          m.opacity = rootsAlpha * (0.24 + Math.sin(elapsed * 1.5 + idx) * 0.06);
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      particleMaterial.dispose();
      tileTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [sectionRefs]);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle radial bioluminescent ambient glow behind the 3D scene */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 20%, rgba(72, 160, 56, 0.14), transparent 70%), radial-gradient(ellipse 55% 45% at 75% 55%, rgba(44, 130, 62, 0.09), transparent 72%)',
        }}
      />
    </div>
  );
};
