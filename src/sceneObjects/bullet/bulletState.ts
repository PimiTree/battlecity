import type {
  BulletObject, BulletsFrameSet,
  TankFramesSet, TankObject
} from "../../types/types.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {sprites} from "../../loader/assets.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {objectRegistry} from "../objectRegistry.ts";
import {resolveAABBCollision} from "../../collision/collision.ts";

import {movingMap, signMap} from "../../constants.ts";
import {bulletsLayer} from "../../layers/drawLayers.ts";
import {filterLayer, setObjectToLayer} from "../core.ts";
import {boomState} from "../boom/boomState.ts";





const img = sprites.sprite.img;
export const bulletStateFactory = (
  name: string,
  source: TankObject<TankFramesSet>,
  speed: number = 1,
): BulletObject<BulletsFrameSet> => {

  return {
    name: name,
    ts: performance.now(),
    frame: 0,
    img: img,
    xi: source.xi,
    yi: source.yi,
    wi: 4,
    hi: 4,
    dx: 0,
    dy: 0,
    maxFrame: 1,
    lasts: 100,
    speed: speed,
    moveDirection: source.moveDirection,
    movingInputSequence: [],
    isMoving: true,
    framesSet: {
      top: [sprites16.bullet[0]],
      right: [sprites16.bullet[1]],
      down: [sprites16.bullet[2]],
      left: [sprites16.bullet[3]],
    },
    tankObject: source,
    get rect() {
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
        ...this.framesSet[this.moveDirection][this.frame],
        this.wi, this.hi,
        rect.x,
        rect.y,
        rect.width,
        rect.height
      ] as const;
    },
    calcFn() {
      this[movingMap[this.moveDirection]] += this.speed * signMap[this.moveDirection];

      this.collisionFn();
    },
    collisionFn() {
      const intersectionResult = sceneState.sceneIntersection(this.rect);
      if (!intersectionResult.pass) {
        this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
        this.destroy();
      }

      objectRegistry.forEach((objectState) => {
        if (this === objectState || this.tankObject === objectState) return;

        const res = resolveAABBCollision(this.rect, objectState.rect);
        if (!res.colliding) return;

        this[movingMap[this.moveDirection]] -= this.speed * signMap[this.moveDirection];
        this.destroy();
        objectState.destroy();
      })
    },
    sideCorrectionMap: {
      top(obj: TankObject<TankFramesSet>, bullet: BulletObject<BulletsFrameSet>) {
        return [obj.xi + obj.dx + obj.wi/2 - bullet.wi/2 + 1, obj.yi + obj.dy - bullet.hi];
      },
      left(obj: TankObject<TankFramesSet>, bullet: BulletObject<BulletsFrameSet>) {
        return [obj.xi + obj.dx - bullet.wi, obj.yi + obj.dy + obj.hi/2 - bullet.hi/2];
      },
      right(obj: TankObject<TankFramesSet>, bullet: BulletObject<BulletsFrameSet>) {
        return [obj.xi + obj.dx + obj.wi, obj.yi + obj.dy + obj.hi/2 - bullet.hi/2];
      },
      down(obj: TankObject<TankFramesSet>, bullet: BulletObject<BulletsFrameSet>) {
        return [obj.xi + obj.dx + obj.wi/2 - bullet.wi/2 + 1, obj.yi + obj.dy + obj.hi];
      }
    },
    destroy() {
      if (this.boundRenderFn === null) return;

      filterLayer(bulletsLayer, this.boundRenderFn);

      this.tankObject.bulletsCount = 0;

      boomState(
        this.name,
        this.xi + this.dx, this.yi + this.dy,
      ).emit();
    },
    emit() {
      if (this.tankObject.bulletsCount > 0) return;

      this.tankObject.bulletsCount += 1;

      this.moveDirection = this.tankObject.moveDirection;

      const point = this.sideCorrectionMap[this.moveDirection](this.tankObject, this);
      this.xi = point[0];
      this.yi = point[1];

      setObjectToLayer(this, bulletsLayer);
    },
    boundRenderFn: null,
    renderFn(ctx, ts) {
      const objectRect = this.getDrawParams;
      this.calcFn(ts);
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
}
