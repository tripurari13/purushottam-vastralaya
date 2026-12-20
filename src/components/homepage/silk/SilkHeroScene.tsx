/* Purushottam Vastralaya & Dresses — Silk Hero 3D Scene (Phase 3.3)
   Docs: ANIMATION_STRATEGY.md effect #2 "Silk-inspired 3D hero".

   Restrained WebGL silk rendered with vanilla Three.js (no React reconciler
   in the async payload): three sculpted, slowly drifting silk ribbons
   (burgundy, champagne-gold, rose-ivory) with soft satin folds, procedural
   slub textures and a warm studio environment, behind the hero copy and arch
   portrait. Pointer movement adds a very slight perspective response
   (~5 deg max, damped). A few soft champagne motes add depth.

   Loaded ONLY through next/dynamic (ssr: false) from SilkHeroLayer after the
   hero content is interactive and only on eligible devices. No physics,
   post-processing, external assets or image downloads — every texture is
   painted once on a small in-memory canvas. Geometry is low-poly (~11k tris).
   The rAF loop runs strictly while `active` (hero in view + tab visible);
   the parent shows the static poster if WebGL context is lost or loading fails.
*/
"use client";

import * as React from "react";
import * as THREE from "three";

export interface SilkPointer {
  x: number;
  y: number;
}

export interface SilkHeroSceneProps {
  pointerRef: React.RefObject<SilkPointer>;
  /** True only while the hero is in view and the tab is visible. */
  active: boolean;
  /** Fired after the first WebGL frame has rendered (fade canvas in). */
  onReady: () => void;
  /** Fired on WebGL context loss (fall back to the poster). */
  onLost: () => void;
}

interface RibbonSpec {
  /** Control points as [x fraction of viewport width from centre, y fraction, z depth]. */
  points: ReadonlyArray<readonly [number, number, number]>;
  width: number;
  taper: number;
  /** Total twist in radians along the ribbon length. */
  twist: number;
  twistPhase: number;
  cup: number;
  /** Soft pleats folded across the width so satin light rolls over folds. */
  pleat: number;
  pleatFreq: number;
  pleatPhase: number;
  ripple: number;
  rippleFreq: number;
  ripplePhase: number;
  segments: number;
  columns: number;
  /** How many times the satin texture repeats along the ribbon length. */
  repeatX: number;
}

interface SilkPalette {
  seed: number;
  deep: string;
  mid: string;
  light: string;
  glint: string;
  sheen: string;
}

/* Control points keep the silk on the right half / gutter of the hero so the
   copy column stays on clean ivory. Depth z sits between -1 and +0.6 world
   units (camera at z = 7.2) for parallax against the arch portrait. */
const RIBBON_BURGUNDY: RibbonSpec = {
  points: [
    [0.58, 0.74, -0.95],
    [0.42, 0.54, -0.38],
    [0.25, 0.29, 0.12],
    [0.1, 0.05, 0.48],
    [0.065, -0.22, 0.55],
    [0.2, -0.46, 0.25],
    [0.42, -0.62, -0.18],
    [0.64, -0.54, -0.8],
  ],
  width: 0.88,
  taper: 0.62,
  twist: 2.1,
  twistPhase: 0.5,
  cup: 0.17,
  pleat: 0.055,
  pleatFreq: 1.6,
  pleatPhase: 0.4,
  ripple: 0.038,
  rippleFreq: 4.5,
  ripplePhase: 0.6,
  segments: 200,
  columns: 19,
  repeatX: 2.6,
};

const RIBBON_GOLD: RibbonSpec = {
  points: [
    [-0.2, 0.64, -1.0],
    [0.02, 0.43, -0.45],
    [0.17, 0.2, 0.02],
    [0.32, -0.04, 0.24],
    [0.48, -0.2, 0.02],
    [0.64, -0.08, -0.56],
  ],
  width: 0.47,
  taper: 0.6,
  twist: 2.3,
  twistPhase: 1.0,
  cup: 0.11,
  pleat: 0.036,
  pleatFreq: 1.5,
  pleatPhase: 1.2,
  ripple: 0.028,
  rippleFreq: 4,
  ripplePhase: 1.7,
  segments: 160,
  columns: 15,
  repeatX: 2.2,
};

