import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {iceRegistry} from "../objectRegistry.ts";
import type {MoveDirection} from "../../types/types.ts";
import {BasicTerrainSceneObjectClass} from "./basicTerrainClass.ts";



type IceSceneObjectClassProps = {
  xi: number;
  yi: number;
  type: MoveDirection | 'full' | 'downRight' | 'downLeft' | 'topRight' | 'topLeft'
}

export class IceSceneObjectClass extends BasicTerrainSceneObjectClass {
  constructor(props: IceSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: sprites16.ice(),
      damageShift: 0
    }

    super(localProps);
    
    this.registry = iceRegistry;
  }
}