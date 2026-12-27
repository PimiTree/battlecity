import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {brickSteelRegistry} from "../objectRegistry.ts";
import type {MoveDirection} from "../../types/types.ts";
import {BasicTerrainSceneObjectClass} from "./basicTerrainClass.ts";
import {sprites16} from "../../loader/assetMapping.ts";



type BrickSceneObjectClassProps = {
  xi: number;
  yi: number;
  type: MoveDirection | 'full' | 'downRight' | 'downLeft' | 'topRight' | 'topLeft';
}

export class BrickSceneObjectClass extends BasicTerrainSceneObjectClass {
  constructor(props: BrickSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: [sprites16.brick()[0]],
      wi: 16,
      hi: 16,
      damageShift: 4
    }

    super(localProps);
    
    this.registry = brickSteelRegistry;
    

  }
}