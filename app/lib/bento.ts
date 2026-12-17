/** Tile sizes, in grid cells. Every tile on a bento grid is one of these. */
export const TILE_SIZES = {
  small: { cols: 1, rows: 1 },
  wide: { cols: 2, rows: 1 },
  tall: { cols: 1, rows: 2 },
  large: { cols: 2, rows: 2 },
} as const;

export type TileSize = keyof typeof TILE_SIZES;

export interface Spot { col: number; row: number; cols: number; rows: number }

const covers = (spot: Spot, col: number, row: number) =>
  col >= spot.col && col < spot.col + spot.cols && row >= spot.row && row < spot.row + spot.rows;

const overlaps = (a: Spot, b: Spot) =>
  a.col < b.col + b.cols && b.col < a.col + a.cols && a.row < b.row + b.rows && b.row < a.row + a.rows;

function firstFit(taken: Spot[], size: { cols: number; rows: number }, columns: number): Spot {
  for (let row = 0; ; row++) {
    for (let col = 0; col + size.cols <= columns; col++) {
      const spot = { col, row, cols: size.cols, rows: size.rows };
      if (!taken.some((other) => overlaps(spot, other))) return spot;
    }
  }
}

/** Every way a tile could grow by one row or column without hitting another. */
function growths(spots: Spot[], index: number, columns: number, height: number): Spot[] {
  const { col, row, cols, rows } = spots[index];
  return [
    { col, row, cols: cols + 1, rows },
    { col, row, cols, rows: rows + 1 },
    { col: col - 1, row, cols: cols + 1, rows },
    { col, row: row - 1, cols, rows: rows + 1 },
  ].filter((spot) =>
    spot.col >= 0 && spot.row >= 0 &&
    spot.col + spot.cols <= columns && spot.row + spot.rows <= height &&
    !spots.some((other, i) => i !== index && overlaps(spot, other)));
}

/**
 * Places tiles in order on a grid with no holes, whatever the mix of sizes.
 * Each tile takes the first spot it fits. Gaps left over are filled by growing
 * the smallest neighbour, the last one if several tie. If nothing can grow, the last tile that isn't small
 * becomes small and the layout is tried again; all-small tiles always fit.
 */
export function packBento(sizes: { cols: number; rows: number }[], columns: number): Spot[] {
  const spots: Spot[] = [];
  for (const size of sizes) spots.push(firstFit(spots, size, columns));
  const height = Math.max(0, ...spots.map(({ row, rows }) => row + rows));

  const hasHole = () => {
    for (let row = 0; row < height; row++) {
      for (let col = 0; col < columns; col++) {
        if (!spots.some((spot) => covers(spot, col, row))) return true;
      }
    }
    return false;
  };

  while (hasHole()) {
    const options = spots.flatMap((_, index) =>
      growths(spots, index, columns, height).map((spot) => ({ index, spot })));
    if (options.length === 0) {
      const last = sizes.map(({ cols, rows }) => cols * rows > 1).lastIndexOf(true);
      return packBento(sizes.map((size, i) => (i === last ? TILE_SIZES.small : size)), columns);
    }
    const smallest = options.reduce((a, b) =>
      b.spot.cols * b.spot.rows <= a.spot.cols * a.spot.rows ? b : a);
    spots[smallest.index] = smallest.spot;
  }
  return spots;
}
