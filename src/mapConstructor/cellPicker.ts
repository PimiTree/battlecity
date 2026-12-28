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
  brickSteelRegistry,
  grassRegistry,
  iceRegistry,
  waterRegistry
} from "../sceneObjects/objectRegistry.ts";
import {BasicTerrainSceneObjectClass} from "../sceneObjects/terrain/basicTerrainClass.ts";
import * as Terrain from "../sceneObjects/terrain/Terrain.ts";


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
    | null;
}

type MapCellDescription =
    | 'GrassSceneObjectClass'
    | 'SteelSceneObjectClass'
    | 'IceSceneObjectClass'
    | 'WaterSceneObjectClass'
    | 'BrickSceneObjectClass'
    | null;

export const pickerState:PickerState = {value: null, object: null}

export const cellPicker = () => {
  const map: MapCellDescription[][] = Array.from({ length: 26 }, () => Array.from({ length: 26 }, () => null));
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
      const terrainOnMap = [
        ...waterRegistry,
        ...brickSteelRegistry,
        ...grassRegistry,
        ...iceRegistry
      ]
        .filter((objectState) => objectState instanceof BasicTerrainSceneObjectClass)
        .find((objectState) => resolveAABBCollision({x, y, w: 1, h: 1}, objectState.rect).colliding);

      if (pickerState.object == null) return;
      
      if (terrainOnMap !== undefined) {
        terrainOnMap.objectDestroy();
        map[yCell][xCell] = null;
      }

      if (pickerState.object.constructor.name !== 'RectObjectClass') {
        const className = pickerState.object.constructor.name as NonNullable<MapCellDescription>;
        new Terrain[className]({
          xi: sceneState.tPixelSize * (xCell),
          yi: sceneState.tPixelSize * (yCell),
          type: 'topLeft'
        }).emit();
        map[yCell][xCell] = className;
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