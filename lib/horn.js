// One-dimensional (Webster) model of a cosine-blend horn: two cylinders joined by a short
// smooth curve, both ends free. Lengths in mm. Mounting holes are left out.
export const C_TI = 5073; // wave speed in Ti-6Al-4V, m/s
export const BLEND = 4;
const N = 240;

export function radiusAt(x, back, ratio, blend = BLEND) {
  if (x <= back) return ratio;
  if (x >= back + blend) return 1;
  return 1 + ((ratio - 1) * (1 + Math.cos((Math.PI * (x - back)) / blend))) / 2;
}

// integrate from the back face (u = 1, no force) to the tip at frequency f
function shoot(f, back, tip, ratio, keep) {
  const L = back + BLEND + tip;
  const h = L / N;
  const k = (2 * Math.PI * f) / (C_TI * 1000);
  const area = (x) => radiusAt(x, back, ratio) ** 2;
  let u = 1;
  let F = 0;
  const shape = keep ? [1] : null;
  for (let i = 0; i < N; i++) {
    F -= area(i * h) * k * k * u * h * (i === 0 ? 0.5 : 1);
    u += (F / area((i + 0.5) * h)) * h;
    if (keep) shape.push(u);
  }
  F -= area(L) * k * k * u * h * 0.5;
  return { F, u, shape };
}

export function solveHorn(back, tip, ratio) {
  let a = 6000;
  let fa = shoot(a, back, tip, ratio).F;
  let b = a;
  while (b < 60000) {
    b += 500;
    const fb = shoot(b, back, tip, ratio).F;
    if (fa * fb < 0) break;
    a = b;
    fa = fb;
  }
  for (let i = 0; i < 22; i++) {
    const m = (a + b) / 2;
    const fm = shoot(m, back, tip, ratio).F;
    if (fa * fm <= 0) b = m;
    else {
      a = m;
      fa = fm;
    }
  }
  const end = shoot(a, back, tip, ratio, true);
  return { freq: a, gain: Math.abs(end.u), shape: end.shape, length: back + BLEND + tip };
}

// the blue-to-red scale used by simulation software
const STOPS = [
  [42, 82, 255],
  [30, 190, 255],
  [40, 225, 150],
  [250, 220, 60],
  [255, 80, 50],
];
export function ramp(t, alpha = 1, shade = 1) {
  const p = Math.max(0, Math.min(0.9999, t)) * (STOPS.length - 1);
  const i = Math.floor(p);
  const q = p - i;
  const c = STOPS[i].map((v, k) => Math.round((v + (STOPS[i + 1][k] - v) * q) * shade));
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
}

// draw the horn as a turning wireframe, coloured by how far each ring moves
export function drawHorn(ctx, o) {
  const { cx, cy, scale, back, ratio, sol, phase, amp, spin, tilt = 0, unit, alpha = 1, shade = 1, color } = o;
  const rings = 46;
  const segs = 22;
  const L = sol.length;
  const max = Math.max(...sol.shape.map(Math.abs));
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const pts = [];
  for (let i = 0; i <= rings; i++) {
    // more rings near the blend, where the shape changes
    const s = i / rings;
    const x = s * L;
    const disp = sol.shape[Math.round(s * (sol.shape.length - 1))] / max;
    const px = (x - L / 2) * scale + disp * amp * Math.cos(phase);
    const r = radiusAt(x, back, ratio) * unit;
    const row = [];
    for (let j = 0; j < segs; j++) {
      const th = spin + (j / segs) * Math.PI * 2;
      const y = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      const X = px + z * 0.34;
      row.push([cx + X * ct - y * st, cy + X * st + y * ct, z]);
    }
    pts.push({ row, d: Math.abs(disp), r });
  }
  ctx.lineWidth = 1;
  for (let i = 0; i <= rings; i++) {
    const { row, d, r } = pts[i];
    for (let j = 0; j < segs; j++) {
      const p = row[j];
      const q = row[(j + 1) % segs];
      const near = (p[2] / r + 1) / 2;
      if (color) {
        ctx.strokeStyle = typeof color === "function" ? color(d) : color;
        ctx.globalAlpha = alpha * (0.12 + near * 0.78);
      } else ctx.strokeStyle = ramp(d, alpha * (0.18 + near * 0.72), shade);
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(q[0], q[1]);
      if (i < rings) {
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(pts[i + 1].row[j][0], pts[i + 1].row[j][1]);
      }
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}
