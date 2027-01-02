import type {RenderFn} from "../engine/types/types.ts";
import type {
  Asset, MovableSceneObjectClassProps, MoveDirection,
  Rect, RenderObjectClassProps, SceneObjectClassProps
} from "../types/types.ts";

import {sceneState} from "../scene/sceneState.ts";
import {movingMap, signMap} from "../constants.ts";
import {
  baseRegistry,
  brickSteelRegistry,
  bulletRegistry,
  tankRegistry,
  waterRegistry
} from "./objectRegistry.ts";

import {resolveAABBCollision} from "../collision/collision.ts";



export class RenderObjectClass {
  xi: number;
  yi: number;
  dx: number;
  dy: number;
  // size of the object box (collisions, highlight) in game px
  w: number;
  h: number;
  layer?: RenderFn[];
  boundRenderFn: RenderFn | null = null;
  boxHighlight: boolean;
  
  constructor(props: RenderObjectClassProps) {
    this.layer = props.layer;
    this.xi = props.xi ?? 0;
    this.yi = props.yi ?? 0;
    this.dx = props.dx ?? 0;
    this.dy = props.dy ?? 0;
    this.w = props.w ?? 16;
    this.h = props.h ?? 16;
    this.boxHighlight = props.boxHighlight ?? false;
  }
  get rect() {
    return {
      x:sceneState.rescale(this.xi + this.dx) + sceneState.xMin,
      y:sceneState.rescale(this.yi + this.dy) + sceneState.yMin,
      w:sceneState.rescale(this.w),
      h:sceneState.rescale(this.h)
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
  declare layer: RenderFn[];
  img: HTMLImageElement;
  framesSet: Asset[];
  ts: number;
  initTs: number;
  frameCount: number;
  maxFrame: number;
  lasts: number;
  destroyAtLastFrame: boolean = false;
  destroyOnCollision: boolean = false;
  registry?: typeof tankRegistry | typeof bulletRegistry;
  maxLasts = Infinity;
  
  constructor(props: SceneObjectClassProps) {
    // by default the box has the render size of the first frame
    super({
      ...props,
      w: props.w ?? props.framesSet[0].w,
      h: props.h ?? props.framesSet[0].h
    });

    this.img = props.img;
    this.framesSet = props.framesSet;
    this.ts = props.ts ?? performance.now();
    this.initTs = this.ts;
    this.maxFrame = props.maxFrame ?? props.framesSet.length - 1;
    this.lasts = props.lasts ?? 100;
    this.destroyAtLastFrame = props.destroyAtLastFrame ?? false;
    this.frameCount = 0;
  }
  frameCounter(
    ts: number,
    countIf: boolean = true
  ) {
    if (!countIf || (ts - this.ts) < this.lasts) {
      return;
    }

    if (this.frameCount + 1 > this.maxFrame) {
      this.frameCount = 0;
      
      if (this.destroyAtLastFrame) this.destroy();
    } else {
      this.frameCount += 1
    }
   
    this.ts = ts;
  }

  maxLastsDestroy(ts: number) {
    if (this.maxLasts === Infinity) return;
    if (ts - this.initTs < this.maxLasts) return;

    this.destroy();
  }

  renderFn(
    ctx: CanvasRenderingContext2D,
    ts: number
  ) {
    super.renderFn(ctx, ts);
    this.frameCounter(ts);
    this.maxLastsDestroy(ts);
  }

  // where to draw the asset: in its render size, centered in the object box
  getDrawRect(): Rect {
    const rect = this.rect;
    const asset = this.framesSet[this.frameCount];
    const w = sceneState.rescale(asset.w);
    const h = sceneState.rescale(asset.h);

    return {
      x: rect.x + (rect.w - w) / 2,
      y: rect.y + (rect.h - h) / 2,
      w,
      h,
      asset
    };
  }

  drawFn(
    ctx: CanvasRenderingContext2D,
  ) {
    const asset = this.framesSet[this.frameCount];
    const {x, y, w, h} = this.getDrawRect();

    ctx.drawImage(
      this.img,
      asset.point[0],
      asset.point[1],
      asset.wi,
      asset.hi,
      x,
      y,
      w,
      h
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
    //@ts-ignore
    this.registry?.add(this);
  }
  removeFromCollidableRegistry() {
    //@ts-ignore
    this.registry?.delete(this);
  }
}

export class MovableSceneObjectClass extends SceneObjectClass {
  speed: number;
  isMoving: boolean;
  moveDirection: MoveDirection;
  movingInputSequence: MoveDirection[] = [];
  collisionException:Set<SceneObjectClass> = new Set();
  lastCollisionObject: Set<SceneObjectClass> = new Set();
  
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
    this.lastCollisionObject.clear();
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
    
    this.lastCollisionObject.add(objectState);
    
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