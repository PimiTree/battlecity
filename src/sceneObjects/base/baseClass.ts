import {MovableSceneObjectClass, SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {baseRegistry} from "../objectRegistry.ts";
import {BoomSceneObjectClass} from "../boom/boomClass.ts";




type BseSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class BseSceneObjectClass extends SceneObjectClass {
  destroyed = false;
  constructor(props: BseSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: [sprites16.base()[0]],
      wi: 16,
      hi: 16
    }

    super(localProps);
    
    this.registry = baseRegistry;
    
    this.boxHighlight = true;

  }

  destroy(_?: MovableSceneObjectClass) {
    if (this.destroyed) return;
    // super.destroy();
    this.framesSet = [sprites16.base()[1]];

    new BoomSceneObjectClass({
      xi: this.xi,
      yi: this.yi,
      type: 'full'
    }).emit();

    this.destroyed = true;
    this.registry?.delete(this);
  }
}