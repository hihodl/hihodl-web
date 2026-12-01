/**
 * The route drawing of a shared flight (/f/<token>): the two airports in a
 * flat projection fitted to the box, an arc between them, and the plane on the
 * arc where it is. Pure: no React.
 *
 * The plane is put on the drawn arc, not at its raw projected point: the arc
 * is a picture, the real track is a great circle, and a plane floating off the
 * line reads as a bug. The point of the arc nearest the plane's position is
 * used, and the plane points along the arc there.
 */

export interface Pt {
  x: number;
  y: number;
}

export interface RouteDrawing {
  from: Pt;
  to: Pt;
  control: Pt;
  /** 0 at the origin, 1 at the destination. Null: no plane to draw. */
  t: number | null;
  plane: (Pt & { angle: number }) | null;
}

type LL = { lat: number; lon: number };

const ok = (p: { lat: number | null; lon: number | null } | null | undefined): p is LL =>
  !!p && typeof p.lat === "number" && typeof p.lon === "number" && Number.isFinite(p.lat) && Number.isFinite(p.lon);

/** The longitude moved by whole turns to sit within half a turn of `ref`, so a route over the antimeridian is drawn short. */
function near(lon: number, ref: number): number {
  let l = lon;
  while (l - ref > 180) l -= 360;
  while (l - ref < -180) l += 360;
  return l;
}

function bezier(a: Pt, c: Pt, b: Pt, t: number): Pt {
  const u = 1 - t;
  return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y };
}

function tangentAngle(a: Pt, c: Pt, b: Pt, t: number): number {
  const dx = 2 * (1 - t) * (c.x - a.x) + 2 * t * (b.x - c.x);
  const dy = 2 * (1 - t) * (c.y - a.y) + 2 * t * (b.y - c.y);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

export function routeDrawing(input: {
  from: { lat: number | null; lon: number | null };
  to: { lat: number | null; lon: number | null };
  position: LL | null;
  phase: string;
  width: number;
  height: number;
  pad: number;
}): RouteDrawing | null {
  const { from, to, width, height, pad } = input;
  if (!ok(from) || !ok(to)) return null;
  const toLon = near(to.lon, from.lon);
  const k = Math.cos((((from.lat + to.lat) / 2) * Math.PI) / 180) || 1;
  const project = (p: LL) => ({ x: near(p.lon, from.lon) * k, y: -p.lat });
  const A = project(from);
  const B = { x: toLon * k, y: -to.lat };
  // The arc's bow takes about a sixth of its length above the chord: leave room for it.
  const dx = Math.max(Math.abs(B.x - A.x), 1e-6);
  const dy = Math.abs(B.y - A.y);
  const chord = Math.hypot(dx, dy);
  const scale = Math.min((width - 2 * pad) / dx, (height - 2 * pad) / (dy + chord * 0.16 || 1e-6));
  const cx = (A.x + B.x) / 2;
  const cy = (A.y + B.y) / 2;
  const fit = (p: Pt): Pt => ({ x: width / 2 + (p.x - cx) * scale, y: height / 2 + (p.y - cy) * scale });
  const a = fit(A);
  const b = fit(B);
  // The arc bows up: its control point is off the chord's middle, to the chord's upper side.
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  let nx = -(b.y - a.y) / (len || 1);
  let ny = (b.x - a.x) / (len || 1);
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const control = { x: mx + nx * len * 0.28, y: my + ny * len * 0.28 };
  // Centre the whole drawing (the arc's top included) in the box.
  const top = Math.min(a.y, b.y, bezier(a, control, b, 0.5).y);
  const bottom = Math.max(a.y, b.y);
  const lift = height / 2 - (top + bottom) / 2;
  const A2 = { x: a.x, y: a.y + lift };
  const B2 = { x: b.x, y: b.y + lift };
  const C2 = { x: control.x, y: control.y + lift };

  let t: number | null = null;
  if (input.position && ok(input.position)) {
    const p = fit(project(input.position));
    const pp = { x: p.x, y: p.y + lift };
    let best = Infinity;
    for (let i = 0; i <= 100; i++) {
      const q = bezier(A2, C2, B2, i / 100);
      const d = Math.hypot(q.x - pp.x, q.y - pp.y);
      if (d < best) {
        best = d;
        t = i / 100;
      }
    }
  } else if (input.phase === "upcoming") {
    t = 0;
  } else if (input.phase === "landed") {
    t = 1;
  }
  const plane = t === null ? null : { ...bezier(A2, C2, B2, t), angle: tangentAngle(A2, C2, B2, Math.min(Math.max(t, 0.001), 0.999)) };
  return { from: A2, to: B2, control: C2, t, plane };
}

/** The SVG path of the arc from `t0` to `t1` (a part of a quadratic is a quadratic). */
export function arcPath(d: Pick<RouteDrawing, "from" | "to" | "control">, t0 = 0, t1 = 1): string {
  const split = (a: Pt, c: Pt, b: Pt, t: number) => {
    const ac = { x: a.x + (c.x - a.x) * t, y: a.y + (c.y - a.y) * t };
    const cb = { x: c.x + (b.x - c.x) * t, y: c.y + (b.y - c.y) * t };
    const m = { x: ac.x + (cb.x - ac.x) * t, y: ac.y + (cb.y - ac.y) * t };
    return { left: [a, ac, m] as const, right: [m, cb, b] as const };
  };
  let [a, c, b] = [d.from, d.control, d.to];
  if (t1 < 1) [a, c, b] = split(a, c, b, t1).left;
  if (t0 > 0) {
    const rel = t1 > 0 ? t0 / t1 : 0;
    [a, c, b] = split(a, c, b, rel).right;
  }
  const f = (n: number) => n.toFixed(1);
  return `M${f(a.x)} ${f(a.y)} Q${f(c.x)} ${f(c.y)} ${f(b.x)} ${f(b.y)}`;
}
