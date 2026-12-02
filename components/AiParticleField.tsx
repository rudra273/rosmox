"use client";

import { useEffect, useRef } from "react";

/* ──────────────────────────────────────────────────────────
   AiParticleField — pure-particle 3D Canvas sculpture for
   /about/applied-ai hero (AppliedAiHero).

   Zero external dependencies, zero connecting lines.
   Particles stream in from a floating field and smoothly
   morph across three AI-inspired 3D formations with organic
   cloud dispersions between them:
     01 Orbital Sphere    · Fibonacci core + tilted orbital halo
     02 Flowing Torus     · Undulating continuous workflow ring
     03 Neural Wave Field · Sculpted 3D attention topography

   Uses pre-rendered offscreen bokeh sprite stamps for true
   photographic depth-of-field at 60fps. Palette reads live
   ROSMOX design tokens from CSS custom properties.
   ────────────────────────────────────────────────────────── */

type Vec3 = readonly [number, number, number];

type Particle = {
  /** Current world position */
  x: number;
  y: number;
  z: number;
  /** Snapshotted departure position for smooth click-to-morph */
  fromX: number;
  fromY: number;
  fromZ: number;
  /** Per-shape resting targets */
  targets: readonly [Vec3, Vec3, Vec3];
  /** Organic dispersion vector applied mid-transition */
  driftX: number;
  driftY: number;
  driftZ: number;
  /** Individual timing stagger (0..0.34) */
  stagger: number;
  /** Base visual radius (px) */
  size: number;
  /** Color bucket: 0 = neutral, 1 = primary, 2 = accent */
  colorIdx: 0 | 1 | 2;
  /** Individual harmonic phase & speed */
  phase: number;
  speed: number;
  /** Interactive screen-space offset (damped) */
  ox: number;
  oy: number;
};

type RenderSlot = {
  idx: number;
  sx: number;
  sy: number;
  rz: number;
  scale: number;
};

const SHAPE_COUNT = 3;
const DESKTOP_COUNT = 520;
const MOBILE_COUNT = 270;

const ENTRY_MS = 1650;
const HOLD_MS = 2400;
const MORPH_MS = 2200;

const CAMERA_Z = 3.7;
const FOV = 3.35;
const FOCAL_Z = 0.28;
const CURSOR_RADIUS = 115;

/* Deterministic PRNG (Mulberry32) so particle layouts stay balanced */
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -9 * t);
}

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

/* ── Formation generators (normalized around origin, ~radius 1) ── */

