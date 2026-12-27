import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {waterRegistry} from "../objectRegistry.ts";
import {BasicTerrainSceneObjectClass} from "./basicTerrainClass.ts";
import type {MoveDirection} from "../../types/types.ts";


type WaterSceneObjectClassProps = {
  xi: number;
  yi: number;
  type: MoveDirection | 'full' | 'downRight' | 'downLeft' | 'topRight' | 'topLeft'
}

export class WaterSceneObjectClass extends BasicTerrainSceneObjectClass {

  constructor(props: WaterSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: sprites16.water(),
      damageShift: 0
    }

    super(localProps);

    this.lasts = 500;
    this.registry = waterRegistry;
  }
}