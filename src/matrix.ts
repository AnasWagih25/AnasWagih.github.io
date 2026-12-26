const { sin, cos, PI } = Math;
const tau = 2 * PI;
type Vector = [number, number, number];
type Surface = (u: number, v: number) => Vector;

function unit([x, y, z]: Vector): Vector {
  const length = Math.hypot(x, y, z) || 1;
  return [x / length, y / length, z / length];
}
function cross([a, b, c]: Vector, [x, y, z]: Vector): Vector {
  return [b * z - c * y, c * x - a * z, a * y - b * x];
}

// Sweep a circular section along a trefoil, perpendicular to its tangent.
const trefoil: Surface = (u, v) => {
  const t = tau * u;
  const tangent = unit([
    cos(t) + 4 * cos(2 * t),
    -sin(t) + 4 * sin(2 * t),
    -3.3 * cos(3 * t),
  ]);
  const normal = unit([tangent[1], -tangent[0], 0]);
  const binormal = cross(tangent, normal);
  const offset = (i: number) =>
    0.79 * (normal[i] * cos(tau * v) + binormal[i] * sin(tau * v));
  return [
    (sin(t) + 2 * sin(2 * t) + offset(0)) / 3.9,
    (cos(t) - 2 * cos(2 * t) - 0.3 + offset(1)) / 3.9,
    (-1.1 * sin(3 * t) + offset(2)) / 3.9,
  ];
};

const wave: Surface = (u, v) => {
  const x = u * 1.68 - 0.84,
    z = v * 1.24 - 0.62;
  return [x, 0.22 * sin(6 * x + 2 * z) + 0.14 * cos(5 * z - x), z];
};

const ripple: Surface = (u, v) => {
  const a = u * tau,
    b = PI * (v - 0.5);
  const r = 0.77 + 0.09 * cos(6 * a + 8 * b) * cos(b) ** 2;
  return [r * cos(b) * cos(a), r * sin(b), r * cos(b) * sin(a)];
};

const forms = [
  { surface: trefoil, tilt: -0.14, spin: 0.13, roll: 0.48, size: 0.97 },
  { surface: wave, tilt: -0.62, spin: -0.37, roll: 0, size: 0.8 },
  { surface: ripple, tilt: 0.32, spin: -0.42, roll: 0, size: 0.93 },
];

function rotate(
  [x, y, z]: Vector,
  tilt: number,
  spin: number,
  roll: number,
): Vector {
  const a = x * cos(spin) + z * sin(spin);
  const b = z * cos(spin) - x * sin(spin);
  const c = y * cos(tilt) - b * sin(tilt);
  return [
    a * cos(roll) - c * sin(roll),
    a * sin(roll) + c * cos(roll),
    b * cos(tilt) + y * sin(tilt),
  ];
}

// Each particle keeps a permanent address on a 144 x 96 sheet. Fold the
// second half back along the first to wrap the same sheet around the knot.
function sample(form: (typeof forms)[number], i: number, j: number) {
  let u = (i + 0.5) / 144,
    v = (j + 0.5) / 96;
  if (form.surface === trefoil) {
    u = j < 48 ? u * 0.5 : 1 - u * 0.5;
    v = j < 48 ? v * 2 : 2 - 2 * v;
  }
  if (form.surface === ripple) v = Math.acos(1 - 2 * v) / PI;
  const surface = form.surface;
  const center = surface(u, v);
  const [x, y, z] = center;
  const [a, b, c] = surface(u + 0.0001, v);
  const [l, m, n] = surface(u, v + 0.0001);
  const normal = unit(cross([a - x, b - y, c - z], [l - x, m - y, n - z]));
  const turn = (p: Vector) => rotate(p, form.tilt, form.spin, form.roll);
  const [nx, ny, nz] = turn(normal);
  const [px, py, pz] = turn(center);
  return { x: px, y: py, z: pz, nx, ny, nz };
}

function particles() {
  const points = [];
  for (let i = 0; i < 144; i++) {
    for (let j = 0; j < 96; j++) {
      const route = forms.map((form) => sample(form, i, j));
      points.push({
        route,
        delay: (0.12 * i) / 144 + (0.05 * j) / 96,
        px: 0,
        py: 0,
        depth: 0,
        shade: 0,
        cell: 0,
        dx: 0,
        dy: 0,
        vx: 0,
        vy: 0,
      });
    }
  }
  return points;
}

// Minimum-jerk interpolation starts and ends with zero velocity and acceleration.
const ease = (t: number) => t * t * t * (10 + t * (6 * t - 15));
const hold = 4.8;
const travel = 3.6;
const period = hold + travel;