const RIBBON_ROSE: RibbonSpec = {
  points: [
    [-0.1, -0.41, -0.5],
    [0.08, -0.56, 0.1],
    [0.27, -0.64, 0.5],
    [0.46, -0.53, 0.45],
    [0.62, -0.34, -0.1],
  ],
  width: 0.32,
  taper: 0.66,
  twist: 1.9,
  twistPhase: 0.2,
  cup: 0.075,
  pleat: 0.024,
  pleatFreq: 1.5,
  pleatPhase: 2.0,
  ripple: 0.022,
  rippleFreq: 4.5,
  ripplePhase: 3.1,
  segments: 140,
  columns: 13,
  repeatX: 2.0,
};

const PALETTE_BURGUNDY: SilkPalette = {
  seed: 11,
  deep: "#3A0D20",
  mid: "#611B35",
  light: "#87304E",
  glint: "#E3AC9A",
  sheen: "#F2C0A6",
};

const PALETTE_GOLD: SilkPalette = {
  seed: 29,
  deep: "#86602F",
  mid: "#B8894A",
  light: "#D6B272",
  glint: "#FBE7BC",
  sheen: "#FBE3B6",
};

const PALETTE_ROSE: SilkPalette = {
  seed: 47,
  deep: "#955866",
  mid: "#BE838B",
  light: "#DBA9A2",
  glint: "#FBE7D8",
  sheen: "#F9E0D2",
};

const CAMERA_Z = 7.2;
const CAMERA_FOV = 34;
/** DPR cap per the motion budget (docs: ~1.5–2 on high-DPI screens). */
const MAX_DPR = 1.6;

/* ------------------------------ helpers ------------------------------ */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

function paintCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  return { canvas, ctx };
}

/* ------------------------------ procedural satin maps ------------------------------ */

/**
 * Paint a small satin / slub-weave texture set (colour, micro-bump, roughness)
 * for one ribbon. Purely procedural and deterministic — no network requests.
 */
