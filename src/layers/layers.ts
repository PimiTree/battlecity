import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";

import {grid} from "../scene/grid.ts";

import type {RenderFn} from "../engine/types/types.ts";

import {UserTankSceneObjectClass} from "../sceneObjects/tanks/userClass.ts";
import {EnemyTankSceneObjectClass} from "../sceneObjects/tanks/enemyClass.ts";
import {WaterSceneObjectClass} from "../sceneObjects/terrain/waterClass.ts";
import {sceneState} from "../scene/sceneState.ts";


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


// new MovableSceneObjectClass({
//   img: sprites.sprite.img,
//   framesSet: sprites16.smallExplosion,
//   layer: boomLayer,
//   name: 'boom',
//   xi: sceneState.xMax / 2 / sceneState.scale,
//   yi: sceneState.yMax / 2 / sceneState.scale,
//   wi: 16,
//   hi: 16,
//   boxHighlight: true,
//   speed: 0.2,
//   isMoving: true
// }).emit();



// new TankSceneObjectClass({
//   img: sprites.sprite.img,
//   framesSet: getTank('yellow', 0).top,
//   layer: tanksLayer,
//   name: 'test-tank',
//   xi: sceneState.xMax / 2 / sceneState.scale,
//   yi: sceneState.yMax / 2 / sceneState.scale,
//   wi: 16,
//   hi: 16,
//   boxHighlight: true,
//   speed: 0.2,
//   moveDirection: 'top'
//   // isMoving: true
// }).emit().fire();


new UserTankSceneObjectClass({
  userIndex: 1,
  lvl: 1,
  boxHighlight: true,
}).emit();

new UserTankSceneObjectClass({
  userIndex: 2,
  lvl: 3,
  boxHighlight: true,
}).emit();

new EnemyTankSceneObjectClass({
  index: 2,
  spawnPosition: 1,
  lvl: 4,
  boxHighlight: true,
  bonusTank: true
}).emit()

new EnemyTankSceneObjectClass({
  index: 3,
  spawnPosition: 2,
  lvl: 4,
  boxHighlight: true,
  bonusTank: true
}).emit()

new EnemyTankSceneObjectClass({
  index: 4,
  spawnPosition: 3,
  lvl: 4,
  boxHighlight: true,
  bonusTank: true
}).emit()


new WaterSceneObjectClass({
  xi: sceneState.tPixelSize * 3,
  yi: sceneState.tPixelSize * 3,
}).emit();