import type {LVL, MoveDirection, TankFramesSet, TankObject} from "../../types/types.ts";


import {sprites} from "../../loader/assets.ts";

import {filterLayer, frameCounter, setObjectToLayer} from "../core.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {objectRegistry} from "../objectRegistry.ts";
import {resolveAABBCollision} from "../../collision/collision.ts";
import {movingMap, signMap} from "../../constants.ts";
import {bulletStateFactory} from "../bullet/bulletState.ts";
import {boomState} from "../boom/boomState.ts";
import {tanksLayer} from "../../layers/drawLayers.ts";
import {globalEvents} from "../../contols/globalInputWatchers.ts";


const img = sprites.sprite.img;


export const tankStateFactory = (
  name: string,
  xi: number,
  yi: number,
  framesSet: TankFramesSet,
  speed: number = 1,
  direction: MoveDirection = 'top',
  lvl: LVL = 1,
  isMoving?: boolean
): TankObject<TankFramesSet> => {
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
    bulletsCount: 0,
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
    },
    fire(){
      bulletStateFactory(
        `bullet-${this.name}`,
        this
      ).emit();
    },
    renderFn(ctx, ts){
      const objectRect = this.getDrawParams;
      this.calcFn(ts);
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
    },
    boundRenderFn(){},
    emit(){
      this.boundRenderFn = this.renderFn.bind(this);
      setObjectToLayer(this, tanksLayer);
    },
    destroy(){
      objectRegistry.delete(this);
      this.boundRenderFn !== null && filterLayer(tanksLayer, this.boundRenderFn);
      console.log(objectRegistry);
      if (this.usersEffects !== undefined) {
        this.usersEffects.keydownRef.forEach((effect) => {
          globalEvents.keydownRef.effects.delete(effect);
        })
        this.usersEffects.keyupRef.forEach((effect) => {
          globalEvents.keyupRef.effects.delete(effect);
        })
      }

      boomState(this.name, this.xi+this.dx+this.wi/2, this.yi+this.dy+this.hi/2, 'full').emit();
    }
  }
}

