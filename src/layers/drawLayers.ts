import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";
import {
  user1, 
  //user2
} from "../sceneObjects/tanks/user.ts";
import {grid} from "../scene/grid.ts";
import {enemyTank1} from "../sceneObjects/tanks/enemy.ts";
import type {RenderFn} from "../engine/types/types.ts";


export const outCanvasLayer: RenderFn[] = [
  FPS,
];
export const bgLayer: RenderFn[] = [
  bgRender,
];
export const tanksLayer: RenderFn[] = [
  user1,
  //user2,
  enemyTank1,
];

export const bulletsLayer: RenderFn[] = [];
export const boomLayer: RenderFn[] = [];

export const serviceLayer: RenderFn[] = [
  grid
]

export const drawLayers: RenderFn[][] = [
  outCanvasLayer,
  bgLayer,
  tanksLayer,
  bulletsLayer,
  boomLayer,
  serviceLayer
]