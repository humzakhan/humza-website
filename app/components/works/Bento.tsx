import type { CSSProperties, ReactNode } from "react";
import { packBento, TILE_SIZES, type Spot, type TileSize } from "~/lib/bento";

const line = (start: number, span: number) => `${start + 1} / span ${span}`;

const place = (wide: Spot, phone: Spot) => ({
  "--col": line(wide.col, wide.cols),
  "--row": line(wide.row, wide.rows),
  "--phone-col": line(phone.col, phone.cols),
  "--phone-row": line(phone.row, phone.rows),
}) as CSSProperties;

/** Three columns of equal cells. On phones, two: small tiles pair up and
 *  every other size takes the full width. */
export function Bento<T extends { size: TileSize }>({ items, children }: {
  items: T[];
  children: (item: T, style: CSSProperties) => ReactNode;
}) {
  const wide = packBento(items.map(({ size }) => TILE_SIZES[size]), 3);
  const phone = packBento(items.map(({ size }) => ({ cols: size === "small" ? 1 : 2, rows: 1 })), 2);
  return <div className="bento">{items.map((item, i) => children(item, place(wide[i], phone[i])))}</div>;
}
