import {MovableSceneObjectClass, SceneObjectClass} from "../core.ts";

import type {LVL, MoveDirection, Rect, TankClassProps} from "../../types/types.ts";
import {BulletSceneObjectClass} from "../bullet/bulletClass.ts";
import {BoomSceneObjectClass} from "../boom/boomClass.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {brickSteelRegistry, iceRegistry, tankRegistry} from "../objectRegistry.ts";
import {resolveAABBCollision} from "../../collision/collision.ts";
import {TankShieldSceneObjectClass} from "./tankSheild.ts";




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
  shieldClass = new TankShieldSceneObjectClass({source: this});
  prevDirection: MoveDirection | null = null;
  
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

  onDirectionChange() {
    if (this.prevDirection === null) return;
    // module level
    const X = { axis: 'x', pos: 'xi', delta: 'dx', size: 'w' } as const;
    const Y = { axis: 'y', pos: 'yi', delta: 'dy', size: 'h' } as const;

    const DIRECTIONS = {
      top:   { ...Y, sign: -1 },
      down:  { ...Y, sign: 1 },
      left:  { ...X, sign: -1 },
      right: { ...X, sign: 1 },
    } as const;

    const MAX_OVERLAP = 0.75;
    const SNAP_GAP = 0.01;

    const from = DIRECTIONS[this.prevDirection];
    const to = DIRECTIONS[this.moveDirection];
    if (!from || !to || from.axis === to.axis) return;

    const bricks = Array.from([...brickSteelRegistry, ...iceRegistry]);
    const findHit = (rect: Omit<Rect, 'asset'>) =>
      bricks.find((b) => resolveAABBCollision(rect, b.getDrawRect()).colliding);

    const shift = sceneState.rescale(4);
    bricks.forEach((b) => { b.boxHighlight = false; });

    const { x, y, w, h } = this.getDrawRect();
    const probe = { x, y, w, h };
    probe[to.axis] += to.sign * shift;

    const brick = findHit(probe);
    if (!brick) return;

    const r = brick.getDrawRect();
    const neighbour = { x: r.x + shift, y: r.y + shift, w: 2, h: 2 };
    neighbour[from.axis] += from.sign * r[from.size];
    if (findHit(neighbour)) return;

    brick.boxHighlight = true;

    const { pos, delta, size, sign } = from;
    const target = brick[pos] + (sign > 0 ? brick[size] : -this[size]);
    const offset = target - this[pos];
    if (sign * (offset - this[delta]) > brick.h * MAX_OVERLAP) return;

    const bias = this.prevDirection === 'top' ? 0.25 : 0;
    this[delta] = Math.trunc(offset - bias) + sign * SNAP_GAP;
  }
}



