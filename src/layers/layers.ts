import type {RenderFn} from "../engine/types/types.ts";

import {bgRender} from "../sceneObjects/bg.ts";
import {FPS} from "../engine/loop/fpsIndicator.ts";
import {UserTankSceneObjectClass} from "../sceneObjects/tanks/userClass.ts";
import {BonusSceneObjectClass} from "../sceneObjects/bonus/bonusClass.ts";
import {sceneState} from "../scene/sceneState.ts";
import {HelmetBonusSceneObjectClass} from "../sceneObjects/bonus/helmetClass.ts";
import {TankShieldSceneObjectClass} from "../sceneObjects/tanks/tankSheild.ts";
import {BaseRigSceneObjectClass} from "../sceneObjects/base/baseRigClass.ts";
import {ShovelBonusSceneObjectClass} from "../sceneObjects/bonus/shovelClass.ts";
import {grid} from "../scene/grid.ts";
import {BaseSceneObjectClass} from "../sceneObjects/base/baseClass.ts";
import {StarBonusSceneObjectClass} from "../sceneObjects/bonus/starClass.ts";
import {ClockBonusSceneObjectClass} from "../sceneObjects/bonus/clockClass.ts";
import {EnemyTankSceneObjectClass} from "../sceneObjects/tanks/enemyClass.ts";
import {GrenadeBonusSceneObjectClass} from "../sceneObjects/bonus/grenadeClass.ts";
import {TankBonusSceneObjectClass} from "../sceneObjects/bonus/tankClass.ts";
import {GunBonusSceneObjectClass} from "../sceneObjects/bonus/gunClass.ts";
import {stage_2} from "../maps/stages.ts";
import * as Terrain from "../sceneObjects/terrain/Terrain.ts";
import {SpawnSceneObjectClass} from "../sceneObjects/spawn/spawnClass.ts";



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



new SpawnSceneObjectClass({index: 2, lvl: 2, type:'user'}).emit();
new SpawnSceneObjectClass({index: 1, lvl: 4, type:'user'}).emit();
new SpawnSceneObjectClass({spawnPosition: 1, index: 1, lvl: 3, type:'enemy'}).emit();
new SpawnSceneObjectClass({spawnPosition: 2, index: 2, lvl: 3, type:'enemy'}).emit();
new SpawnSceneObjectClass({spawnPosition: 3, index: 3, lvl: 3, type:'enemy'}).emit();
// new UserTankSceneObjectClass({
//   userIndex: 1,
//   lvl: 2,
//   //boxHighlight: true,
// }).emit();
//
// new UserTankSceneObjectClass({
//   userIndex: 2,
//   lvl: 4,
//   //boxHighlight: true,
// }).emit();

//
// cellPicker();


new BaseSceneObjectClass().emit();

//
const base = new BaseRigSceneObjectClass({material: 'steel'}).emit();
sceneState.base = base;
// //base.flickering('brick');
//
// new EnemyTankSceneObjectClass({
//   index: 1,
//   spawnPosition: 1,
//   lvl: 4,
//   bonusTank: true
// }).emit();
// new EnemyTankSceneObjectClass({
//   index: 1,
//   spawnPosition: 2,
//   lvl: 4,
//   bonusTank: true
// }).emit();
// new EnemyTankSceneObjectClass({
//   index: 1,
//   spawnPosition: 3,
//   lvl: 4,
//   bonusTank: true
// }).emit();


stage_2().forEach((row, r) => {
  row.forEach((cell, c) => {
    if (cell === null) return;
    new Terrain[cell]({
      xi: sceneState.tPixelSize * c,
      yi: sceneState.tPixelSize * r,
      type: 'topLeft'
    }).emit();
  });
});







