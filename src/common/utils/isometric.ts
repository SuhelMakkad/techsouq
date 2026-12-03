export interface Point {
  x: number;
  y: number;
}

export interface BoxShape {
  x: number;
  y: number;
  width: number;

  depth: number;
  height: number;
  base?: number;
}

export interface BoxFaces {
  top: Point[];
  left: Point[];
  right: Point[];
}

/** Screen height of one unit of elevation, as a fraction of the tile width. */
export const ELEVATION_RATIO = 0.5;

/**
 * Projects grid coordinates onto the 2:1 plane the Techsouq monogram is drawn on:
 * +x runs down and to the right, +y runs down and to the left, and +z rises straight up.
 */
export function project(x: number, y: number, z: number, tile: number): Point {
  return {
    x: ((x - y) * tile) / 2,
    y: ((x + y) * tile) / 4 - z * tile * ELEVATION_RATIO,
  };
}

/** Maps a screen position back to ground-level grid coordinates. */
export function unproject(screenX: number, screenY: number, tile: number): Point {
  const across = screenX / (tile / 2);
  const down = screenY / (tile / 4);

  return { x: (down + across) / 2, y: (down - across) / 2 };
}

/** Returns the three visible faces of a box, each wound from its top-left corner. */
export function boxFaces(shape: BoxShape, tile: number): BoxFaces {
  const { x, y, width, depth, height, base = 0 } = shape;
  const farX = x + width;
  const farY = y + depth;

  const top = base + height;
  const at = (gridX: number, gridY: number, gridZ: number) => project(gridX, gridY, gridZ, tile);

  return {
    top: [at(x, y, top), at(farX, y, top), at(farX, farY, top), at(x, farY, top)],
    left: [at(x, farY, top), at(farX, farY, top), at(farX, farY, base), at(x, farY, base)],
    right: [at(farX, farY, top), at(farX, y, top), at(farX, y, base), at(farX, farY, base)],
  };
}
