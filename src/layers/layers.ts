import {bgRender} from "../sceneObjects/bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";

import {grid} from "../scene/grid.ts";

import type {RenderFn} from "../engine/types/types.ts";

import {UserTankSceneObjectClass} from "../sceneObjects/tanks/userClass.ts";
import {EnemyTankSceneObjectClass} from "../sceneObjects/tanks/enemyClass.ts";
import {WaterSceneObjectClass} from "../sceneObjects/terrain/waterClass.ts";
import {sceneState} from "../scene/sceneState.ts";
import {BrickSceneObjectClass} from "../sceneObjects/terrain/brickClass.ts";
import {SteelSceneObjectClass} from "../sceneObjects/terrain/steelClass.ts";
import {GrassSceneObjectClass} from "../sceneObjects/terrain/grassClass.ts";
import {IceSceneObjectClass} from "../sceneObjects/terrain/iceClass.ts";
import {BseSceneObjectClass} from "../sceneObjects/base/baseClass.ts";
import {BaseRigSceneObjectClass} from "../sceneObjects/base/baseRigClass.ts";
import {map_1} from "../sceneObjects/maps/1.ts";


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
  lvl: 4,
  boxHighlight: true,
}).emit();

// new EnemyTankSceneObjectClass({
//   index: 2,
//   spawnPosition: 1,
//   lvl: 4,
//   boxHighlight: true,
//   bonusTank: false
// }).emit()
//
// new EnemyTankSceneObjectClass({
//   index: 3,
//   spawnPosition: 2,
//   lvl: 4,
//   boxHighlight: true,
//   bonusTank: false
// }).emit()
//
// new EnemyTankSceneObjectClass({
//   index: 4,
//   spawnPosition: 3,
//   lvl: 4,
//   boxHighlight: true,
//   bonusTank: true
// }).emit()


new WaterSceneObjectClass({
  xi: sceneState.tPixelSize * 3,
  yi: sceneState.tPixelSize * 3,
}).emit();


// new BrickSceneObjectClass({
//   xi: sceneState.tPixelSize * 4,
//   yi: sceneState.tPixelSize * 4,
//   type: "topRight"
// }).emit()
new BrickSceneObjectClass({
  xi: sceneState.tPixelSize * 4,
  yi: sceneState.tPixelSize * 4,
  type: "topLeft"
}).emit()
new BrickSceneObjectClass({
  xi: sceneState.tPixelSize * 4,
  yi: sceneState.tPixelSize * 4,
  type: "downLeft"
}).emit()
// new BrickSceneObjectClass({
//   xi: sceneState.tPixelSize * 4,
//   yi: sceneState.tPixelSize * 4,
//   type: "downRight"
// }).emit()


new SteelSceneObjectClass({
  xi: sceneState.tPixelSize * 6,
  yi: sceneState.tPixelSize * 6,
  type: "full"
}).emit()

new SteelSceneObjectClass({
  xi: sceneState.tPixelSize * 7,
  yi: sceneState.tPixelSize * 7,
  type: 'left'
}).emit()


new GrassSceneObjectClass({
  xi: sceneState.tPixelSize * 8,
  yi: sceneState.tPixelSize * 8,
}).emit()

new IceSceneObjectClass({
  xi: sceneState.tPixelSize * 9,
  yi: sceneState.tPixelSize * 9,
}).emit()


new BseSceneObjectClass({
  xi: sceneState.tPixelSize * 6,
  yi: sceneState.tPixelSize * 12,
}).emit();


new BaseRigSceneObjectClass({material: 'steel'}).emit();
//base.flickering('brick');

/*
map_1().forEach((row, r) => {
  row.forEach((cell, c) => {
    if (cell === null) return;

    new cell.class({
      xi: sceneState.tPixelSize * c,
      yi: sceneState.tPixelSize * r,
      type: cell.type
    }).emit();
  })
})
*/