function createSilkMaps(
  palette: SilkPalette,
  anisotropy: number
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const W = 512;
  const H = 128;
  const rnd = mulberry32(palette.seed);

  /* ----- colour: satin sheen bands + slub threads across the width ----- */
  const { canvas: colCanvas, ctx: col } = paintCanvas(W, H);
  const base = col.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, palette.deep);
  base.addColorStop(0.16, palette.mid);
  base.addColorStop(0.5, palette.light);
  base.addColorStop(0.84, palette.mid);
  base.addColorStop(1, palette.deep);
  col.fillStyle = base;
  col.fillRect(0, 0, W, H);

  // Long, soft satin bands running with the grain (fade at both ends so the
  // texture tiles cleanly along the ribbon).
  for (let i = 0; i < 18; i++) {
    const bright = rnd() > 0.44;
    const tone = bright ? palette.glint : palette.deep;
    const alpha = bright ? 0.06 + rnd() * 0.1 : 0.08 + rnd() * 0.14;
    const y = rnd() * H;
    const h = 4 + rnd() * 20;
    const x = rnd() * W * 0.8;
    const w = W * (0.18 + rnd() * 0.45);
    const g = col.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, rgba(tone, 0));
    g.addColorStop(0.5, rgba(tone, alpha));
    g.addColorStop(1, rgba(tone, 0));
    col.fillStyle = g;
    col.fillRect(x, y, w, h);
  }

  // Slub threads (irregular long fibres that catch the light like raw silk).
  col.lineCap = "round";
  for (let i = 0; i < 300; i++) {
    const len = 24 + rnd() * 180;
    const x = rnd() * Math.max(1, W - len);
    const y = rnd() * H;
    const tone = rnd() > 0.5 ? palette.glint : palette.deep;
    col.strokeStyle = rgba(tone, 0.04 + rnd() * 0.1);
    col.lineWidth = 0.5 + rnd() * 1.2;
    col.beginPath();
    col.moveTo(x, y);
    col.lineTo(x + len, y + (rnd() - 0.5) * 1.4);
    col.stroke();
  }

  // Fine woven grain.
  for (let i = 0; i < 2600; i++) {
    col.fillStyle = rgba(rnd() > 0.5 ? palette.glint : palette.deep, 0.03 + rnd() * 0.04);
    col.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 1.6, 1 + rnd() * 1.4);
  }

  /* ----- bump: micro slub relief ----- */
  const bumpRnd = mulberry32(palette.seed + 101);
  const { canvas: bumpCanvas, ctx: bump } = paintCanvas(W / 2, H / 2);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, W / 2, H / 2);
  bump.lineCap = "round";
  for (let i = 0; i < 240; i++) {
    const len = 14 + bumpRnd() * 100;
    const x = bumpRnd() * Math.max(1, W / 2 - len);
    const y = bumpRnd() * (H / 2);
    const light = bumpRnd() > 0.5;
    bump.strokeStyle = light
      ? `rgba(255,255,255,${0.1 + bumpRnd() * 0.22})`
      : `rgba(0,0,0,${0.08 + bumpRnd() * 0.18})`;
    bump.lineWidth = 0.5 + bumpRnd() * 1.1;
    bump.beginPath();
    bump.moveTo(x, y);
    bump.lineTo(x + len, y + (bumpRnd() - 0.5));
    bump.stroke();
  }

  /* ----- roughness: sleeker bands where the satin catches light ----- */
  const roughRnd = mulberry32(palette.seed + 211);
  const { canvas: roughCanvas, ctx: rough } = paintCanvas(W / 2, H / 2);
  rough.fillStyle = "rgb(0,150,0)";
  rough.fillRect(0, 0, W / 2, H / 2);
  for (let i = 0; i < 70; i++) {
    const v = Math.floor(102 + roughRnd() * 88);
    rough.strokeStyle = `rgba(${v},${v},${v},${0.35 + roughRnd() * 0.4})`;
    rough.lineWidth = 1 + roughRnd() * 4;
    const y = roughRnd() * (H / 2);
    const x = roughRnd() * (W / 2) * 0.7;
    const len = (W / 2) * (0.2 + roughRnd() * 0.35);
    rough.beginPath();
    rough.moveTo(x, y);
    rough.lineTo(x + len, y + (roughRnd() - 0.5) * 2);
    rough.stroke();
  }

  const makeTexture = (canvas: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = anisotropy;
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    map: makeTexture(colCanvas, true),
    bumpMap: makeTexture(bumpCanvas, false),
    roughnessMap: makeTexture(roughCanvas, false),
  };
}

/* ------------------------------ procedural studio environment ------------------------------ */

/**
 * Small equirectangular warm studio (ivory / champagne sky, cocoa-burgundy
 * floor, soft window panels) baked through PMREM so satin materials pick up
 * smooth, believable reflections and fold gradients. No black anywhere.
 */
function createEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const { canvas: envCanvas, ctx } = paintCanvas(512, 256);
  const sky = ctx.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, "#FFF7E9");
  sky.addColorStop(0.3, "#F5E6CD");
  sky.addColorStop(0.5, "#D9BCA0");
  sky.addColorStop(0.62, "#9A6E6C");
  sky.addColorStop(0.8, "#6A3F48");
  sky.addColorStop(1, "#43242D");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 256);

  const softSpot = (cx: number, cy: number, rx: number, ry: number, tone: string, alpha: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, rgba(tone, alpha));
    g.addColorStop(1, rgba(tone, 0));
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  };

  // Soft studio windows (warm key left, cooler fill right, low bounce).
  softSpot(86, 70, 90, 58, "#FFFDF4", 0.98);
  softSpot(360, 58, 110, 50, "#FFF1DA", 0.86);
  softSpot(468, 128, 70, 60, "#FFD3A6", 0.6);
  softSpot(250, 190, 150, 46, "#F2C9A6", 0.38);
  // Warm depth panels for contrast in the folds.
  softSpot(215, 108, 46, 44, "#6E3C46", 0.5);
  softSpot(40, 170, 60, 52, "#5A3039", 0.45);

  const envTex = new THREE.CanvasTexture(envCanvas);
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  envTex.colorSpace = THREE.SRGBColorSpace;
  envTex.needsUpdate = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromEquirectangular(envTex);
  envTex.dispose();
  pmrem.dispose();
  return target;
}

/* ------------------------------ soft dust mote sprite ------------------------------ */

function createMoteTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = paintCanvas(64, 64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(240,208,154,0.95)");
  g.addColorStop(0.4, "rgba(214,176,116,0.5)");
  g.addColorStop(1, "rgba(198,160,104,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* ------------------------------ ribbon geometry ------------------------------ */

/**
 * Build a tapered, twisted, softly pleated silk ribbon along a smooth curve.
 * Each sample row bends the cross-section (cup + folds + gentle ripple) so
 * light rolls over the fabric like draped satin. Low-poly and procedural.
 */
function createSilkRibbonGeometry(
  viewWidth: number,
  viewHeight: number,
  spec: RibbonSpec
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(
    spec.points.map(([fx, fy, z]) => new THREE.Vector3(fx * viewWidth, fy * viewHeight, z)),
    false,
    "centripetal"
  );

  const { segments, columns } = spec;
  const frames = curve.computeFrenetFrames(segments, false);
  const positions = new Float32Array((segments + 1) * columns * 3);
  const uvs = new Float32Array((segments + 1) * columns * 2);
  const indices: number[] = [];

  const point = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, point);

    // Taper both ends so each ribbon reads as a loose strip of silk.
    const envelope = Math.pow(Math.sin(Math.PI * t), 0.55);
    const width = spec.width * (1 - spec.taper + spec.taper * envelope);
    const foldEnv = 0.35 + 0.65 * Math.sin(Math.PI * t);

    // Rotate the Frenet frame around the tangent to give the ribbon its twist.
    const angle = spec.twistPhase + spec.twist * t;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    normal.set(n.x * cos + b.x * sin, n.y * cos + b.y * sin, n.z * cos + b.z * sin);
    binormal.set(b.x * cos - n.x * sin, b.y * cos - n.y * sin, b.z * cos - n.z * sin);

    for (let j = 0; j < columns; j++) {
      const across = j / (columns - 1) - 0.5; // -0.5 … +0.5
      const a = across * 2; // -1 … +1
      const cup = spec.cup * (0.25 - a * a);
      const pleat =
        spec.pleat *
        Math.sin(a * Math.PI * spec.pleatFreq + spec.pleatPhase + t * 4.2) *
        foldEnv *
        (1 - 0.35 * a * a);
      const ripple =
        spec.ripple *
        Math.sin(t * Math.PI * 2 * spec.rippleFreq + spec.ripplePhase + a * 2.1);
      const offset = cup + pleat + ripple;

      const p = (i * columns + j) * 3;
      positions[p] = point.x + binormal.x * across * width + normal.x * offset;
      positions[p + 1] = point.y + binormal.y * across * width + normal.y * offset;
      positions[p + 2] = point.z + binormal.z * across * width + normal.z * offset;

      const uv = (i * columns + j) * 2;
      uvs[uv] = t;
      uvs[uv + 1] = across + 0.5;
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < columns - 1; j++) {
      const a = i * columns + j;
      const b = (i + 1) * columns + j;
      const c = a + 1;
      const d = b + 1;
      indices.push(a, b, c, c, b, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

/* ------------------------------ component ------------------------------ */

export default function SilkHeroScene({
  pointerRef,
  active,
  onReady,
  onLost,
}: SilkHeroSceneProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const activeRef = React.useRef(active);
  const onReadyRef = React.useRef(onReady);
  const onLostRef = React.useRef(onLost);
  const controlsRef = React.useRef<{ start: () => void; stop: () => void } | null>(null);

  onReadyRef.current = onReady;
  onLostRef.current = onLost;

  // Build the WebGL scene once per mount; the canvas is lazily mounted by
  // SilkHeroLayer only on eligible devices, after idle.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
        stencil: false,
      });
    } catch {
      onLostRef.current();
      return;
    }
    renderer.setClearColor(0xf8f4ea, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;

    const anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    const scene = new THREE.Scene();
    const environmentTarget = createEnvironment(renderer);
    scene.environment = environmentTarget.texture;
    scene.environmentIntensity = 0.52;

    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 30);
    camera.position.set(0, 0, CAMERA_Z);

    /* Warm boutique lighting — ivory key, champagne fill, rose bounce, moving glint. */
    const ambient = new THREE.AmbientLight("#fff0e0", 0.26);
    const keyLight = new THREE.DirectionalLight("#fff0d4", 2.05);
    keyLight.position.set(3.4, 3.8, 5.5);
    const goldFill = new THREE.DirectionalLight("#f0c98d", 0.72);
    goldFill.position.set(-5, 3, 4);
    const roseBounce = new THREE.DirectionalLight("#9c4560", 0.6);
    roseBounce.position.set(0, -5, 3);
    const rimLight = new THREE.PointLight("#ffdcac", 8.5, 12, 2);
    rimLight.position.set(2.2, 0.4, 4);
    const sweepLight = new THREE.PointLight("#ffedc8", 5.8, 11, 2);
    sweepLight.position.set(0, 0.4, 3.6);
    scene.add(ambient, keyLight, goldFill, roseBounce, rimLight, sweepLight);

    /* Silk materials — procedural satin maps + sheen + studio environment. */
    const makeSilkMaterial = (
      spec: RibbonSpec,
      palette: SilkPalette,
      opts: { roughness: number; metalness: number; clearcoat: number; env: number }
    ) => {
      const maps = createSilkMaps(palette, anisotropy);
      maps.map.repeat.set(spec.repeatX, 1);
      maps.bumpMap.repeat.set(spec.repeatX, 1);
      maps.roughnessMap.repeat.set(spec.repeatX, 1);
      const material = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 0.7,
        roughnessMap: maps.roughnessMap,
        roughness: opts.roughness,
        metalness: opts.metalness,
        sheen: 0.72,
        sheenRoughness: 0.42,
        sheenColor: new THREE.Color(palette.sheen),
        clearcoat: opts.clearcoat,
        clearcoatRoughness: 0.42,
        envMapIntensity: opts.env,
        side: THREE.DoubleSide,
      });
      return { material, textures: [maps.map, maps.bumpMap, maps.roughnessMap] as THREE.Texture[] };
    };

    const burgundy = makeSilkMaterial(RIBBON_BURGUNDY, PALETTE_BURGUNDY, {
      roughness: 0.78,
      metalness: 0.05,
      clearcoat: 0.3,
      env: 0.8,
    });
    const gold = makeSilkMaterial(RIBBON_GOLD, PALETTE_GOLD, {
      roughness: 0.68,
      metalness: 0.3,
      clearcoat: 0.34,
      env: 0.88,
    });
    const rose = makeSilkMaterial(RIBBON_ROSE, PALETTE_ROSE, {
      roughness: 0.8,
      metalness: 0.04,
      clearcoat: 0.2,
      env: 0.75,
    });
    const textures: THREE.Texture[] = [...burgundy.textures, ...gold.textures, ...rose.textures];

    const rig = new THREE.Group();
    const burgundyMesh = new THREE.Mesh(new THREE.BufferGeometry(), burgundy.material);
    const goldMesh = new THREE.Mesh(new THREE.BufferGeometry(), gold.material);
    const roseMesh = new THREE.Mesh(new THREE.BufferGeometry(), rose.material);
    burgundyMesh.renderOrder = 1;
    goldMesh.renderOrder = 2;
    roseMesh.renderOrder = 3;
    burgundyMesh.frustumCulled = false;
    goldMesh.frustumCulled = false;
    roseMesh.frustumCulled = false;
    rig.add(burgundyMesh, goldMesh, roseMesh);
    scene.add(rig);

    /* Soft champagne motes drifting through the composition — depth cue only. */
    const moteCount = 34;
    const moteRnd = mulberry32(77);
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = -0.12 + moteRnd() * 1.04; // fraction of half-width
      motePositions[i * 3 + 1] = -0.86 + moteRnd() * 1.72; // fraction of half-height
      motePositions[i * 3 + 2] = -1.1 + moteRnd() * 2.0;
    }
    const moteGeometry = new THREE.BufferGeometry();
    moteGeometry.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteTexture = createMoteTexture();
    const moteMaterial = new THREE.PointsMaterial({
      map: moteTexture,
      color: 0xf3d7a6,
      size: 0.042,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeometry, moteMaterial);
    motes.frustumCulled = false;
    scene.add(motes);

    let geometries: {
      burgundy: THREE.BufferGeometry;
      gold: THREE.BufferGeometry;
      rose: THREE.BufferGeometry;
    } | null = null;

    const buildGeometries = () => {
      const visibleHeight =
        2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.position.z;
      const visibleWidth = visibleHeight * camera.aspect;
      geometries?.burgundy.dispose();
      geometries?.gold.dispose();
      geometries?.rose.dispose();
      geometries = {
        burgundy: createSilkRibbonGeometry(visibleWidth, visibleHeight, RIBBON_BURGUNDY),
        gold: createSilkRibbonGeometry(visibleWidth, visibleHeight, RIBBON_GOLD),
        rose: createSilkRibbonGeometry(visibleWidth, visibleHeight, RIBBON_ROSE),
      };
      burgundyMesh.geometry = geometries.burgundy;
      goldMesh.geometry = geometries.gold;
      roseMesh.geometry = geometries.rose;
      motes.scale.set(visibleWidth / 2, visibleHeight / 2, 1);
    };

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      buildGeometries();
    };
    resize();

    /* ---------- Animation loop (only while active) ---------- */
    const smooth = { x: 0, y: 0 };
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let readyFired = false;
    let disposed = false;

    const renderFrame = (now: number) => {
      raf = 0;
      if (disposed || !activeRef.current) return;

      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      elapsed += dt;
      const t = elapsed;
      const pointer = pointerRef.current;

      // Damped pointer follow — very slight perspective response, plus a slow
      // idle sway so the silk feels alive even with the pointer at rest.
      const ease = 1 - Math.exp(-dt * 2.4);
      smooth.x += ((pointer?.x ?? 0) - smooth.x) * ease;
      smooth.y += ((pointer?.y ?? 0) - smooth.y) * ease;
      const sx = smooth.x;
      const sy = smooth.y;

      rig.rotation.y = sx * 0.09 + Math.sin(t * 0.21) * 0.05;
      rig.rotation.x = -sy * 0.06 + Math.cos(t * 0.17) * 0.035;
      rig.position.x = -sx * 0.18;
      rig.position.y = sy * 0.1;

      // Slow, restrained silk breathing — each ribbon drifts on its own phase.
      const slow = t * 0.36;
      burgundyMesh.position.x = Math.cos(slow * 0.63 + 0.4) * 0.05;
      burgundyMesh.position.y = Math.sin(slow) * 0.07;
      burgundyMesh.rotation.z = Math.sin(slow * 0.72) * 0.022;
      burgundyMesh.rotation.y = Math.sin(slow * 0.5 + 1.1) * 0.06;

      goldMesh.position.x = Math.cos(slow * 0.82 + 1.2) * 0.085;
      goldMesh.position.y = Math.sin(slow * 1.04 + 1.2) * 0.06;
      goldMesh.rotation.z = Math.cos(slow * 0.61) * 0.028;
      goldMesh.rotation.y = Math.sin(slow * 0.55 + 0.3) * 0.07;

      roseMesh.position.x = Math.sin(slow * 0.88 + 2.1) * 0.075;
      roseMesh.position.y = Math.cos(slow * 0.7 + 0.5) * 0.05;
      roseMesh.rotation.z = Math.sin(slow * 0.78 + 0.5) * 0.026;
      roseMesh.rotation.y = Math.cos(slow * 0.52 + 2.0) * 0.06;

      // Slow light drift: the warm key sweeps, a champagne glint travels along
      // the ribbons, and the rose rim breathes — sheen rolls over the folds.
      keyLight.position.x = 3.4 + Math.sin(t * 0.26) * 2.0;
      keyLight.position.y = 3.8 + Math.cos(t * 0.21) * 1.3;
      goldFill.position.x = -5 + Math.cos(t * 0.18) * 1.2;
      rimLight.position.x = 2.2 + Math.sin(t * 0.3 + 1.0) * 1.3;
      rimLight.position.y = 0.4 + Math.cos(t * 0.24) * 1.0;
      sweepLight.position.set(Math.sin(t * 0.35) * 2.4, Math.cos(t * 0.29) * 1.3 + 0.2, 3.6);

      motes.position.x = Math.sin(t * 0.14) * 0.12;
      motes.position.y = Math.cos(t * 0.11) * 0.1;
      moteMaterial.opacity = 0.56 + Math.sin(t * 0.4) * 0.1;

      renderer.render(scene, camera);

      if (!readyFired) {
        readyFired = true;
        onReadyRef.current();
      }
      raf = requestAnimationFrame(renderFrame);
    };

    const start = () => {
      if (disposed || raf || !activeRef.current) return;
      last = 0;
      raf = requestAnimationFrame(renderFrame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    controlsRef.current = { start, stop };

    /* ---------- Events: resize, context loss, cleanup ---------- */
    const handleLost = (event: Event) => {
      event.preventDefault();
      stop();
      onLostRef.current();
    };
    canvas.addEventListener("webglcontextlost", handleLost, false);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
    }
    window.addEventListener("resize", resize, { passive: true });

    if (activeRef.current) start();

    return () => {
      disposed = true;
      stop();
      controlsRef.current = null;
      canvas.removeEventListener("webglcontextlost", handleLost, false);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      geometries?.burgundy.dispose();
      geometries?.gold.dispose();
      geometries?.rose.dispose();
      burgundyMesh.geometry.dispose();
      goldMesh.geometry.dispose();
      roseMesh.geometry.dispose();
      burgundy.material.dispose();
      gold.material.dispose();
      rose.material.dispose();
      textures.forEach((tex) => tex.dispose());
      moteGeometry.dispose();
      moteMaterial.dispose();
      moteTexture.dispose();
      scene.environment = null;
      environmentTarget.dispose();
      scene.clear();
      renderer.dispose();
    };
  }, [pointerRef]);

  // Pause rendering whenever the hero is offscreen or the tab is hidden.
  React.useEffect(() => {
    activeRef.current = active;
    const controls = controlsRef.current;
    if (!controls) return;
    if (active) controls.start();
    else controls.stop();
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full"
      style={{ width: "100%", height: "100%" }}
    />
  );
}
