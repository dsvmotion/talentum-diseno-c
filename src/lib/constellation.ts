/*
 * Constellation: a small projected-3D scene on a 2D canvas (no WebGL).
 * Nodes are the people of a team. Four formations, one per step of the method:
 *   0 seen from inside (flat, scattered)
 *   1 laid out on the floor of the studio (seen from outside)
 *   2 the invisible dynamics appear (ghost nodes)
 *   3 a new position (ring around a hub)
 * Colours come from CSS custom properties on the canvas, never from literals.
 */
type V3 = [number, number, number];

export interface Layout {
  cx: number; // 0..1 of canvas width
  cy: number; // 0..1 of canvas height
  r: number; // radius in px
}

export interface ConstellationOptions {
  reduced: boolean;
  drift: boolean; // slow idle rotation
  layout: (w: number, h: number) => Layout;
  intro?: boolean;
}

export interface Engine {
  setProgress(p: number): void;
  setVisible(v: boolean): void;
  resize(): void;
  destroy(): void;
}

const REAL = 13;
const GHOST = 6;
const N = REAL + GHOST; // node 0 is the hub

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scatter(rnd: () => number): { x: number; z: number }[] {
  const pts: { x: number; z: number }[] = [];
  let guard = 0;
  while (pts.length < REAL && guard++ < 4000) {
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * 0.95;
    const p = { x: Math.cos(a) * d, z: Math.sin(a) * d * 0.9 };
    if (pts.every((q) => Math.hypot(q.x - p.x, q.z - p.z) > 0.36)) pts.push(p);
  }
  return pts;
}

function build() {
  const rnd = mulberry(20260);
  const base = scatter(rnd);
  const F: V3[][] = [[], [], [], []];
  const ghostAlpha = [0, 0, 1, 0.85];

  // hub: node 0 sits near the middle of the scatter, then at the centre of the ring
  base[0] = { x: 0.08, z: -0.04 };

  for (let i = 0; i < REAL; i++) {
    const p = base[i];
    // 0: standing upright, almost flat (a view from inside the team)
    F[0].push([p.x * 1.05, p.z * 0.9, (rnd() - 0.5) * 0.22]);
    // 1: the same positions laid on the floor (y is up; the floor is low)
    F[1].push([p.x, -0.42, p.z]);
    // 2: the same, a little more open
    F[2].push([p.x * 1.08, -0.42, p.z * 1.08]);
    // 3: a ring around the hub
    if (i === 0) F[3].push([0, -0.42, 0]);
    else {
      const k = (i - 1) / (REAL - 1);
      const a = k * Math.PI * 2 + 0.3;
      F[3].push([Math.cos(a) * 0.86, -0.42, Math.sin(a) * 0.86]);
    }
  }
  for (let g = 0; g < GHOST; g++) {
    const a = (g / GHOST) * Math.PI * 2 + 0.6;
    const rr = 0.35 + rnd() * 0.5;
    const hi = g % 2 ? 0.32 : -0.1;
    F[0].push([Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0]);
    F[1].push([Math.cos(a) * 0.1, -0.42, Math.sin(a) * 0.1]);
    F[2].push([Math.cos(a) * rr * 1.1, hi + 0.1, Math.sin(a) * rr * 1.1]);
    // 3: the hidden nodes settle in the gaps of the ring, slightly above it
    const aa = ((g + 0.5) / GHOST) * Math.PI * 2 + 0.3 + 0.2;
    F[3].push([Math.cos(aa) * 0.5, -0.1, Math.sin(aa) * 0.5]);
  }
  // camera per formation: yaw, pitch, zoom
  const cam = [
    { yaw: 0, pitch: 0.02, zoom: 1.0 },
    { yaw: 0.32, pitch: 0.95, zoom: 1.05 },
    { yaw: -0.5, pitch: 0.55, zoom: 1.0 },
    { yaw: 0.9, pitch: 0.78, zoom: 1.08 },
  ];
  const delay: number[] = [];
  for (let i = 0; i < N; i++) delay.push(((i * 0.6180339) % 1) * 0.38);
  return { F, cam, ghostAlpha, delay };
}

