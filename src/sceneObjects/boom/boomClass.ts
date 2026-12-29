import type {Asset} from "../../types/types.ts";
import {SceneObjectClass} from "../core.ts";
import {bigExplosion, sprites16} from "../../loader/assetMapping.ts";
import {sprites} from "../../loader/assets.ts";
import {boomLayer} from "../../layers/layers.ts";



type BoomSceneObjectClassProps = {
  xi: number,
  yi: number,
  type?: 'small' | 'big' | 'full'
  framesSet?: Asset[];
}


export class BoomSceneObjectClass extends SceneObjectClass {
  type: BoomSceneObjectClassProps['type'];
  
  constructor(props: BoomSceneObjectClassProps) {
    const localProps = {
      ...props,
      ts:performance.now(),
      frame: 0,
      img: sprites.sprite.img,
      maxFrame: 2,
      lasts: 60,
      framesSet: sprites16.smallExplosion(),
      layer: boomLayer,
      destroyAtLastFrame: true
    }
    
    super(localProps);
    
    this.type = props.type ?? 'small';
    
    if (this.type === 'big') {
      this.framesSet = bigExplosion();
      this.maxFrame = this.framesSet.length - 1;
      this.w = this.framesSet[0].w;
      this.h = this.framesSet[0].h;
      this.xi -= 8;
      this.yi -= 8;
    }
  }
  
  destroy(sceneObject?: SceneObjectClass) {
    super.destroy(sceneObject);
    
    if (this.type === 'full') {
      new BoomSceneObjectClass({
        xi: this.xi + this.dx,
        yi: this.yi + this.dy,
        type: 'big'
      }).emit();
    }
  }
}