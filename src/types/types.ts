type Frames = Record<MoveDirection, [number, number][]>;

export type FramesSet = Record<LVL, Frames>;

export type MoveDirection = 'top' | 'down' | 'left' | 'right';

export type LVL = 1 | 2 | 3 | 4;


export interface SceneObject {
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
  framesSet: FramesSet;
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
}

export interface MovableSceneObject extends SceneObject {
  dx: number;
  dy: number;
  speed: number;
  isMoving: boolean;
  moveDirection: MoveDirection;
  movingInputSequence: MoveDirection[];
  calcFn: (ts: number) => void;
  collisionFn: () => void;
}

export interface TankObject extends MovableSceneObject {
  lvl: LVL;
}