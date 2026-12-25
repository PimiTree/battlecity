import {SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {iceRegistry} from "../objectRegistry.ts";



type IceSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class IceSceneObjectClass extends SceneObjectClass {
  constructor(props: IceSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: sprites16.ice()
    }

    super(localProps);
    
    this.registry = iceRegistry;
  }
}