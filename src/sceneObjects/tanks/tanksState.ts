import type {FramesSet, LVL, MoveDirection, SceneObjectState} from "../../types/types.ts";
import type {RenderFn} from "../../engine/types/types.ts";

import {sprites} from "../../loader/assets.ts";

import {frameCounter} from "../core.ts";


const img = sprites.sprite.img;

const movingMap = {
  top: 'dy',
  down: 'dy',
  left: 'dx',
  right: 'dx'
}

const signMap = {
  top: -1,
  down: +1,
  left: -1,
  right:  +1
}


export const tankStateFactory = (
  dx: number,
  dy: number,
  framesSet: FramesSet,
  lvl?: LVL,
  direction?: MoveDirection,
  isMoving?: boolean
): SceneObjectState => {
  return {
    ts: performance.now(),
    frame: 0,
    img: img,
    dx: dx,
    dy: dy,
    maxFrame: 1,
    lasts: 100,
    lvl: lvl ?? 1,
    moveDirection: direction ?? 'top',
    movingInputSequence: [],
    isMoving: isMoving ?? false,
    framesSet: framesSet,
    renderObject(ts: number) {
      frameCounter(this, ts, this.isMoving);
      if (this.isMoving) {
        const parameter = movingMap[this.moveDirection];
        const sign = signMap[this.moveDirection];
        //@ts-ignore
        this[parameter] += 2 * sign;
      }
      return [this.img, ...this.framesSet[this.lvl][this.moveDirection][this.frame], 16, 16, this.dx, this.dy, 50, 50];
    }
  }
}

export function tankRenderFactory(): RenderFn {
  return function (
    this: SceneObjectState,
    ctx,
    ts
  ) {
    ctx.drawImage(...this.renderObject(ts))
  }
}