export function createRenderer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const points = particles();
  const grid = 160;
  const depth = new Float32Array(grid * grid);
  const buckets = Array.from({ length: 16 }, () => [] as typeof points);
  return (
    time: number,
    tilt: number,
    spin: number,
    dt: number,
    cursor: { x: number; y: number } | null,
  ) => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    if (!width) return;
    if (canvas.width !== width) canvas.width = canvas.height = width;
    ctx.setTransform(width / 500, 0, 0, width / 500, width / 2, width / 2);
    ctx.clearRect(-250, -250, 500, 500);
    const cycle = Math.floor(time / period);
    const index = cycle % forms.length;
    const next = (index + 1) % forms.length;
    const phase = Math.max(0, (time - cycle * period - hold) / travel);
    const blend = ease(phase);
    const arc = 4 * blend * (1 - blend);
    const scale =
      forms[index].size + (forms[next].size - forms[index].size) * blend;
    const a = tilt + 0.12 * sin(time * 0.46),
      b = spin + 0.19 * sin(time * 0.51);
    const ca = cos(a),
      sa = sin(a),
      cb = cos(b),
      sb = sin(b);
    const damping = Math.exp(-15 * dt);
    depth.fill(-2);
    for (const bucket of buckets) bucket.length = 0;

    for (const p of points) {
      const start = p.route[index],
        end = p.route[next];
      const t = phase
        ? ease(Math.max(0, Math.min(1, (phase - p.delay) / 0.83)))
        : 0;
      const s = 1 - t;
      // Bow the paths around the center to preserve the volume of the cloud.
      const bend = 1.32 * t * s;
      const u = start.x * s + end.x * t + bend * (end.z - start.z);
      const v = start.y * s + end.y * t + bend * (end.x - start.x) * 0.4;
      const w = start.z * s + end.z * t - bend * (end.x - start.x);
      const x = u * cb + w * sb,
        z = w * cb - u * sb;
      const y = v * ca - z * sa;
      p.depth = z * ca + v * sa;
      p.px = 225 * x;
      p.py = 225 * y;
      // Damped spring in the view plane. Nearby dots move with the pointer
      // field and return to their moving targets after the pointer leaves.
      if (cursor || p.dx || p.dy) {
        const rx = cursor ? p.px - cursor.x : 0;
        const ry = cursor ? p.py - cursor.y : 0;
        const force = Math.max(0, 1 - (rx * rx + ry * ry) / 4300) ** 2;
        p.vx = (p.vx + (force * rx * 0.48 - p.dx) * 190 * dt) * damping;
        p.vy = (p.vy + (force * ry * 0.48 - p.dy) * 190 * dt) * damping;
        p.dx += p.vx * dt;
        p.dy += p.vy * dt;
        if (!force && Math.abs(p.dx) + Math.abs(p.dy) < 0.001)
          p.dx = p.dy = p.vx = p.vy = 0;
        p.px += p.dx;
        p.py += p.dy;
      }
      const normalX = start.nx * s + end.nx * t,
        normalZ = start.nz * s + end.nz * t;
      const normalY = start.ny * s + end.ny * t;
      const nx = normalX * cb + normalZ * sb,
        nz = normalZ * cb - normalX * sb;
      const ny = normalY * ca - nz * sa;
      const facing = nz * ca + normalY * sa;
      const light =
        (nx * 0.42 + ny * 0.72) * Math.max(-1, Math.min(1, facing * 5));
      p.shade = 7 + light * 6 + p.depth * 6 + Math.abs(facing) * 2;
      p.cell = 80 + Math.round(p.px / 4) + (80 + Math.round(p.py / 4)) * grid;
      if (p.depth > depth[p.cell]) depth[p.cell] = p.depth;
    }
    // Depth testing gradually reveals the interior during each transition.
    for (const p of points) {
      const k = p.cell;
      const front = Math.max(
        depth[k],
        depth[k - 1],
        depth[k + 1],
        depth[k - grid],
        depth[k + grid],
      );
      const cover = Math.max(0, front - p.depth - 0.065);
      const alpha =
        Math.max(0, 1 - cover * 12) + Math.min(1, cover * 12) * arc * 0.36;
      if (alpha > 0.02)
        buckets[Math.min(15, Math.max(0, Math.round(p.shade * alpha)))].push(p);
    }
    ctx.fillStyle = getComputedStyle(canvas).color;
    buckets.forEach((bucket, i) => {
      const r = (1.12 + 0.083 * i) * scale * (1 - 0.16 * arc);
      ctx.globalAlpha = 0.16 + i * 0.056;
      ctx.beginPath();
      for (const p of bucket) {
        ctx.moveTo(p.px + r, p.py);
        ctx.arc(p.px, p.py, r, 0, tau);
      }
      ctx.fill();
    });
  };
}
