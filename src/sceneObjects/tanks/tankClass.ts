import {MovableSceneObjectClass} from "../core.ts";

import type {LVL, TankClassProps} from "../../types/types.ts";
import {BulletSceneObjectClass} from "../bullet/bulletClass.ts";
import {BoomSceneObjectClass} from "../boom/boomClass.ts";


export class TankSceneObjectClass extends MovableSceneObjectClass {
  bulletCount = 0;
  lvl: LVL = 1;
  bullet = new BulletSceneObjectClass({source: this});

  constructor(props: TankClassProps) {
    super(props);

    this.lvl = props.lvl ?? 1;
  }

  renderFn(ctx: CanvasRenderingContext2D, ts: number) {
    super.renderFn(ctx, ts);
  }
  fire() {
    if (this.bulletCount > 0) return;

    this.bullet.emit();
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



