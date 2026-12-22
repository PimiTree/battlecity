type Point = [x: number, y: number];
type Color = keyof typeof COLORS;

const COLORS = {
  yellow: [0, 0],
  silver: [8, 0],
  green: [0, 8],
  red: [8, 8],
} as const;


const TILE = 16;

const tankMatrix: Point[][] = Array.from({ length: 16 }, (_, row) =>
  Array.from({ length: 16 }, (_, col): Point => [col * TILE, row * TILE])
);

export const getTank = (color: Color, level: number) => {
  const [col, row] = COLORS[color];
  const cells = tankMatrix[row + level].slice(col, col + 8);
  return {
    top: cells.slice(0, 2),
    left: cells.slice(2, 4),
    down: cells.slice(4, 6),
    right: cells.slice(6, 8),
  };
};



// 16×16
export const sprites16: Record<string, Point[]> = {
  brick: [[256, 0], [272, 0], [288, 0], [304, 0], [320, 0]],      // full, right, bottom, left, top
  steel: [[256, 16], [272, 16], [288, 16], [304, 16], [320, 16]], // same order
  water: [[256, 32], [256, 48], [272, 48]],
  forest: [[272, 32]],
  ice: [[288, 32]],
  base: [[304, 32], [320, 32]],                                   // alive, destroyed
  bullet: [[358, 1], [363, 22], [358, 43], [353, 54]],            // top, right, down, left
  spawn: [[256, 96], [272, 96], [288, 96], [304, 96]],
  drop: [[352, 96]],
  // helmet, clock, shovel, star, grenade, tank, gun
  powerUps: [[256, 112], [272, 112], [288, 112], [304, 112], [320, 112], [336, 112], [352, 112]],
  smallExplosion: [[256, 128], [272, 128], [288, 128]],
  shield: [[256, 144], [272, 144]],
  scores: [[288, 160], [304, 160], [320, 160], [336, 160], [352, 160]], // 100-500
};

// 32×32
export const bigExplosion: Point[] = [[304, 128], [336, 128]];

// 8×8
export const sprites8: Record<string, Point[]> = {
  brick: [[256, 64], [264, 64], [272, 64], [280, 64], [288, 64]], // full, right, bottom, left, top
  steel: [[256, 72]],
  forest: [[264, 72]],
  ice: [[272, 72]],
  water: [[256, 80], [264, 80], [272, 80]],
  bullet: [[320, 100], [328, 100], [336, 100], [344, 100]],       // top, left, down, right
  enemyIcon: [[320, 192]],
  digits: [
    [328, 184], [336, 184], [344, 184], [352, 184], [360, 184],   // 0-4
    [328, 192], [336, 192], [344, 192], [352, 192], [360, 192],   // 5-9
  ],
};

// [x, y, width, height]
export const labels: Record<string, [number, number, number, number]> = {
  pause: [288, 176, 40, 8],
  stage: [328, 176, 40, 8],
  gameOver: [288, 184, 32, 16],
  sidebar: [368, 0, 32, 240],
};