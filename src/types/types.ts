import type {RenderFn} from "../engine/types/types.ts";
import type {Effect} from "../lib/reactivity.ts";
import {TankSceneObjectClass} from "../sceneObjects/tanks/tankClass.ts";


export type Frames = Record<MoveDirection, Asset[]>;

export type TankFramesSet =  Record<LVL, Frames>;

export type MoveDirection = 'top' | 'down' | 'left' | 'right';

export type LVL = 1 | 2 | 3 | 4;

export type UsersEffects = {
  keydownRef: Effect<{ value: KeyboardEvent }>[],
  keyupRef: Effect<{ value: KeyboardEvent }>[]
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  asset: Asset;
}


export type RectRenderObjectClassProps = {
  color: string;
  xi?: number;
  yi?: number;
  w?: number;
  h?: number;
  boxHighlight?: boolean;
}

export type RenderObjectClassProps = {
  layer?: RenderFn[];
  xi?: number;
  yi?: number;
  dx?: number;
  dy?: number;
  w?: number;
  h?: number;
  boxHighlight?: boolean;
}

export type SceneObjectClassProps = RenderObjectClassProps & {
  layer: RenderFn[];
  framesSet: Asset[];
  img: HTMLImageElement;
  ts?: number;
  frameCount?: number;
  maxFrame?: number;
  lasts?: number;
  destroyAtLastFrame?: boolean;
  destroyOnCollision?: boolean
}

export type MovableSceneObjectClassProps = SceneObjectClassProps & {
  speed?: number;
  isMoving?: boolean;
  moveDirection?: MoveDirection;
  destroyOnCollision?: boolean;
}

export type BulletClassProps = {
  source: TankSceneObjectClass;
  speed: number;
}

export type TankClassProps = MovableSceneObjectClassProps & {
  lvl?: LVL;
  bulletSpeed?: number;
}
export type Point = [x: number, y: number];

export type Asset = {
  point: Point;
  // size of the cut in the sprite, in sprite px
  wi: number;
  hi: number;
  // render size, in game px (multiplied only by the scene scale)
  w: number;
  h: number;
}