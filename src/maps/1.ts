import {BrickSceneObjectClass} from "../sceneObjects/terrain/brickClass.ts";
import {SteelSceneObjectClass} from "../sceneObjects/terrain/steelClass.ts";
import {GrassSceneObjectClass} from "../sceneObjects/terrain/grassClass.ts";
import {IceSceneObjectClass} from "../sceneObjects/terrain/iceClass.ts";
import {WaterSceneObjectClass} from "../sceneObjects/terrain/waterClass.ts";


export const map_1 = () => {
  const map = Array.from({ length: 13 }, () => Array.from({ length: 13 }, () => null));

  map.forEach((row) => {
    row[1] = {
      class: BrickSceneObjectClass,
      type: 'full'
    }
  })

  return map;
}