import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";

import {grid} from "../scene/grid.ts";

import type {RenderFn} from "../engine/types/types.ts";

import {UserTankSceneObjectClass} from "../sceneObjects/tanks/userClass.ts";

import {BaseSceneObjectClass} from "../sceneObjects/base/baseClass.ts";
import {BaseRigSceneObjectClass} from "../sceneObjects/base/baseRigClass.ts";
import {cellPicker} from "../mapConstructor/cellPicker.ts";
import {stage_2} from "../maps/stages.ts";
import {sceneState} from "../scene/sceneState.ts";
import * as Terrain from "../sceneObjects/terrain/Terrain.ts";
import {EnemyTankSceneObjectClass} from "../sceneObjects/tanks/enemyClass.ts";
import {BonusSceneObjectClass} from "../sceneObjects/bonus/bonusClass.ts";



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
  //grid
]

export const lowerTerrain: RenderFn[] = [];
export const highTerrain: RenderFn[] = [];
export const bonusLayer: RenderFn[] = [];

export const layers: RenderFn[][] = [
  outCanvasLayer,
  bgLayer,
  lowerTerrain,
  tanksLayer,
  bulletsLayer,
  boomLayer,
  highTerrain,
  bonusLayer,
  serviceLayer
]


new UserTankSceneObjectClass({
  userIndex: 1,
  lvl: 1,
  //boxHighlight: true,
}).emit();

new UserTankSceneObjectClass({
  userIndex: 2,
  lvl: 4,
  //boxHighlight: true,
}).emit();


cellPicker();


new BaseSceneObjectClass().emit();


const base = new BaseRigSceneObjectClass({material: 'steel'}).emit();


sceneState.base = base;
//base.flickering('brick');

// new EnemyTankSceneObjectClass({
//   index: 1,
//   spawnPosition: 1,
//   lvl: 1
// }).emit();
// new EnemyTankSceneObjectClass({
//   index: 1,
//   spawnPosition: 2,
//   lvl: 1
// }).emit();
// new EnemyTankSceneObjectClass({
//   index: 1,
//   spawnPosition: 3,
//   lvl: 1
// }).emit();


// stage_2().forEach((row, r) => {
//   row.forEach((cell, c) => {
//     if (cell === null) return;
//     new Terrain[cell]({
//       xi: sceneState.tPixelSize * c,
//       yi: sceneState.tPixelSize * r,
//       type: 'topLeft'
//     }).emit();
//   });
// });

new BonusSceneObjectClass({
  type: 'helmet',
  xi: sceneState.tPixelSize * 10,
  yi: sceneState.tPixelSize * 10,
}).emit()


