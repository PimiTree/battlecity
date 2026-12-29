import {MovableSceneObjectClass, SceneObjectClass} from "../core.ts";

import type {LVL, Rect, TankClassProps} from "../../types/types.ts";
import {BulletSceneObjectClass} from "../bullet/bulletClass.ts";
import {BoomSceneObjectClass} from "../boom/boomClass.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {iceRegistry, tankRegistry} from "../objectRegistry.ts";
import {resolveAABBCollision} from "../../collision/collision.ts";



export class TankSceneObjectClass extends MovableSceneObjectClass {
  freezeTimeout?: number;
  noFire = false;
  bulletCount = 0;
  bulletMaxCount = 1;
  lastBulletEmitTs = 0;
  lvl: LVL;
  bulletsSpeed: number;
  prevSpeed: null | number = null;
  steelBlockDestroyAllowed = false;
  isShielded = false;
  
  constructor(props: TankClassProps) {
    super(props);

    this.lvl = props.lvl ?? 1;
    this.bulletsSpeed = props.bulletSpeed ?? 1;
    this.registry = tankRegistry;
    this.isTankCollidable = true;
    this.isWatterCollidable = true;
    this.isBrickCollidable = true;
    this.isBaseCollidable = true;
  }
  
  getDrawRect(): Rect {
    return this.rect;
  }

  renderFn(ctx: CanvasRenderingContext2D, ts: number) {
    super.renderFn(ctx, ts);
  }
  
  lvlUp() {
    if (this.lvl < 4) {
      this.lvl += 1;
    }
  }
  
  fire() {
    if (this.bulletCount > 0 || this.noFire) return;
    if (sceneState.ts - this.lastBulletEmitTs <= 200) return;
    
    this.lastBulletEmitTs = sceneState.ts;
    
    new BulletSceneObjectClass({source: this, speed: this.bulletsSpeed}).emit();
    if (this.bulletMaxCount === 2) {
      setTimeout(() => {
        new BulletSceneObjectClass({source: this, speed: this.bulletsSpeed}).emit()
      }, 200)
    }
  }
  
  destroy(sceneObject?: SceneObjectClass) {
    super.destroy(sceneObject);

    new BoomSceneObjectClass({
      xi: this.xi + this.dx,
      yi: this.yi + this.dy,
      type: 'full'
    }).emit();
  }

  collisionFn() {
    super.collisionFn();

    if (this.lastCollisionObject.values().some((objectState) => objectState.constructor.name === 'BulletSceneObjectClass')) this.destroy();
    
    iceRegistry.forEach((objectState) => {
      const res = resolveAABBCollision(this.rect, objectState.rect);
      if (!res.colliding) return; 
      
      if (this.speed === 0.8) return;

      this.prevSpeed = this.speed;
      this.speed = 0.8;
      setTimeout(() => {
        if (this.prevSpeed === null) return;
        this.speed = this.prevSpeed;
      }, 50)
    })
  }
}



