import {BrickSceneObjectClass} from "../sceneObjects/terrain/brickClass.ts";
import {GrassSceneObjectClass} from "../sceneObjects/terrain/grassClass.ts";
import {SteelSceneObjectClass} from "../sceneObjects/terrain/steelClass.ts";
import {IceSceneObjectClass} from "../sceneObjects/terrain/iceClass.ts";
import {WaterSceneObjectClass} from "../sceneObjects/terrain/waterClass.ts";
import {RectObjectClass} from "../sceneObjects/rectClass.ts";
import {SceneObjectClass} from "../sceneObjects/core.ts";

import {globalEvents} from "../contols/globalInputWatchers.ts";
import {sceneState} from "../scene/sceneState.ts";
import {resolveAABBCollision} from "../collision/collision.ts";
import {bgLayer} from "../layers/layers.ts";
import {
  baseRegistry,
  brickSteelRegistry,
  bulletRegistry, grassRegistry, iceRegistry,
  tankRegistry,
  waterRegistry
} from "../sceneObjects/objectRegistry.ts";


type PickerState = {
  value: null | {x:number, y: number},
  object: 
    | GrassSceneObjectClass 
    | SteelSceneObjectClass
    | IceSceneObjectClass
    | WaterSceneObjectClass
    | BrickSceneObjectClass 
    | RectObjectClass
    | SceneObjectClass 
    | null
}

type MapCellDescription = {
  class: | 'GrassSceneObjectClass'
    | 'SteelSceneObjectClass'
    | 'IceSceneObjectClass'
    | 'WaterSceneObjectClass'
    | 'BrickSceneObjectClass'
    | 'RectObjectClass'
    | 'SceneObjectClass',
}

export const pickerState:PickerState = {value: null, object: null}

export const cellPicker = () => {
  const map: (MapCellDescription | null)[] = Array.from({ length: 26 }, () => Array.from({ length: 26 }, () => null));
  const materialPickerArray = [
    new GrassSceneObjectClass({
      xi: sceneState.tPixelSize * 27,
      yi: sceneState.tPixelSize * 10,
      type: 'topLeft'
    }).emit(),
    
    new BrickSceneObjectClass({
      xi: sceneState.tPixelSize * 27,
      yi: sceneState.tPixelSize * 12,
      type: 'topLeft'
    }).emit(),

    new SteelSceneObjectClass({
      xi: sceneState.tPixelSize * 27,
      yi: sceneState.tPixelSize * 14,
      type: 'topLeft'
    }).emit(),

    new IceSceneObjectClass({
      xi: sceneState.tPixelSize * 27,
      yi: sceneState.tPixelSize * 16,
      type: 'topLeft'
    }).emit(),

    new WaterSceneObjectClass({
      xi: sceneState.tPixelSize * 27,
      yi: sceneState.tPixelSize * 18,
      type: 'topLeft'
    }).emit(),
    
    new RectObjectClass({
      color: 'black',
      xi: sceneState.tPixelSize * 27,
      yi: sceneState.tPixelSize * 20,
      wi: 8,
      hi: 8,
      layer: bgLayer
    }).emit()
  ]

  globalEvents.pointerdownRef.effect(({value}) => {
    const x = value.x;
    const y = value.y;
    const xCell = Math.floor((x - sceneState.xMin) / sceneState.rescale(sceneState.tPixelSize));
    const yCell = Math.floor((y - sceneState.yMin) / sceneState.rescale(sceneState.tPixelSize));


    pickerState.value = xCell >= 0 && xCell<= sceneState.tCount - 1 && yCell >= 0 && yCell<= sceneState.tCount - 1
      ? ({x:xCell, y:yCell}) : null
    
    if (pickerState.value !== null) {
      // Track does the terrain element is on the map
      let sceneObjectOnMap: PickerState["object"] = null;
      waterRegistry.forEach((objectState) => {
        const isCollidedLocal = resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding;
        if (isCollidedLocal && sceneObjectOnMap === null) sceneObjectOnMap = objectState;
      })
      brickSteelRegistry.forEach((objectState) => {
        const isCollidedLocal = resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding;
        if (isCollidedLocal && sceneObjectOnMap === null) sceneObjectOnMap = objectState;
      })
      baseRegistry.forEach((objectState) => {
        const isCollidedLocal = resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding;
        if (isCollidedLocal && sceneObjectOnMap === null) sceneObjectOnMap = objectState;
      })
      tankRegistry.forEach((objectState) => {
        const isCollidedLocal = resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding;
        if (isCollidedLocal && sceneObjectOnMap === null) sceneObjectOnMap = objectState;
      })
      bulletRegistry.forEach((objectState) => {
        const isCollidedLocal = resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding;
        if (isCollidedLocal && sceneObjectOnMap === null) sceneObjectOnMap = objectState;
      })
      grassRegistry.forEach((objectState) => {
        const isCollidedLocal = resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding;
        if (isCollidedLocal && sceneObjectOnMap === null) sceneObjectOnMap = objectState;
      })
      iceRegistry.forEach((objectState) => {
        const isCollidedLocal = resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding;
        if (isCollidedLocal && sceneObjectOnMap === null) sceneObjectOnMap = objectState;
      })
      

      if (pickerState.object == null) return;
      
      if (pickerState.object.constructor.name !== 'RectObjectClass') {
        new pickerState.object.constructor({
          xi: sceneState.tPixelSize * (xCell),
          yi: sceneState.tPixelSize * (yCell),
          type: 'topLeft'
        }).emit();
        map[yCell][xCell] = {
          class: pickerState.object.constructor.name
        } 
      } 
      
      if (sceneObjectOnMap !== null) {
        sceneObjectOnMap.objectDestroy();
        map[yCell][xCell] = null;
      }
      console.log(map);
      return;
    }

    
    materialPickerArray.forEach((material) => {material.boxHighlight = false})
    const material = materialPickerArray
      .find((material) => resolveAABBCollision({x, y, w: 1, h: 1}, material.rect).colliding);
    
    if (material !== undefined) {
      material.boxHighlight = true;
      pickerState.object = material;
    } else {
      pickerState.object = null;
    }
  })
}