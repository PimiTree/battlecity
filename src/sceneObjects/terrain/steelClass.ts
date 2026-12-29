import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {brickSteelRegistry} from "../objectRegistry.ts";
import type {MoveDirection} from "../../types/types.ts";
import type {BulletSceneObjectClass} from "../bullet/bulletClass.ts";
import {BasicTerrainSceneObjectClass} from "./basicTerrainClass.ts";



type SteelSceneObjectClassProps = {
  xi: number;
  yi: number;
  type: MoveDirection | 'full' | 'downRight' | 'downLeft' | 'topRight' | 'topLeft';
}

export class SteelSceneObjectClass extends BasicTerrainSceneObjectClass {

  constructor(props: SteelSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: [sprites16.steel()[0]],
      damageShift: 8
    }

    super(localProps);

    this.registry = brickSteelRegistry;
  }



  destroy(caller?: BulletSceneObjectClass) {
    if (
      caller === undefined
      || (
        caller.constructor.name === 'BulletSceneObjectClass'
        && !caller.source.steelBlockDestroyAllowed
      ) 
    ) {
      return;
    }

    if (
      caller.constructor.name !== 'BulletSceneObjectClass'
    ) {
      super.destroy();
    }

    if (this.damage(caller.moveDirection)) return;

    super.destroy();
  }
}