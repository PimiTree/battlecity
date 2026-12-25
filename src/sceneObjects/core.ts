import type {RenderFn} from "../engine/types/types.ts";
import type {MovableSceneObjectClassProps, MoveDirection, SceneObject, SceneObjectClassProps} from "../types/types.ts";
import {sceneState} from "../scene/sceneState.ts";
import {movingMap, signMap} from "../constants.ts";
import {objectRegistry} from "./objectRegistry.ts";
import {resolveAABBCollision} from "../collision/collision.ts";
import {WaterSceneObjectClass} from "./terrain/waterClass.ts";


export class SceneObjectClass {
  img: HTMLImageElement;
  framesSet: [number, number][];
  name: string;
  ts: number;
  frameCount: number;
  maxFrame: number;
  lasts: number;
  xi: number;
  yi: number;
  dx: number;
  dy: number;
  wi: number;
  hi: number;
  layer: RenderFn[];
  collidable: boolean;
  boundRenderFn: RenderFn | null = null;
  boxHighlight: boolean = false;
  destroyAtLastFrame: boolean = false;
  destroyOnCollision: boolean = false;
  
  constructor(props: SceneObjectClassProps) {
    this.img = props.img;
    this.framesSet = props.framesSet;
    this.layer = props.layer;

    this.name = props.name ?? 'Basic name';
    this.framesSet = props.framesSet;
    this.ts = props.ts ?? performance.now();
    this.maxFrame = props.maxFrame ?? props.framesSet.length - 1;
    this.lasts = props.lasts ?? 100;
    this.xi = props.xi ?? 0;
    this.yi = props.yi ?? 0;
    this.dx = props.dx ?? 0;
    this.dy = props.dy ?? 0;
    this.wi = props.wi ?? 16;
    this.hi = props.hi ?? 16;
    this.boxHighlight = props.boxHighlight ?? false;
    this.collidable = props.collidable ?? false;
    this.destroyAtLastFrame = props.destroyAtLastFrame ?? false;
    this.frameCount = 0;
  }
  get rect() {
    return {
      x:sceneState.rescale(this.xi + this.dx) + sceneState.xMin,
      y:sceneState.rescale(this.yi + this.dy) + sceneState.yMin,
      w:sceneState.rescale(this.wi),
      h:sceneState.rescale(this.hi)
    }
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
    this.calcFn(ts);
    this.drawFn(ctx);
    this.frameCounter(ts);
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
    const bulletsLocal = localLayer.filter((fn) => fn !== this.boundRenderFn);
    localLayer.length = 0;
    localLayer.push(...bulletsLocal);
  }
  setLayer(
    layer?: RenderFn[]
  ) {
    const localLayer = layer ?? this.layer;
    if (this.boundRenderFn === null) this.boundRenderFn = this.renderFn.bind(this);
    localLayer.push(this.boundRenderFn);
  }
  emit() {
    this.setLayer();
    if (this.collidable) this.addToCollidableRegistry();
    
    return this;
  }

  destroy() {
    this.filterLayer();
    if (this.collidable) this.removeFromCollidableRegistry();
  }
  
  addToCollidableRegistry() {
    objectRegistry.add(this);
  }
  removeFromCollidableRegistry() {
    objectRegistry.delete(this);
  }
}

export class MovableSceneObjectClass extends SceneObjectClass {
  speed: number;
  isMoving: boolean;
  moveDirection: MoveDirection;
  movingInputSequence: MoveDirection[] = [];
  collisionException:Set<SceneObjectClass> = new Set();
  collisionExceptionClass:Set<typeof SceneObjectClass | typeof WaterSceneObjectClass> = new Set();
  lastCollisionObject?: null | SceneObjectClass;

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
    this.calcFn(ts);
    this.collisionFn();
    this.drawFn(ctx);
    if(this.isMoving) this.frameCounter(ts);
  }
  collisionFn() {
    const intersectionResult = sceneState.sceneIntersection(this.rect);
    if (!intersectionResult.pass) {
      this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
      if (this.destroyOnCollision) this.destroy();
    }

    if (!this.collidable) return;
    objectRegistry.forEach((objectState) => {
      if (this === objectState || this.collisionException.has(objectState) || this.collisionExceptionClass.has(this.constructor)) return;
      
      const res = resolveAABBCollision(this.rect, objectState.rect);
      if (!res.colliding) return;

      this.lastCollisionObject = objectState;

      if (this.isMoving) {
        this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
      }

      if (this.destroyOnCollision) {
        this.destroy();
      }
      if (objectState.destroyOnCollision) {
        objectState.destroy();
      }
    })
  }
 }

export const frameCounter = (
  obj: SceneObject<any>,
  ts: number,
  countIf: boolean = true
) => {
  if (!countIf || (ts - obj.ts) < obj.lasts) return;

  obj.frame = obj.frame + 1 > obj.maxFrame
    ? 0
    : obj.frame + 1
  obj.ts = ts;
}

export const filterLayer = (
  layer: RenderFn[],
  renderFn: RenderFn
) => {
  const bulletsLocal = layer.filter((fn) => fn !== renderFn);
  layer.length = 0;
  layer.push(...bulletsLocal);
}

export const setObjectToLayer = (
  sceneObject: SceneObject<any>,
  layer: RenderFn[]
) => {
  if (sceneObject.boundRenderFn === null) sceneObject.boundRenderFn = sceneObject.renderFn.bind(sceneObject);
  layer.push(sceneObject.boundRenderFn);
}