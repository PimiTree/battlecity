import {SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {highTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";



type GrassSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class GrassSceneObjectClass extends SceneObjectClass {
  constructor(props: GrassSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: highTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: sprites16.forest()
    }

    super(localProps);
  }
}