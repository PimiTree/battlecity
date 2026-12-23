import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";

import {grid} from "../scene/grid.ts";

import type {RenderFn} from "../engine/types/types.ts";


export const outCanvasLayer: RenderFn[] = [
  FPS,
];
export const bgLayer: RenderFn[] = [
  bgRender,
];
export const tanksLayer: RenderFn[] = [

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