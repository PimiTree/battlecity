import type {RenderFn} from "../engine/types/types.ts";
import type {
  MovableSceneObjectClassProps, MoveDirection, Point,
  RectRenderObjectClassProps, RenderObjectClassProps, SceneObjectClassProps
} from "../types/types.ts";

import {sceneState} from "../scene/sceneState.ts";
import {movingMap, signMap} from "../constants.ts";
import {baseRegistry, brickSteelRegistry, bulletRegistry, tankRegistry, waterRegistry} from "./objectRegistry.ts";

import {resolveAABBCollision} from "../collision/collision.ts";



// Knows only how to render with ctx: no sprites, frames or collisions.
// Layer is optional: without it emit/destroy do nothing, call renderFn(ctx, ts) directly.
// Override drawFn to draw, then call super.drawFn(ctx) to keep boxHighlight on top.
export class RenderObjectClass {
  xi: number;
  yi: number;
  dx: number;
  dy: number;
  wi: number;
  hi: number;
  layer?: RenderFn[];
  boundRenderFn: RenderFn | null = null;
  boxHighlight: boolean;

  constructor(props: RenderObjectClassProps) {
    this.layer = props.layer;
    this.xi = props.xi ?? 0;
    this.yi = props.yi ?? 0;
    this.dx = props.dx ?? 0;
    this.dy = props.dy ?? 0;
    this.wi = props.wi ?? 16;
    this.hi = props.hi ?? 16;
    this.boxHighlight = props.boxHighlight ?? false;
  }
  get rect() {
    return {
      x:sceneState.rescale(this.xi + this.dx) + sceneState.xMin,
      y:sceneState.rescale(this.yi + this.dy) + sceneState.yMin,
      w:sceneState.rescale(this.wi),
      h:sceneState.rescale(this.hi)
    }
  }
  renderFn(
    ctx: CanvasRenderingContext2D,
    ts: number
  ) {
    this.calcFn(ts);
    this.drawFn(ctx);
  }

  calcFn(
    //@ts-ignore
    ts: number
  ) {

  }

  drawFn(
    ctx: CanvasRenderingContext2D,
  ) {
    const rect = this.rect;
    if (this.boxHighlight) {
      ctx.strokeStyle = 'lime';
      ctx.lineWidth = 2;
      ctx.strokeRect(
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
      ctx.fillStyle = '';
    }
  }
  filterLayer(
    layer?: RenderFn[]
  ) {
    const localLayer = layer ?? this.layer;
    if (!localLayer) return;

    const bulletsLocal = localLayer.filter((fn) => fn !== this.boundRenderFn);
    localLayer.length = 0;
    localLayer.push(...bulletsLocal);
  }
  setLayer(
    layer?: RenderFn[]
  ) {
    const localLayer = layer ?? this.layer;
    if (!localLayer) return;

    if (this.boundRenderFn === null) this.boundRenderFn = this.renderFn.bind(this);
    localLayer.push(this.boundRenderFn);
  }
  emit() {
    this.setLayer();

    return this;
  }
  destroy() {
    this.filterLayer();
  }
}

export class SceneObjectClass extends RenderObjectClass {
  // type only: a real field would reset the value set by super()
  declare layer: RenderFn[];
  img: HTMLImageElement;
  framesSet: Point[];
  ts: number;
  frameCount: number;
  maxFrame: number;
  lasts: number;
  destroyAtLastFrame: boolean = false;
  destroyOnCollision: boolean = false;
  registry?: typeof tankRegistry | typeof bulletRegistry | typeof waterRegistry;
  
  constructor(props: SceneObjectClassProps) {
    super(props);

    this.img = props.img;
    this.framesSet = props.framesSet;
    this.ts = props.ts ?? performance.now();
    this.maxFrame = props.maxFrame ?? props.framesSet.length - 1;
    this.lasts = props.lasts ?? 100;
    this.destroyAtLastFrame = props.destroyAtLastFrame ?? false;
    this.frameCount = 0;
  }
  frameCounter(
    ts: number,
    countIf: boolean = true
  ) {
    if (!countIf || (ts - this.ts) < this.lasts) return;

    if (this.frameCount + 1 > this.maxFrame) {
      this.frameCount = 0;
      
      if (this.destroyAtLastFrame) this.destroy();
    } else {
      this.frameCount += 1
    }
   
    this.ts = ts;
  }
  renderFn(
    ctx: CanvasRenderingContext2D,
    ts: number
  ) {
    super.renderFn(ctx, ts);
    this.frameCounter(ts);
  }
  