function generateOrbitalSphere(count: number, rng: () => number): Vec3[] {
  const pts: Vec3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const shellCount = Math.floor(count * 0.82);
  const ringCount = Math.floor(count * 0.14);
  const coreCount = count - shellCount - ringCount;

  // Crisp Fibonacci sphere shell with micro-organic variation
  for (let i = 0; i < shellCount; i++) {
    const y = 1 - (i / Math.max(1, shellCount - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const r = 0.88 + (rng() - 0.5) * 0.03;
    pts.push([Math.cos(theta) * radiusAtY * r, y * r, Math.sin(theta) * radiusAtY * r]);
  }

  // Cleanly separated tilted orbital ring (nod to Orbit AI & ROSMOX geometry)
  const tiltX = 0.36;
  const tiltZ = -0.24;
  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const cz = Math.cos(tiltZ);
  const sz = Math.sin(tiltZ);

  for (let i = 0; i < ringCount; i++) {
    const angle = (i / ringCount) * Math.PI * 2 + (rng() - 0.5) * 0.04;
    const r = 1.18 + (rng() - 0.5) * 0.04;
    const rx0 = Math.cos(angle) * r;
    const ry0 = (rng() - 0.5) * 0.025;
    const rz0 = Math.sin(angle) * r;

    // Rotate X then Z
    const ry1 = ry0 * cx - rz0 * sx;
    const rz1 = ry0 * sx + rz0 * cx;
    const rx2 = rx0 * cz - ry1 * sz;
    const ry2 = rx0 * sz + ry1 * cz;
    pts.push([rx2, ry2, rz1]);
  }

  // Subtle volumetric inner core so the outer sphere contour stays razor-clean
  for (let i = 0; i < coreCount; i++) {
    const u = rng();
    const v = rng();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = 0.18 + rng() * 0.42;
    pts.push([
      Math.sin(phi) * Math.cos(theta) * r,
      Math.cos(phi) * r,
      Math.sin(phi) * Math.sin(theta) * r,
    ]);
  }

  return pts;
}

function generateFlowingTorus(count: number, rng: () => number): Vec3[] {
  const pts: Vec3[] = [];
  const mainCount = Math.floor(count * 0.9);
  const haloCount = count - mainCount;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  const tiltX = 0.62;
  const tiltZ = 0.24;
  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const cz = Math.cos(tiltZ);
  const sz = Math.sin(tiltZ);

  for (let i = 0; i < mainCount; i++) {
    const u = (i / mainCount) * Math.PI * 2;
    const v = (i * goldenAngle * 2.4) % (Math.PI * 2);
    const majorR = 0.74;
    const minorR = 0.27 + 0.075 * Math.sin(u * 3);
    const tube = majorR + minorR * Math.cos(v);

    const x0 = tube * Math.cos(u);
    const y0 = minorR * Math.sin(v) + 0.09 * Math.sin(u * 2);
    const z0 = tube * Math.sin(u);

    const y1 = y0 * cx - z0 * sx;
    const z1 = y0 * sx + z0 * cx;
    const x2 = x0 * cz - y1 * sz;
    const y2 = x0 * sz + y1 * cz;
    pts.push([x2, y2, z1]);
  }

  // Ambient satellite sparks drifting around the flow
  for (let i = 0; i < haloCount; i++) {
    const angle = rng() * Math.PI * 2;
    const r = 0.4 + rng() * 0.9;
    pts.push([
      Math.cos(angle) * r,
      (rng() - 0.5) * 0.85,
      Math.sin(angle) * r,
    ]);
  }

  return pts;
}

function generateNeuralWave(count: number, rng: () => number): Vec3[] {
  const pts: Vec3[] = [];
  const fieldCount = Math.floor(count * 0.88);
  const liftCount = count - fieldCount;

  const cols = Math.round(Math.sqrt(fieldCount * 1.35));
  const rows = Math.ceil(fieldCount / cols);

  const tiltX = 0.58;
  const tiltY = -0.34;
  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const cy = Math.cos(tiltY);
  const sy = Math.sin(tiltY);

  let created = 0;
  for (let r = 0; r < rows && created < fieldCount; r++) {
    for (let c = 0; c < cols && created < fieldCount; c++) {
      // Normalized -1..1 grid with circular silhouette taper
      const gx = (c / Math.max(1, cols - 1)) * 2 - 1;
      const gz = (r / Math.max(1, rows - 1)) * 2 - 1;
      const jitterX = (rng() - 0.5) * 0.07;
      const jitterZ = (rng() - 0.5) * 0.07;
      const x0 = (gx + jitterX) * 1.15;
      const z0 = (gz + jitterZ) * 0.96;

      // Sculpted multi-harmonic attention wave surface
      const radial = Math.sqrt(x0 * x0 + z0 * z0);
      const envelope = Math.exp(-radial * radial * 0.42);
      const y0 =
        (0.32 * Math.sin(x0 * 2.6 + z0 * 1.4) +
          0.2 * Math.cos(z0 * 3.1 - x0 * 1.1)) *
          envelope +
        0.14 * Math.cos(radial * 2.4);

      // Rotate Y then X for editorial perspective
      const x1 = x0 * cy + z0 * sy;
      const z1 = -x0 * sy + z0 * cy;
      const y2 = y0 * cx - z1 * sx;
      const z2 = y0 * sx + z1 * cx;
      pts.push([x1, y2, z2]);
      created++;
    }
  }

  // Soft rising attention nodes above the wave plane
  for (let i = 0; i < liftCount; i++) {
    const angle = rng() * Math.PI * 2;
    const r = 0.18 + rng() * 0.92;
    pts.push([
      Math.cos(angle) * r,
      -0.45 - rng() * 0.42,
      Math.sin(angle) * r * 0.75,
    ]);
  }

  return pts;
}

/* Shuffle array indices deterministically so morph paths cross gracefully */
function shuffleVec3(list: Vec3[], rng: () => number): Vec3[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function createParticles(count: number): Particle[] {
  const rng = createRng(20261129);
  const sphere = generateOrbitalSphere(count, rng);
  const torus = shuffleVec3(generateFlowingTorus(count, rng), rng);
  const wave = shuffleVec3(generateNeuralWave(count, rng), rng);

  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const s = sphere[i];
    const t = torus[i];
    const w = wave[i];

    // Starting floating cloud around & beyond the orbital sphere
    const a1 = rng() * Math.PI * 2;
    const a2 = Math.acos(2 * rng() - 1);
    const startR = 1.25 + rng() * 0.85;
    const startX = Math.sin(a2) * Math.cos(a1) * startR * 1.18;
    const startY = Math.cos(a2) * startR * 0.92;
    const startZ = Math.sin(a2) * Math.sin(a1) * startR;

    // Mid-morph floating bloom vector (wide organic scatter like reference frames 2-3)
    const dTheta = rng() * Math.PI * 2;
    const dPhi = Math.acos(2 * rng() - 1);
    const dAmp = 0.45 + rng() * 0.72;

    // Color mix: 64% neutral mist, 22% primary blue, 14% light sky accent
    const pick = rng();
    const colorIdx: 0 | 1 | 2 = pick < 0.64 ? 0 : pick < 0.86 ? 1 : 2;

    // Size distribution: refined fine optical dots with occasional brighter foreground nodes
    const size =
      rng() < 0.14 ? 2.0 + rng() * 1.0 : 1.0 + rng() * 0.96;

    particles.push({
      x: startX,
      y: startY,
      z: startZ,
      fromX: startX,
      fromY: startY,
      fromZ: startZ,
      targets: [s, t, w],
      driftX: Math.sin(dPhi) * Math.cos(dTheta) * dAmp * 1.25,
      driftY: Math.cos(dPhi) * dAmp * 0.9,
      driftZ: Math.sin(dPhi) * Math.sin(dTheta) * dAmp,
      stagger: rng() * 0.34,
      size,
      colorIdx,
      phase: rng() * Math.PI * 2,
      speed: 0.65 + rng() * 0.7,
      ox: 0,
      oy: 0,
    });
  }

  return particles;
}

/* ── Pre-rendered depth-of-field sprite atlas ── */

function resolveRgbTriplet(token: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  const hex = raw.startsWith("#") ? raw : fallback;
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "245, 245, 247";
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function buildSpriteStamp(rgb: string, tier: 0 | 1 | 2 | 3): HTMLCanvasElement {
  const dim = 32;
  const half = dim / 2;
  const c = document.createElement("canvas");
  c.width = dim;
  c.height = dim;
  const g = c.getContext("2d");
  if (!g) return c;

  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  if (tier === 0) {
    // Crisp focal-plane pinpoint
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.55, `rgba(${rgb}, 0.95)`);
    grad.addColorStop(0.75, `rgba(${rgb}, 0.25)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  } else if (tier === 1) {
    // Slightly soft mid-depth dot
    grad.addColorStop(0, `rgba(${rgb}, 0.95)`);
    grad.addColorStop(0.38, `rgba(${rgb}, 0.72)`);
    grad.addColorStop(0.72, `rgba(${rgb}, 0.16)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  } else if (tier === 2) {
    // Soft out-of-focus bokeh
    grad.addColorStop(0, `rgba(${rgb}, 0.78)`);
    grad.addColorStop(0.32, `rgba(${rgb}, 0.45)`);
    grad.addColorStop(0.7, `rgba(${rgb}, 0.1)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  } else {
    // Airy deep / close-lens bokeh disc
    grad.addColorStop(0, `rgba(${rgb}, 0.56)`);
    grad.addColorStop(0.35, `rgba(${rgb}, 0.3)`);
    grad.addColorStop(0.75, `rgba(${rgb}, 0.06)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  }

  g.fillStyle = grad;
  g.fillRect(0, 0, dim, dim);
  return c;
}

function buildSpriteAtlas(theme: "dark" | "light"): HTMLCanvasElement[][] {
  const palette =
    theme === "dark"
      ? [
          resolveRgbTriplet("--color-paper-2", "#f5f5f7"),
          resolveRgbTriplet("--color-primary", "#2997ff"),
          resolveRgbTriplet("--color-accent", "#52acff"),
        ]
      : [
          resolveRgbTriplet("--color-ink", "#09090b"),
          resolveRgbTriplet("--color-primary-ink", "#0066cc"),
          resolveRgbTriplet("--color-primary", "#2997ff"),
        ];

  return palette.map((rgb) => [
    buildSpriteStamp(rgb, 0),
    buildSpriteStamp(rgb, 1),
    buildSpriteStamp(rgb, 2),
    buildSpriteStamp(rgb, 3),
  ]);
}

export default function AiParticleField({
  active,
  theme = "dark",
}: {
  active: boolean;
  theme?: "dark" | "light";
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const controlsRef = useRef<{
    start: () => void;
    stop: () => void;
  } | null>(null);

  useEffect(() => {
    activeRef.current = active;
    if (active) {
      controlsRef.current?.start();
    } else {
      controlsRef.current?.stop();
    }
  }, [active]);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let clock = 0;

    let particleCount =
      box.getBoundingClientRect().width < 480 ? MOBILE_COUNT : DESKTOP_COUNT;
    let particles = createParticles(particleCount);
    let slots: RenderSlot[] = Array.from({ length: particleCount }, (_, idx) => ({
      idx,
      sx: 0,
      sy: 0,
      rz: 0,
      scale: 1,
    }));

    const atlas = buildSpriteAtlas(theme);

    /* Morph choreography state */
    let phase: "entry" | "hold" | "morph" = reduce ? "hold" : "entry";
    let phaseElapsed = 0;
    let currentShape = 0;
    let nextShape = 0;
    let clickPulse = 0;

    /* Pointer interaction state */
    let pointerX = -1e4;
    let pointerY = -1e4;
    let pointerTarget = 0;
    let pointerStrength = 0;
    let tiltX = 0;
    let tiltY = 0;

    const snapshotFromCurrent = () => {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.fromX = p.x;
        p.fromY = p.y;
        p.fromZ = p.z;
      }
    };

    const triggerNextShape = () => {
      if (reduce) return;
      snapshotFromCurrent();
      currentShape = phase === "morph" ? nextShape : currentShape;
      nextShape = (currentShape + 1) % SHAPE_COUNT;
      phase = "morph";
      phaseElapsed = 0;
      clickPulse = 1;
    };

    /* For reduced motion, settle particles directly on the Orbital Sphere */
    if (reduce) {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const target = p.targets[0];
        p.x = target[0];
        p.y = target[1];
        p.z = target[2];
      }
    }

    const stepSimulation = (dt: number) => {
      clock += dt;
      phaseElapsed += dt;
      pointerStrength += (pointerTarget - pointerStrength) * 0.08;
      clickPulse *= Math.pow(0.92, dt / 16.67);

      // Advance choreography state
      if (phase === "entry" && phaseElapsed >= ENTRY_MS) {
        phase = "hold";
        phaseElapsed = 0;
      } else if (phase === "hold" && phaseElapsed >= HOLD_MS) {
        snapshotFromCurrent();
        nextShape = (currentShape + 1) % SHAPE_COUNT;
        phase = "morph";
        phaseElapsed = 0;
      } else if (phase === "morph" && phaseElapsed >= MORPH_MS) {
        currentShape = nextShape;
        phase = "hold";
        phaseElapsed = 0;
      }

      // Smooth pointer camera parallax
      const normX = w > 0 ? (pointerX / w - 0.5) * 2 : 0;
      const normY = h > 0 ? (pointerY / h - 0.5) * 2 : 0;
      const targetTiltY = pointerStrength * normX * 0.24;
      const targetTiltX = pointerStrength * -normY * 0.18;
      tiltY += (targetTiltY - tiltY) * 0.06;
      tiltX += (targetTiltX - tiltX) * 0.06;

      const tSec = clock * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle continuous harmonic breathing
        const breatheAmp = phase === "hold" ? 0.024 : 0.032;
        const bx = Math.sin(tSec * p.speed + p.phase) * breatheAmp;
        const by = Math.cos(tSec * p.speed * 0.85 + p.phase * 1.3) * breatheAmp;
        const bz = Math.sin(tSec * p.speed * 0.7 + p.phase * 0.7) * breatheAmp;

        if (phase === "entry") {
          const raw = clamp01(phaseElapsed / ENTRY_MS);
          const local = clamp01((raw - p.stagger * 0.55) / (1 - p.stagger * 0.55));
          const u = easeOutExpo(local);
          const dst = p.targets[0];
          const swirl = Math.sin(Math.PI * u) * 0.22;

          p.x = p.fromX + (dst[0] - p.fromX) * u + p.driftY * swirl + bx;
          p.y = p.fromY + (dst[1] - p.fromY) * u - p.driftX * swirl + by;
          p.z = p.fromZ + (dst[2] - p.fromZ) * u + p.driftZ * swirl + bz;
        } else if (phase === "hold") {
          const dst = p.targets[currentShape];
          const ease = 1 - Math.pow(0.88, dt / 16.67);
          const tx = dst[0] + bx;
          const ty = dst[1] + by;
          const tz = dst[2] + bz;
          p.x += (tx - p.x) * ease;
          p.y += (ty - p.y) * ease;
          p.z += (tz - p.z) * ease;
        } else {
          // Morph phase: outer & staggered particles bloom into a floating cloud then gather
          const raw = clamp01(phaseElapsed / MORPH_MS);
          const span = 1 - p.stagger;
          const local = clamp01((raw - p.stagger * 0.5) / Math.max(0.25, span));
          const u = easeInOutCubic(local);
          const dst = p.targets[nextShape];

          // Smooth cloud dispersion envelope peaks mid-transition
          const bloom = Math.sin(Math.PI * u) * (1 + clickPulse * 0.35);
          const curl = Math.sin(tSec * 1.3 + p.phase) * 0.14 * bloom;

          p.x =
            p.fromX +
            (dst[0] - p.fromX) * u +
            (p.driftX + curl) * bloom +
            bx;
          p.y =
            p.fromY +
            (dst[1] - p.fromY) * u +
            (p.driftY - curl * 0.7) * bloom +
            by;
          p.z =
            p.fromZ +
            (dst[2] - p.fromZ) * u +
            p.driftZ * bloom +
            bz;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (w === 0 || h === 0) return;

      const tSec = clock * 0.001;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const unitScale = Math.min(w, h) * 0.43;

      // Calm continuous 3D orbit + pointer parallax
      const rotY = tSec * 0.19 + tiltY;
      const rotX = Math.sin(tSec * 0.13) * 0.16 + 0.12 + tiltX;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cursorR2 = CURSOR_RADIUS * CURSOR_RADIUS;
      const damp = 0.12;

      // Project every particle into screen space
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Y-axis then X-axis 3D rotation
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const persp = FOV / Math.max(1.2, CAMERA_Z - z2);
        const baseSx = cx + x1 * unitScale * persp;
        const baseSy = cy + y2 * unitScale * persp;

        // Gentle pointer repulsion swirl on fine pointers
        let targetOx = 0;
        let targetOy = 0;
        if (pointerStrength > 0.01) {
          const dx = baseSx - pointerX;
          const dy = baseSy - pointerY;
          const d2 = dx * dx + dy * dy;
          if (d2 < cursorR2 && d2 > 0.01) {
            const dist = Math.sqrt(d2);
            const falloff = (1 - dist / CURSOR_RADIUS);
            const force = falloff * falloff * 24 * pointerStrength;
            const nx = dx / dist;
            const ny = dy / dist;
            // Slight radial push + subtle tangential drift
            targetOx = (nx * 0.85 - ny * 0.3) * force;
            targetOy = (ny * 0.85 + nx * 0.3) * force;
          }
        }
        p.ox += (targetOx - p.ox) * damp;
        p.oy += (targetOy - p.oy) * damp;

        const slot = slots[i];
        slot.idx = i;
        slot.sx = baseSx + p.ox;
        slot.sy = baseSy + p.oy;
        slot.rz = z2;
        slot.scale = persp;
      }

      // Painter's algorithm: sort back-to-front by rotated depth
      slots.sort((a, b) => a.rz - b.rz);

      const edgeMarginX = w * 0.06;
      const edgeMarginY = h * 0.06;

      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        const p = particles[slot.idx];

        // Soft edge fade so dispersed particles never clip harshly at canvas bounds
        const edgeX = clamp01(Math.min(slot.sx, w - slot.sx) / Math.max(1, edgeMarginX));
        const edgeY = clamp01(Math.min(slot.sy, h - slot.sy) / Math.max(1, edgeMarginY));
        const edgeFade = edgeX * edgeY;
        if (edgeFade < 0.02) continue;

        // Depth-of-field tier from distance to focal plane
        const defocus = Math.abs(slot.rz - FOCAL_Z);
        const tier: 0 | 1 | 2 | 3 =
          defocus < 0.28 ? 0 : defocus < 0.62 ? 1 : defocus < 1.0 ? 2 : 3;

        // Normalized depth factor (0 = far back, 1 = near front)
        const depthNorm = clamp01((slot.rz + 1.45) / 2.9);
        const twinkle = 0.88 + 0.12 * Math.sin(tSec * p.speed * 1.4 + p.phase);

        const baseAlpha =
          theme === "dark"
            ? 0.18 + depthNorm * 0.74
            : p.colorIdx === 0
              ? 0.11 + depthNorm * 0.45
              : 0.2 + depthNorm * 0.66;
        const alpha = clamp01(baseAlpha * twinkle * edgeFade);
        if (alpha < 0.02) continue;

        // Slight bokeh expansion for out-of-focus dots
        const bokehBoost = 1 + tier * 0.24;
        const radius = p.size * slot.scale * bokehBoost;
        const drawSize = radius * 3.0;

        const sprite = atlas[p.colorIdx][tier];
        ctx.globalAlpha = alpha;
        ctx.drawImage(
          sprite,
          slot.sx - drawSize * 0.5,
          slot.sy - drawSize * 0.5,
          drawSize,
          drawSize,
        );
      }

      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(now - last, 50);
      last = now;
      stepSimulation(dt);
      draw();
    };

    const start = () => {
      if (raf || reduce || !activeRef.current) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    controlsRef.current = { start, stop };

    const resize = () => {
      const rect = box.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-balance particle budget across mobile/desktop breakpoints
      const desired = w < 480 ? MOBILE_COUNT : DESKTOP_COUNT;
      if (desired !== particleCount) {
        particleCount = desired;
        particles = createParticles(particleCount);
        slots = Array.from({ length: particleCount }, (_, idx) => ({
          idx,
          sx: 0,
          sy: 0,
          rz: 0,
          scale: 1,
        }));
        if (reduce || phase !== "entry") {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const t = p.targets[currentShape];
            p.x = t[0];
            p.y = t[1];
            p.z = t[2];
          }
        }
      }

      draw();
      canvas.style.opacity = "1";
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerTarget = 1;
    };

    const onPointerLeave = () => {
      pointerTarget = 0;
    };

    const onClick = () => {
      triggerNextShape();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(box);

    if (!reduce) {
      box.addEventListener("click", onClick);
    }
    if (fine && !reduce) {
      box.addEventListener("pointermove", onPointerMove, { passive: true });
      box.addEventListener("pointerleave", onPointerLeave);
    }

    resize();
    if (activeRef.current && !reduce) {
      start();
    }

    return () => {
      stop();
      controlsRef.current = null;
      ro.disconnect();
      box.removeEventListener("click", onClick);
      box.removeEventListener("pointermove", onPointerMove);
      box.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [theme]);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="relative mx-auto h-52 w-full cursor-pointer select-none sm:h-72 lg:h-108 xl:h-120"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-0 transition-opacity duration-700 ease-out"
      />
    </div>
  );
}
