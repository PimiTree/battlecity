import {SceneObjectClass} from "../core.ts";
import {bigExplosion, sprites16} from "../../loader/assetMapping.ts";
import {sprites} from "../../loader/assets.ts";
import {boomLayer} from "../../layers/layers.ts";



type BoomSceneObjectClassProps = {
  name: string;
  xi: number,
  yi: number,
  type?: 'small' | 'big' | 'full'
  framesSet?: [number, number][];
}


export class BoomSceneObjectClass extends SceneObjectClass {
  type: BoomSceneObjectClassProps['type'];
  
  constructor(props: BoomSceneObjectClassProps) {
    const localProps = {
      ...props,
      name: `destroy-common-${props.name}`,
      ts:performance.now(),
      frame: 0,
      img: sprites.sprite.img,
      wi: 16,
      hi: 16,
      maxFrame: 2,
      lasts: 60,
      framesSet: sprites16.smallExplosion,
      layer: boomLayer,
      destroyAtLastFrame: true
    }
    
    super(localProps);
    
    this.type = props.type ?? 'small';
    
    if (this.type === 'big') {
      this.framesSet = bigExplosion;
      this.maxFrame = bigExplosion.length - 1;
      this.wi = 32;
      this.hi = 32;
      this.xi -= 8;
      this.yi -= 8;
    }
  }
  
  destroy() {
    super.destroy();
    
    if (this.type === 'full') {
      new BoomSceneObjectClass({
        name: this.name,
        xi: this.xi + this.dx,
        yi: this.yi + this.dy,
        type: 'big'
      }).emit();
    }
  }
}