import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";

import {grid} from "../scene/grid.ts";

import type {RenderFn} from "../engine/types/types.ts";

import {UserTankSceneObjectClass} from "../sceneObjects/tanks/userClass.ts";

import {sceneState} from "../scene/sceneState.ts";
import {BaseSceneObjectClass} from "../sceneObjects/base/baseClass.ts";
import {BaseRigSceneObjectClass} from "../sceneObjects/base/baseRigClass.ts";
import {map_1} from "../maps/maps.ts";
import {cellPicker} from "../mapConstructor/cellPicker.ts";

import * as Terrain from '../sceneObjects/terrain/Terrain.ts';


export const outCanvasLayer: RenderFn[] = [
  FPS,
];
export const bgLayer: RenderFn[] = [
  bgRender,
];
export const tanksLayer: RenderFn[] = [];

export const bulletsLayer: RenderFn[] = [];
export const boomLayer: RenderFn[] = [];

export const serviceLayer: RenderFn[] = [
  grid
]

export const lowerTerrain: RenderFn[] = [];
export const highTerrain: RenderFn[] = [];

export const layers: RenderFn[][] = [
  outCanvasLayer,
  bgLayer,
  lowerTerrain,
  tanksLayer,
  bulletsLayer,
  boomLayer,
  highTerrain,
  serviceLayer
]


new UserTankSceneObjectClass({
  userIndex: 1,
  lvl: 1,
  boxHighlight: true,
}).emit();

new UserTankSceneObjectClass({
  userIndex: 2,
  lvl: 4,
  boxHighlight: true,
}).emit();


cellPicker();


new BaseSceneObjectClass().emit();


new BaseRigSceneObjectClass({material: 'steel'}).emit();
//base.flickering('brick');

// map_1().forEach((row, r) => {
//   row.forEach((cell, c) => {
//     if (cell === null) return;
//     console.log(cell.class, Terrain);
//     new Terrain[cell.class]({
//       xi: sceneState.tPixelSize * c,
//       yi: sceneState.tPixelSize * r,
//       type: 'topLeft'
//     }).emit();
//   })
// })


