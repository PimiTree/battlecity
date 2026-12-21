import type {FramesSet, LVL, MoveDirection, SceneObjectState} from "../../types/types.ts";
import type {RenderFn} from "../../engine/types/types.ts";

import {sprites} from "../../loader/assets.ts";

import {frameCounter} from "../core.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {objectRegistry} from "../objectRegistry.ts";
import {resolveAABBCollision} from "../../collision/collision.ts";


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
  name: string,
  xi: number,
  yi: number,
  framesSet: FramesSet,
  speed: number = 1,
  direction: MoveDirection = 'top',
  lvl: LVL = 1,
  isMoving?: boolean
): SceneObjectState => {
  return {
    name: name,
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
      return  {
        x: sceneState.rescale(this.xi + this.dx) + sceneState.xMin,
        y: sceneState.rescale(this.yi + this.dy) + sceneState.yMin,
        width: sceneState.rescale(this.wi),
        height: sceneState.rescale(this.hi)
      };
    },
    get getDrawParams() {
      const rect = this.rect;
      
      return [
        this.img,
        ...this.framesSet[this.lvl][this.moveDirection][this.frame],
        this.wi, this.hi,
        rect.x,
        rect.y,
        rect.width,
        rect.height
      ] as const;
    },
    calcFn(ts) {
      frameCounter(this, ts, this.isMoving);
      if (!this.isMoving) return;
      
      this[movingMap[this.moveDirection]] += this.speed * signMap[this.moveDirection];
      
      this.collisionFn();
    },
    collisionFn() {
      const intersectionResult = sceneState.sceneIntersection(this.rect);
      if (!intersectionResult.pass) {
        this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
      }
      
      objectRegistry.forEach((objectState) => {
        if (this === objectState) return;
    
        const res = resolveAABBCollision(this.rect, objectState.rect);
        if (!res.colliding) return;
        
        this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
      })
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
    // CALC Layer
    const objectRect = state.getDrawParams;
    state.calcFn(ts);
    // Draw Layer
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