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
  dx: number,
  dy: number,
  framesSet: FramesSet,
  speed: number = 1,
  lvl?: LVL,
  direction?: MoveDirection,
  isMoving?: boolean
): SceneObjectState => {
  console.log(dx, dy);
  return {
    ts: performance.now(),
    frame: 0,
    img: img,
    dx: dx,
    dy: dy,
    maxFrame: 1,
    lasts: 100,
    speed: speed,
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

        this[parameter] += speed * sign;
        
        const intersectionResult = sceneState.sceneIntersection(
          //parameter,
          this.dx, this.dy,
          Math.round(14*sceneState.scale), Math.round(15*sceneState.scale)
        );
      
        if (!intersectionResult.pass) {
          this[parameter] -= speed * sign
          //this[parameter] = intersectionResult.correction;
          //console.log(intersectionResult.correction);
        }
      }
      return [
        this.img, 
        ...this.framesSet[this.lvl][this.moveDirection][this.frame],
        14, 15, 
        this.dx, this.dy, 
        Math.round(14*sceneState.scale), Math.round(15*sceneState.scale)
      ];
    }
  }
}

export function tankRenderFactory(): RenderFn {
  return function (
    this: SceneObjectState,
    ctx,
    ts
  ) {
    const objectRect  =this.renderObject(ts); 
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