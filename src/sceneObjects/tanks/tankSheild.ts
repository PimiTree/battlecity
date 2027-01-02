import {SceneObjectClass} from "../core.ts";
import type {TankSceneObjectClass} from "./tankClass.ts";
import {boomLayer} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {sprites} from "../../loader/assets.ts";


type TankShieldSceneObjectProps = {
  source: TankSceneObjectClass;
}

export class TankShieldSceneObjectClass extends SceneObjectClass {
  selfTs: number;
  duration = 7000;
  source: TankSceneObjectClass;
  
  constructor(props: TankShieldSceneObjectProps) {
    const localProps = {
      xi: 0,
      yi: 0,
      img: sprites.sprite.img, 
      layer: boomLayer,
      framesSet: sprites16.shield(),
      ts: sceneState.ts,
      maxFrame: 1,
      lasts: 70,
    }
    
    super(localProps);
    
    this.source = props.source;
    this.selfTs = sceneState.ts;
    this.w = this.source.w;
    this.h = this.source.h;
  }
  
  emit() {
    super.emit();
    this.source.isShielded = true;
    return this;
  }


  renderFn(ctx: CanvasRenderingContext2D, ts: number) {
    this.duration -= ts - this.selfTs;
    if (this.duration <= 0) {
      this.destroy();
      this.source.isShielded = false;
      return;
    }
    this.selfTs = ts;
    
    this.xi = this.source.xi + this.source.dx;
    this.yi = this.source.yi + this.source.dy;
    
    super.renderFn(ctx, ts);
  }
}