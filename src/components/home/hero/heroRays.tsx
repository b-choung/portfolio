import { STROKE, WASH } from "./heroShapes";

/** One ray, in HeroPlayground's viewBox units: outer end (x, y), inner end
 *  (x, y) pointing at the shape it surrounds, then outer and inner widths. */
type Ray = [number, number, number, number, number, number];

/** Measured from the approved design reference: tapered wedges, wide and
 *  rounded at the outer end, narrow at the end facing the shape. */
const BUTTER_RAYS: Ray[] = [
  [137, 116, 190, 141, 29, 15],
  [195, 55, 224, 109, 32, 16],
  [277, 27, 273, 91, 36, 19],
];
const LIME_RAYS: Ray[] = [
  [463, 587, 435, 617, 16, 9],
  [486, 626, 447, 639, 17, 9],
  [481, 669, 447, 666, 14, 10],
];

const f = (n: number) => n.toFixed(1);

/** A point `dist` from (x, y) toward (tx, ty), as "x y". */
function toward(x: number, y: number, tx: number, ty: number, dist: number) {
  const len = Math.sqrt((tx - x) ** 2 + (ty - y) ** 2);
  return `${f(x + ((tx - x) / len) * dist)} ${f(y + ((ty - y) / len) * dist)}`;
}

/** Tapered quad with each corner rounded by a quadratic curve. */
function rayPath([ox, oy, ix, iy, ow, iw]: Ray) {
  const len = Math.sqrt((ox - ix) ** 2 + (oy - iy) ** 2);
  const nx = -(oy - iy) / len;
  const ny = (ox - ix) / len;
  const corners = [
    [ox + (nx * ow) / 2, oy + (ny * ow) / 2, ow * 0.4],
    [ox - (nx * ow) / 2, oy - (ny * ow) / 2, ow * 0.4],
    [ix - (nx * iw) / 2, iy - (ny * iw) / 2, iw * 0.25],
    [ix + (nx * iw) / 2, iy + (ny * iw) / 2, iw * 0.25],
  ];
  return (
    corners
      .map(([x, y, r], i) => {
        const [px, py] = corners[(i + 3) % 4];
        const [qx, qy] = corners[(i + 1) % 4];
        return `${i ? "L" : "M"}${toward(x, y, px, py, r)}Q${f(x)} ${f(y)} ${toward(x, y, qx, qy, r)}`;
      })
      .join("") + "Z"
  );
}

function Rays({ rays, fill }: { rays: Ray[]; fill: string }) {
  return (
    <g {...STROKE} aria-hidden="true" pointerEvents="none">
      {rays.map((ray) => (
        <path key={ray.join()} d={rayPath(ray)} fill={fill} />
      ))}
    </g>
  );
}

/** Butter rays off the code window's top-left corner. The reference paints
 *  these a little stronger than the other washes, so they use full butter. */
export const ButterRays = () => <Rays rays={BUTTER_RAYS} fill="var(--butter)" />;

/** Small lime rays beside the cloud bunny. */
export const LimeRays = () => <Rays rays={LIME_RAYS} fill={WASH.lime} />;
