import type {Asset, Frames, MoveDirection, Point} from "../types/types.ts";

type Color = keyof typeof COLORS;

const COLORS = {
  yellow: [0, 0],
  silver: [8, 0],
  green: [0, 8],
  red: [8, 8],
} as const;


const TILE = 16;

// Everywhere below: wi, hi - size of the cut in the sprite, w, h - render size in game px

// [x offset, y offset, wi, hi, w, h], offsets are inside the 16×16 tile
type TankBox = readonly [ox: number, oy: number, wi: number, hi: number, w: number, h: number];

// Fine tune for every tank type and direction. Index is the tank row in the sprite:
// 0-3 user tank levels, 4-7 enemy tank types
const TANK_BOXES: readonly Record<MoveDirection, TankBox>[] = [
  {top: [1, 2, 13, 13, 13, 13], left: [2, 1, 13, 13, 13, 13], down: [1, 1, 13, 13, 13, 13], right: [1, 1, 13, 13, 13, 13]},
  {top: [1, 0, 13, 16, 13, 15], left: [0, 1, 16, 13, 15, 13], down: [1, 0, 13, 16, 13, 15], right: [0, 1, 16, 13, 15, 13]},
  {top: [1, 0, 13, 15, 14, 14], left: [0, 1, 15, 13, 14, 14], down: [1, 1, 13, 15, 14, 14], right: [1, 1, 15, 13, 14, 14]},
  {top: [1, 0, 14, 15, 15, 15], left: [0, 1, 15, 14, 15, 15], down: [1, 0, 14, 15, 15, 15], right: [1, 1, 15, 14, 15, 15]},
  {top: [1, 0, 13, 15, 14, 14], left: [0, 2, 15, 13, 14, 14], down: [1, 0, 13, 15, 14, 14], right: [1, 1, 15, 13, 14, 14]},
  {top: [1, 0, 13, 15, 14, 14], left: [0, 2, 15, 13, 14, 14], down: [1, 1, 13, 15, 14, 14], right: [1, 1, 15, 13, 14, 14]},
  {top: [1, 0, 13, 15, 14, 14], left: [0, 2, 15, 13, 14, 14], down: [0, 0, 13, 15, 14, 14], right: [1, 1, 15, 13, 14, 14]},
  {top: [1, 0, 13, 15, 14, 14], left: [0, 1, 15, 13, 14, 14], down: [1, 0, 13, 15, 14, 14], right: [0, 1, 15, 13, 14, 14]},
];

export const getTank = (color: Color, level: number): Frames => {
  const [col, row] = COLORS[color];
  const boxes = TANK_BOXES[level];

  // every direction has 2 animation frames in neighbour tiles
  const getFrames = (direction: MoveDirection, firstTile: number): Asset[] => {
    const [ox, oy, wi, hi, w, h] = boxes[direction];

    return [firstTile, firstTile + 1].map((tile) => ({
      point: [(col + tile) * TILE + ox, (row + level) * TILE + oy],
      wi,
      hi,
      w,
      h,
    }));
  };

  return {
    top: getFrames('top', 0),
    left: getFrames('left', 2),
    down: getFrames('down', 4),
    right: getFrames('right', 6),
  };
};

// assets with the same size
const sized = (wi: number, hi: number, w: number, h: number, points: Point[]): Asset[] =>
  points.map((point) => ({point, wi, hi, w, h}));



// 16×16
export const sprites16: Record<string,() => Asset[]> = {
  brick: () => sized(16, 16, 16, 16, [[256, 0], [264, 0], [288, 8], [304, 0], [320, 0]]),      // full, right, bottom, left, top
  steel: () => sized(16, 16, 16, 16, [[256, 16], [272, 16], [288, 16], [304, 16], [320, 16]]), // same order
  water: () => sized(16, 16, 16, 16, [[256, 32], [256, 48], [272, 48]]),
  forest: () => sized(16, 16, 16, 16, [[272, 32]]),
  ice: () => sized(16, 16, 16, 16, [[288, 32]]),
  base: () => sized(16, 16, 16, 16, [[304, 32], [320, 32]]),                                   // alive, destroyed
  bullet: () => [
    {point: [358, 1], wi: 3, hi: 4, w: 3.6, h: 4.8},   // top
    {point: [363, 22], wi: 4, hi: 3, w: 4.8, h: 3.6},  // right
    {point: [358, 43], wi: 3, hi: 4, w: 3.6, h: 4.8},  // down
    {point: [353, 54], wi: 4, hi: 3, w: 4.8, h: 3.6},  // left
  ],
  spawn: () => sized(16, 16, 16, 16, [[256, 96], [272, 96], [288, 96], [304, 96]]),
  drop: () => sized(16, 16, 16, 16, [[352, 96]]),
                                        // helmet,      clock,      shovel,     star,     grenade,      tank,       gun
  powerUps: () => sized(16, 16, 16, 16, [[256, 112], [272, 112], [288, 112], [304, 112], [320, 112], [336, 112], [352, 112]]),
  smallExplosion: () => sized(16, 16, 16, 16, [[256, 128], [272, 128], [288, 128]]),
  shield: () => sized(16, 16, 16, 16, [[256, 144], [272, 144]]),
  scores: () => sized(16, 16, 16, 16, [[288, 160], [304, 160], [320, 160], [336, 160], [352, 160]]), // 100-500
};

// 32×32
export const bigExplosion = (): Asset[] => sized(32, 32, 32, 32, [[304, 128], [336, 128]]);

// 8×8
export const sprites8: Record<string,() => Asset[]> = {
  bullet: () => sized(8, 8, 8, 8, [[320, 100], [328, 100], [336, 100], [344, 100]]),       // top, left, down, right
  enemyIcon: () => sized(8, 8, 8, 8, [[320, 192]]),
  digits: () => sized(8, 8, 8, 8, [
    [328, 184], [336, 184], [344, 184], [352, 184], [360, 184],   // 0-4
    [328, 192], [336, 192], [344, 192], [352, 192], [360, 192],   // 5-9
  ]),
};

// [x, y, wi, hi, w, h]
export const labels: Record<string, () =>[number, number, number, number, number, number]> = {
  pause:() => [288, 176, 40, 8, 40, 8],
  stage:() => [328, 176, 40, 8, 40, 8],
  gameOver:() => [288, 184, 32, 16, 32, 16],
  sidebar:() => [368, 0, 32, 240, 32, 240],
};