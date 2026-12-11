type Point = [number, number];
const corners: Point[] = [[0, -55], [56, 41], [-56, 41]];
const cross = (a: Point, b: Point) => a[0] * b[1] - a[1] * b[0];
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
const move = (p: Point, d: Point, t: number): Point => [p[0] + d[0] * t, p[1] + d[1] * t];

function boundary(p: Point, d: Point) {
  let closest = Infinity;
  let result: { point: Point; normal: Point } | undefined;
  for (let i = 0; i < 3; i++) {
    const a = corners[i], b = corners[(i + 1) % 3];
    const edge: Point = [b[0] - a[0], b[1] - a[1]];
    const rel: Point = [a[0] - p[0], a[1] - p[1]];
    const den = cross(d, edge);
    if (Math.abs(den) < 1e-8) continue;
    const t = cross(rel, edge) / den, u = cross(rel, d) / den;
    if (t <= .001 || t >= closest || u < -1e-8 || u > 1 + 1e-8) continue;
    closest = t;
    const n = Math.hypot(...edge);
    let normal: Point = [edge[1] / n, -edge[0] / n];
    // At an exact vertex a polished tip faces along the bisector of its two faces.
    if (u < 1e-7 || u > 1 - 1e-7) {
      const j = u < .5 ? (i + 2) % 3 : (i + 1) % 3;
      const v = corners[j], q = corners[(j + 1) % 3];
      const ex = q[0] - v[0], ey = q[1] - v[1], length = Math.hypot(ex, ey);
      const nx = normal[0] + ey / length, ny = normal[1] - ex / length, sum = Math.hypot(nx, ny);
      normal = [nx / sum, ny / sum];
    }
    result = { point: move(p, d, t), normal };
  }
  return result;
}

function transmit(d: Point, n: Point, eta: number): Point | undefined {
  const c = -dot(d, n);
  const k = 1 - eta * eta * (1 - c * c);
  if (k < 0) return;
  const f = eta * c - Math.sqrt(k);
  return [eta * d[0] + f * n[0], eta * d[1] + f * n[1]];
}

export function prismRay(degrees: number, ior: number) {
  const rad = degrees * Math.PI / 180;
  let d: Point = [Math.cos(rad), Math.sin(rad)];
  const start = move([0, 0], d, -460);
  const entry = boundary(start, d)!;
  const points: Point[] = [start, entry.point];
  d = transmit(d, entry.normal, 1 / ior)!;
  let origin = entry.point;
  for (let reflection = 0; reflection < 5; reflection++) {
    const hit = boundary(origin, d);
    if (!hit) break;
    points.push(hit.point);
    const inward: Point = [-hit.normal[0], -hit.normal[1]];
    const out = transmit(d, inward, ior);
    if (out) { points.push(move(hit.point, out, 480)); break; }
    const f = 2 * dot(d, inward);
    d = [d[0] - f * inward[0], d[1] - f * inward[1]];
    origin = hit.point;
  }
  return points;
}
