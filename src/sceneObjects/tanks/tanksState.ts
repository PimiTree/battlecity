import type {FramesSet, LVL, MoveDirection, SceneObjectState} from "../../types/types.ts";
import type {RenderFn} from "../../engine/types/types.ts";

import {sprites} from "../../loader/assets.ts";

import {frameCounter} from "../core.ts";
import {sceneState} from "../../scene/sceneState.ts";


const img = sprites.sprite.img;

const movingMap = {
  top: 'dy',
  down: 'dy',
  left: 'dx',
  right: 'dx'
} as const

const signMap = {
  top: -1,
  down: +1,
  left: -1,
  right:  +1
} as const


export const tankStateFactory = (
  xi: number,
  yi: number,
  framesSet: FramesSet,
  speed: number = 1,
  lvl: LVL = 1,
  direction: MoveDirection = 'top',
  isMoving?: boolean
): SceneObjectState => {
  return {
    ts: performance.now(),
    frame: 0,
    img: img,
    xi: xi,
    yi: yi,
    wi: 14,
    hi: 15,
    dx: 0,
    dy: 0,
    maxFrame: 1,
    lasts: 100,
    speed: speed,
    lvl: lvl ?? 1,
    moveDirection: direction ?? 'top',
    movingInputSequence: [],
    isMoving: isMoving ?? false,
    framesSet: framesSet,
    get rect(){
      return [
        sceneState.rescale(this.xi + this.dx) + sceneState.xMin,
        sceneState.rescale(this.yi + this.dy) + sceneState.yMin,
        sceneState.rescale(this.hi), sceneState.rescale(this.wi)
      ] as const;
    },
    renderObject(ts: number) {
      frameCounter(this, ts, this.isMoving);
      if (this.isMoving) {
        const parameter = movingMap[this.moveDirection];
        const sign = signMap[this.moveDirection];

        this[parameter] += speed * sign;
        
        const intersectionResult = sceneState.sceneIntersection(...this.rect);
      
        if (!intersectionResult.pass) {
          this[parameter] -= speed * sign
        }
      }

      return [
        this.img, 
        ...this.framesSet[this.lvl][this.moveDirection][this.frame],
        this.wi, this.hi,
        ...this.rect
      ];
    }
  }
}

export function tankRenderFactory(
  state: SceneObjectState,
): RenderFn {
  return function (
    ctx,
    ts
  ) {
    const objectRect = state.renderObject(ts);
    ctx.drawImage(...objectRect);

    ctx.strokeStyle = 'lime';
    ctx.lineWidth = 2;
    ctx.strokeRect(
      objectRect[5],
      objectRect[6],
      objectRect[7],
      objectRect[8],
    );
    ctx.fillStyle = '';
  }
}