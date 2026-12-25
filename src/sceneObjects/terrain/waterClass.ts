import {SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {waterRegistry} from "../objectRegistry.ts";


type WaterSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class WaterSceneObjectClass extends SceneObjectClass {

  constructor(props: WaterSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: sprites16.water()
    }

    super(localProps);

    this.lasts = 500;
    this.registry = waterRegistry;
  }
}