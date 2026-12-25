import {MovableSceneObjectClass} from "../core.ts";

import type {LVL, TankClassProps} from "../../types/types.ts";
import {BulletSceneObjectClass} from "../bullet/bulletClass.ts";
import {BoomSceneObjectClass} from "../boom/boomClass.ts";
import {sceneState} from "../../scene/sceneState.ts";



export class TankSceneObjectClass extends MovableSceneObjectClass {
  bulletCount = 0;
  bulletMaxCount = 1;
  lastBulletEmitTs = 0;
  lvl: LVL;
  bulletsSpeed: number;


  constructor(props: TankClassProps) {
    super(props);

    this.lvl = props.lvl ?? 1;
    this.bulletsSpeed = props.bulletSpeed ?? 1;
  }

  renderFn(ctx: CanvasRenderingContext2D, ts: number) {
    super.renderFn(ctx, ts);
  }
  fire() {
    if (this.bulletCount > 0) return;
    if (sceneState.ts - this.lastBulletEmitTs <= 200) return;


    this.lastBulletEmitTs = sceneState.ts;


    new BulletSceneObjectClass({source: this, speed: this.bulletsSpeed}).emit();
    if (this.bulletMaxCount === 2) {
      setTimeout(() => {
        new BulletSceneObjectClass({source: this, speed: this.bulletsSpeed}).emit()
      }, 130)
    }
  }
  
  destroy() {
    super.destroy();

    new BoomSceneObjectClass({
      name: this.name,
      xi: this.xi + this.dx,
      yi: this.yi + this.dy,
      type: 'full'
    }).emit();
  }

  collisionFn() {
    super.collisionFn();

    if (this.lastCollisionObject instanceof BulletSceneObjectClass) this.destroy();
  }
}



