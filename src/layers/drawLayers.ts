import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";
import {
  user1, 
  //user2
} from "../sceneObjects/tanks/user.ts";
import {grid} from "../scene/grid.ts";
import {enemyTank1} from "../sceneObjects/tanks/enemy.ts";
import type {RenderFn} from "../engine/types/types.ts";


export const outCanvas: RenderFn[] = [
  FPS,
];
export const bg: RenderFn[] = [
  bgRender,
];
export const tanks: RenderFn[] = [
  user1,
  //user2,
  //enemyTank1,
];

export const bullets: RenderFn[] = []

export const serviceLayer: RenderFn[] = [
  grid
]

export const drawLayers: RenderFn[][] = [
  outCanvas,
  bg,
  tanks,
  bullets,
  serviceLayer
]