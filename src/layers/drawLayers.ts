import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";
import {user1, user2} from "../sceneObjects/tanks/user.ts";
import {grid} from "../scene/grid.ts";
import {enemyTank1} from "../sceneObjects/tanks/enemy.ts";


export const outCanvas = [
  FPS,
];
export const bg = [
  bgRender,
];
export const top = [
  user1,
  user2,
  enemyTank1,
];

export const serviceLayer = [
  grid
]

export const drawLayers = [
  outCanvas,
  bg,
  top,
  serviceLayer
]