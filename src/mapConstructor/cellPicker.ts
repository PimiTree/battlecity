import {globalEvents} from "../contols/globalInputWatchers.ts";
import {sceneState} from "../scene/sceneState.ts";
import {GrassSceneObjectClass} from "../sceneObjects/terrain/grassClass.ts";
import {SceneObjectClass} from "../sceneObjects/core.ts";
import {BrickSceneObjectClass} from "../sceneObjects/terrain/brickClass.ts";
import {SteelSceneObjectClass} from "../sceneObjects/terrain/steelClass.ts";
import {IceSceneObjectClass} from "../sceneObjects/terrain/iceClass.ts";
import {WaterSceneObjectClass} from "../sceneObjects/terrain/waterClass.ts";
import {brickSteelRegistry, iceRegistry, waterRegistry} from "../sceneObjects/objectRegistry.ts";
import {resolveAABBCollision} from "../collision/collision.ts";


export const currentCell:{value: null | {x:number, y: number}} = {value: null}

export const cellPicker = () => {
  const materailPickerArray = [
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
  ]

  globalEvents.pointerdownRef.effect(({value}) => {
    const x = value.x;
    const y = value.y;
    const xCell = Math.floor((x - sceneState.xMin) / sceneState.rescale(sceneState.tPixelSize)) + 1;
    const yCell = Math.floor((y - sceneState.yMin) / sceneState.rescale(sceneState.tPixelSize)) + 1;


    currentCell.value = xCell > 0 && xCell<= sceneState.tCount && yCell > 0 && yCell<= sceneState.tCount
      ? ({x:xCell, y:yCell}) : null


    const isIntersectionIndex = materailPickerArray.reduce((index, material, i) => {
      if (index !== -1 ) return index;
      const rs = resolveAABBCollision({x, y, w: 1, h: 1}, material.rect)


      return -1
    }, -1)

  })
}