  drawFn(
    ctx: CanvasRenderingContext2D,
  ) {
    const rect = this.rect;
    ctx.drawImage(
      this.img,
      this.framesSet[this.frameCount][0],
      this.framesSet[this.frameCount][1],
      this.wi,
      this.hi,
      rect.x,
      rect.y,
      rect.w,
      rect.h
    );

    super.drawFn(ctx);
  }
  emit() {
    super.emit();
    this.addToCollidableRegistries();
    
    return this;
  }

  //@ts-ignore  ignore that sceneObject not used
  destroy(sceneObject?: SceneObjectClass) {
    super.destroy();
    this.removeFromCollidableRegistry();
  }
  
  addToCollidableRegistries() {
    this.registry?.add(this);
  }
  removeFromCollidableRegistry() {
    this.registry?.delete(this);
  }
}

export class MovableSceneObjectClass extends SceneObjectClass {
  speed: number;
  isMoving: boolean;
  moveDirection: MoveDirection;
  movingInputSequence: MoveDirection[] = [];
  collisionException:Set<SceneObjectClass> = new Set();
  lastCollisionObject: SceneObjectClass[] = [];
  
  isTankCollidable?: boolean;
  isBulletCollidable?: boolean;
  isWatterCollidable?: boolean;
  isBrickCollidable?: boolean;
  isBaseCollidable?: boolean;

  constructor(props: MovableSceneObjectClassProps) {
    super(props);

    this.speed = props.speed ?? 0;
    this.isMoving = props.isMoving ?? false;
    this.moveDirection = props.moveDirection ?? 'top';
    this.destroyOnCollision = props.destroyOnCollision ?? false;
  }
  calcFn(ts: number) {
    super.calcFn(ts);

    if (!this.isMoving) return;

    this[movingMap[this.moveDirection]] += this.speed * signMap[this.moveDirection];
  }

  renderFn(
    ctx: CanvasRenderingContext2D,
    ts: number
  ) {
    this.lastCollisionObject.length = 0;
    this.calcFn(ts);
    this.collisionFn();
    this.drawFn(ctx);
    if(this.isMoving) this.frameCounter(ts);
  }
  
  sceneCollision() {
    const intersectionResult = sceneState.sceneIntersection(this.rect);
    if (!intersectionResult.pass) {
      this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
      if (this.destroyOnCollision) this.destroy();
    }
  }
  
  objectCollision(objectState: SceneObjectClass) {
    if (
      this === objectState
      || this.collisionException.has(objectState)
    ) return false;


    const res = resolveAABBCollision(this.rect, objectState.rect);
    if (!res.colliding) return false;
    
    this.lastCollisionObject.push(objectState);

    // if (this.destroyOnCollision) {
    //   this.destroy();
    // }
    if (objectState.destroyOnCollision) {
      objectState.destroy();
    }

    return true;
  }
  
  collisionFn() {
    this.sceneCollision();

    let isCollided = false;
    this.isWatterCollidable && waterRegistry.forEach((objectState) => {
      const isCollidedLocal = this.objectCollision(objectState);
      if (!isCollided) isCollided = isCollidedLocal;
    })
    this.isBrickCollidable && brickSteelRegistry.forEach((objectState) => {
      const isCollidedLocal = this.objectCollision(objectState);
      if (!isCollided) isCollided = isCollidedLocal;
    })
    this.isBaseCollidable && baseRegistry.forEach((objectState) => {
      const isCollidedLocal = this.objectCollision(objectState);
      if (!isCollided) isCollided = isCollidedLocal;
    })
    this.isTankCollidable && tankRegistry.forEach((objectState) => {
      const isCollidedLocal = this.objectCollision(objectState);
      if (!isCollided) isCollided = isCollidedLocal;
    })
    this.isBulletCollidable && bulletRegistry.forEach((objectState) => {
      const isCollidedLocal =   this.objectCollision(objectState);
      if (!isCollided) isCollided = isCollidedLocal;
    })

    if (this.isMoving && isCollided) {
      this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
    }
  }
}