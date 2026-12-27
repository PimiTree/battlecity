import {sprites} from "../../loader/assets.ts";
import {highTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {BasicTerrainSceneObjectClass} from "./basicTerrainClass.ts";
import type {MoveDirection} from "../../types/types.ts";
import {grassRegistry} from "../objectRegistry.ts";



type GrassSceneObjectClassProps = {
  xi: number;
  yi: number;
  type: MoveDirection | 'full' | 'downRight' | 'downLeft' | 'topRight' | 'topLeft';
}

export class GrassSceneObjectClass extends BasicTerrainSceneObjectClass {
  constructor(props: GrassSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: highTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: sprites16.forest(),
      damageShift: 0
    }

    super(localProps);

    this.registry = grassRegistry;
  }
}