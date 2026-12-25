import type {RenderFn} from "../engine/types/types.ts";
import type {Effect} from "../lib/reactivity.ts";
import {TankSceneObjectClass} from "../sceneObjects/tanks/tankClass.ts";

export type Frames = Record<MoveDirection, [number, number][]>;

export type TankFramesSet =  Record<LVL, Frames> 
export type BulletsFrameSet = Frames;
export type boomFrames = [number, number][];

export type MoveDirection = 'top' | 'down' | 'left' | 'right';

export type LVL = 1 | 2 | 3 | 4;



export interface SceneObject<T> {
  name: string;
  ts: number;
  frame: number;
  img: HTMLImageElement;
  maxFrame: number;
  lasts: number;
  xi: number;
  yi: number;
  wi: number;
  hi: number;
  framesSet: T;
  destroy(): void;
  emit(): void;
  renderFn: RenderFn;
  boundRenderFn: null | RenderFn;
  get rect(): {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  get getDrawParams(): readonly [
    HTMLImageElement,
    ...Frames[MoveDirection][number],
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  calcFn: (ts: number) => void;
}








export type UsersEffects = {
  keydownRef: Effect<{ value: KeyboardEvent }>[],
  keyupRef: Effect<{ value: KeyboardEvent }>[]
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type SceneObjectClassProps = {
  framesSet: [number, number][];
  img: HTMLImageElement;
  layer: RenderFn[];
  name?: string;
  ts?: number;
  frameCount?: number;
  maxFrame?: number;
  lasts?: number;
  xi?: number;
  yi?: number;
  dx?: number;
  dy?: number;
  wi?: number;
  hi?: number;
  boxHighlight?: boolean;
  collidable?: boolean;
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