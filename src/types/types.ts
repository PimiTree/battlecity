import type {RenderFn} from "../engine/types/types.ts";
import type {Effect} from "../lib/reactivity.ts";

type Frames = Record<MoveDirection, [number, number][]>;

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

export interface MovableSceneObject<T> extends SceneObject<T> {
  dx: number;
  dy: number;
  speed: number;
  isMoving: boolean;
  moveDirection: MoveDirection;
  movingInputSequence: MoveDirection[];
  collisionFn: () => void;
}

export interface TankObject<T> extends MovableSceneObject<T> {
  bulletsCount: number;
  fire(): void;
  lvl: LVL;
}

export interface UserTankObject<T> extends TankObject<T> {
  usersEffects: usersEffects
}

export interface BulletObject<T> extends MovableSceneObject<T> {
  tankObject: TankObject<TankFramesSet>
  sideCorrectionMap: {
    top(obj: TankObject<TankFramesSet>,bullet: BulletObject<BulletsFrameSet>): [number, number];
    left(obj: TankObject<TankFramesSet>,bullet: BulletObject<BulletsFrameSet>): [number, number];
    right(obj: TankObject<TankFramesSet>,bullet: BulletObject<BulletsFrameSet>): [number, number];
    down(obj: TankObject<TankFramesSet>,bullet: BulletObject<BulletsFrameSet>): [number, number];
  }
}

export interface BoomState<T> extends SceneObject<T> {
  type: 'small' | 'big' | 'full'
}

export type usersEffects = {
  keydownRef: Effect<{ value: KeyboardEvent }>[],
  keyupRef: Effect<{ value: KeyboardEvent }>[]
}