const scene = build();

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function createConstellation(canvas: HTMLCanvasElement, opts: ConstellationOptions): Engine {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { setProgress() {}, setVisible() {}, resize() {}, destroy() {} };
  const c2d = ctx;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let lay: Layout = { cx: 0.5, cy: 0.5, r: 200 };
  let target = 0;
  let shown = 0;
  let visible = true;
  let raf = 0;
  let last = performance.now();
  let clock = 0;
  let intro = opts.intro && !opts.reduced ? 0 : 1;
  let yawUser = 0;
  let pitchUser = 0;
  let yawVel = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  const mouse = { x: -9999, y: -9999, on: false, nx: 0, ny: 0 };
  const off: [number, number][] = Array.from({ length: N }, () => [0, 0]);
  let col = { node: "", hub: "", edge: "", ghost: "", accent: "" };

  function readColours() {
    const s = getComputedStyle(canvas);
    const g = (n: string) => s.getPropertyValue(n).trim();
    col = { node: g("--c-node"), hub: g("--c-hub"), edge: g("--c-edge"), ghost: g("--c-ghost"), accent: g("--c-accent") };
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(r.width));
    h = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    lay = opts.layout(w, h);
    readColours();
    if (opts.reduced || !visible) draw();
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    if (intro < 1) intro = Math.min(1, intro + dt / 1.5);
    if (opts.reduced) shown = target;
    else shown += (target - shown) * (1 - Math.exp(-dt * 5));
    if (!dragging) {
      yawUser += yawVel * dt * 60;
      yawVel *= 0.94;
      if (Math.abs(yawVel) < 0.0004) yawVel = 0;
    }
    draw();
    if (visible && !opts.reduced) schedule();
  }

  function schedule() {
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function draw() {
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2d.clearRect(0, 0, w, h);
    const R = lay.r;
    const cx = lay.cx * w;
    const cy = lay.cy * h;

    const idx = clamp(Math.floor(shown), 0, 2);
    const t = clamp(shown - idx, 0, 1);
    const camA = scene.cam[idx];
    const camB = scene.cam[Math.min(3, idx + 1)];
    const ct = smooth(t);
    const driftYaw = opts.drift && !opts.reduced ? Math.sin(clock * 0.18) * 0.35 + clock * 0.02 : 0;
    const mouseYaw = mouse.on && !opts.reduced ? mouse.nx * 0.35 : 0;
    const mousePitch = mouse.on && !opts.reduced ? mouse.ny * 0.18 : 0;
    const yaw = lerp(camA.yaw, camB.yaw, ct) + driftYaw + mouseYaw + yawUser;
    const pitch = clamp(lerp(camA.pitch, camB.pitch, ct) + mousePitch + pitchUser, -0.2, 1.3);
    const zoom = lerp(camA.zoom, camB.zoom, ct);
    const cyaw = Math.cos(yaw);
    const syaw = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const focal = 3.1;

    type P = { x: number; y: number; z: number; s: number; sx: number; sy: number; a: number; i: number; hot: number };
    const pts: P[] = [];
    const spread = 1 + (1 - smooth(intro)) * 1.4;

    for (let i = 0; i < N; i++) {
      const k = clamp((t * 1.45 - scene.delay[i]) / 1.0);
      const e = smooth(k);
      const A = scene.F[idx][i];
      const B = scene.F[Math.min(3, idx + 1)][i];
      let x = lerp(A[0], B[0], e) * spread;
      let y = lerp(A[1], B[1], e) * spread;
      let z = lerp(A[2], B[2], e) * spread;
      // rotate around Y (yaw), then X (pitch)
      const x1 = x * cyaw + z * syaw;
      const z1 = -x * syaw + z * cyaw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      x = x1;
      y = y2;
      z = z2;
      const s = focal / (focal + z * 0.9) * zoom;
      let sx = cx + x * R * s;
      let sy = cy - y * R * s;
      let hot = 0;
      // pointer attraction (mouse only)
      if (mouse.on && !opts.reduced) {
        const dx = mouse.x - sx;
        const dy = mouse.y - sy;
        const d = Math.hypot(dx, dy);
        const reach = R * 0.55;
        const want = d < reach ? (1 - d / reach) * 0.22 : 0;
        hot = d < reach ? 1 - d / reach : 0;
        off[i][0] = lerp(off[i][0], dx * want, 0.14);
        off[i][1] = lerp(off[i][1], dy * want, 0.14);
      } else {
        off[i][0] *= 0.9;
        off[i][1] *= 0.9;
      }
      sx += off[i][0];
      sy += off[i][1];
      let a = 1;
      if (i >= REAL) {
        const ga = lerp(scene.ghostAlpha[idx], scene.ghostAlpha[Math.min(3, idx + 1)], e);
        a = ga;
      }
      a *= smooth(intro);
      pts.push({ x, y, z, s, sx, sy, a, i, hot });
    }

    // the floor of the studio: a circle that appears once the team is seen from outside
    const floorA = lerp(idx === 0 ? 0 : 1, 1, 1) * smooth(clamp(shown / 0.9)) * smooth(intro);
    const rings = floorA > 0.01 ? [1.06, 0.62] : [];
    for (const rr of rings) {
      c2d.beginPath();
      const seg = 96;
      for (let k = 0; k <= seg; k++) {
        const a = (k / seg) * Math.PI * 2;
        const fx = Math.cos(a) * rr;
        const fz = Math.sin(a) * rr;
        const fy = -0.42;
        const x1 = fx * cyaw + fz * syaw;
        const z1 = -fx * syaw + fz * cyaw;
        const y2 = fy * cp - z1 * sp;
        const z2 = fy * sp + z1 * cp;
        const s = focal / (focal + z2 * 0.9) * zoom;
        const px = cx + x1 * R * s;
        const py = cy - y2 * R * s;
        if (k === 0) c2d.moveTo(px, py);
        else c2d.lineTo(px, py);
      }
      c2d.closePath();
      c2d.strokeStyle = col.edge;
      c2d.globalAlpha = (rr > 1 ? 0.3 : 0.14) * floorA;
      c2d.lineWidth = 0.6;
      c2d.stroke();
    }

    // edges: each node to its two nearest neighbours in 3D
    const ring = clamp(shown - 2, 0, 1); // 0..1 across formation 2 -> 3
    const hubW = smooth(ring);
    c2d.lineWidth = 0.7;
    const maxD = 0.95;
    const drawn = new Set<string>();
    const edgeList: { a: P; b: P; w: number }[] = [];
    for (let i = 0; i < N; i++) {
      const pi = pts[i];
      if (pi.a < 0.02) continue;
      const near: [number, number][] = [];
      for (let j = 0; j < N; j++) {
        if (j === i || pts[j].a < 0.02) continue;
        const d = Math.hypot(pi.x - pts[j].x, pi.y - pts[j].y, pi.z - pts[j].z);
        near.push([d, j]);
      }
      near.sort((a, b) => a[0] - b[0]);
      const kN = i >= REAL ? 1 : 2;
      for (let n = 0; n < kN && n < near.length; n++) {
        const [d, j] = near[n];
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (drawn.has(key) || d > maxD) continue;
        drawn.add(key);
        const pj = pts[j];
        const ghostEdge = i >= REAL || j >= REAL;
        const depth = clamp(1 - (pi.z + pj.z) * 0.18, 0.35, 1);
        c2d.strokeStyle = col.edge;
        c2d.globalAlpha = (ghostEdge ? 0.5 : 0.7) * (1 - d / maxD) * Math.min(pi.a, pj.a) * depth;
        if (ghostEdge) c2d.setLineDash([2, 5]);
        else c2d.setLineDash([]);
        c2d.beginPath();
        c2d.moveTo(pi.sx, pi.sy);
        c2d.lineTo(pj.sx, pj.sy);
        c2d.stroke();
        if (!ghostEdge) edgeList.push({ a: pi, b: pj, w: (1 - d / maxD) * Math.min(pi.a, pj.a) });
      }
    }
    c2d.setLineDash([]);
    // small signals travel along the edges of the hero and page-head scenes
    if (opts.drift && !opts.reduced) {
      c2d.fillStyle = col.hub;
      edgeList.forEach((e, k) => {
        const u = (clock * 0.16 + k * 0.371) % 1;
        const px = lerp(e.a.sx, e.b.sx, u);
        const py = lerp(e.a.sy, e.b.sy, u);
        c2d.globalAlpha = Math.min(1, e.w * 1.6) * Math.sin(u * Math.PI) * 0.95;
        c2d.beginPath();
        c2d.arc(px, py, 1.3, 0, Math.PI * 2);
        c2d.fill();
      });
    }
    // hub spokes in the accent, only in the last formation
    if (hubW > 0.01) {
      const hub = pts[0];
      c2d.strokeStyle = col.accent;
      c2d.lineWidth = 0.8;
      for (let j = 1; j < REAL; j++) {
        c2d.globalAlpha = 0.6 * hubW * pts[j].a;
        c2d.beginPath();
        c2d.moveTo(hub.sx, hub.sy);
        c2d.lineTo(pts[j].sx, pts[j].sy);
        c2d.stroke();
      }
      if (!opts.reduced && hubW > 0.6) {
        c2d.fillStyle = col.node;
        for (let j = 1; j < REAL; j++) {
          const u = (clock * 0.22 + j * 0.19) % 1;
          c2d.globalAlpha = hubW * Math.sin(u * Math.PI);
          c2d.beginPath();
          c2d.arc(lerp(hub.sx, pts[j].sx, u), lerp(hub.sy, pts[j].sy, u), 1.4, 0, Math.PI * 2);
          c2d.fill();
        }
      }
    }

    // nodes, far to near
    const order = [...pts].sort((a, b) => b.z - a.z);
    const baseR = Math.max(2.3, R * 0.0105);
    for (const p of order) {
      if (p.a < 0.02) continue;
      const depth = clamp(1 - p.z * 0.22, 0.45, 1);
      const rad = baseR * p.s * (p.i === 0 ? 1.55 : 1) * (1 + p.hot * 0.5);
      c2d.globalAlpha = p.a * depth;
      if (p.i >= REAL) {
        c2d.beginPath();
        c2d.arc(p.sx, p.sy, rad * 1.5, 0, Math.PI * 2);
        c2d.strokeStyle = col.ghost;
        c2d.lineWidth = 0.7;
        c2d.stroke();
      } else {
        // a small solid point inside a hairline ring
        c2d.beginPath();
        c2d.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
        c2d.fillStyle = p.i === 0 ? col.hub : col.node;
        c2d.fill();
        c2d.beginPath();
        c2d.arc(p.sx, p.sy, rad * 2.5 + p.hot * rad, 0, Math.PI * 2);
        c2d.strokeStyle = p.i === 0 ? col.hub : col.node;
        c2d.lineWidth = 0.6;
        c2d.globalAlpha = p.a * depth * (p.i === 0 ? 0.55 : 0.22 + p.hot * 0.4);
        c2d.stroke();
        if (p.i === 0) {
          c2d.beginPath();
          c2d.arc(p.sx, p.sy, rad * 4.4 + Math.sin(clock * 1.6) * (opts.reduced ? 0 : rad * 0.35), 0, Math.PI * 2);
          c2d.globalAlpha = p.a * depth * 0.28;
          c2d.stroke();
        }
      }
    }
    c2d.globalAlpha = 1;
  }

  // pointer
  function onMove(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    if (e.pointerType === "mouse") {
      mouse.on = true;
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.nx = (mouse.x / r.width - 0.5) * 2;
      mouse.ny = (mouse.y / r.height - 0.5) * 2;
    } else if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      yawUser += dx * 0.008;
      yawVel = dx * 0.0016;
      pitchUser = clamp(pitchUser - dy * 0.002, -0.35, 0.35);
      lastX = e.clientX;
      lastY = e.clientY;
      if (!raf && !visible) draw();
    }
  }
  function onLeave() {
    mouse.on = false;
  }
  function onDown(e: PointerEvent) {
    if (e.pointerType === "mouse") return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    yawVel = 0;
    canvas.setPointerCapture?.(e.pointerId);
  }
  function onUp() {
    dragging = false;
  }
  const interactive = !opts.reduced;
  if (interactive) {
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  resize();
  if (!opts.reduced) schedule();
  else draw();

  return {
    setProgress(p: number) {
      target = clamp(p, 0, 3);
      if (opts.reduced) {
        target = Math.round(target);
        shown = target;
        draw();
      } else if (!raf && visible) schedule();
    },
    setVisible(v: boolean) {
      visible = v;
      if (v) {
        last = performance.now();
        if (opts.reduced) draw();
        else schedule();
      }
    },
    resize,
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    },
  };
}
