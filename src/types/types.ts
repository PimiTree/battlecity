type Frames = Record<MoveDirection, [number, number][]>;

export type FramesSet = Record<LVL, Frames>;

export type MoveDirection = 'top' | 'down' | 'left' | 'right';

export type LVL = 1 | 2 | 3 | 4;

export interface SceneObjectState {
  ts: number;
  frame: number;
  img: HTMLImageElement;
  maxFrame: number;
  lasts: number;
  xi: number;
  yi: number;
  wi: number;
  hi: number;
  dx: number;
  dy: number;
  speed: number;
  lvl: LVL;
  moveDirection: MoveDirection;
  movingInputSequence: MoveDirection[];
  isMoving: boolean;
  framesSet: FramesSet;
  get rect(): readonly [number, number, number, number];
  renderObject: (ts: number) => readonly [
    HTMLImageElement, 
    ...Frames[MoveDirection][number], 
    number, 
    number, 
    number, 
    number, 
    number, 
    number, 
  ]  
}