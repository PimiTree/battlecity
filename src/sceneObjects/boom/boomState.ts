import type {boomFrames, BoomState} from "../../types/types.ts";
import {sprites} from "../../loader/assets.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {filterLayer, frameCounter, setObjectToLayer} from "../core.ts";
import {boomLayer} from "../../layers/drawLayers.ts";
import {bigBoomState} from "./bigBoomState.ts";



const img = sprites.sprite.img;

export const boomState = (
 name: string,
 xi: number,
 yi: number,
 type: BoomState<boomFrames>['type'] = 'small'
): BoomState<boomFrames> => {
  return {
    name: `destroy-common-${name}`,
    ts:performance.now(),
    frame: 0,
    img: img,
    xi: xi,
    yi: yi,
    wi: 16,
    hi: 16,
    maxFrame: 2,
    lasts: 60,
    framesSet: sprites16.smallExplosion,
    type: type,
    get rect() {
      return  {
        x: sceneState.rescale(this.xi - this.wi/2) + sceneState.xMin,
        y: sceneState.rescale(this.yi - this.hi/2) + sceneState.yMin,
        width: sceneState.rescale(this.wi),
        height: sceneState.rescale(this.hi)
      };
    },
    get getDrawParams() {
      const rect = this.rect;
      return [
        this.img,
        ...this.framesSet[this.frame],
        this.wi,
        this.hi,
        rect.x,
        rect.y,
        rect.width,
        rect.height
      ] as const;
    },
    calcFn(ts) {
      frameCounter(this, ts);
      if (this.frame === this.maxFrame) this.destroy();
    },
    emit() {
      if (type === 'big') {
        bigBoomState(this.name, this.xi, this.yi).emit()
        return
      }

      this.ts = performance.now() + this.lasts;
      setObjectToLayer(this, boomLayer);
    },
    destroy() {
      if (this.boundRenderFn === null) return;
      filterLayer(boomLayer, this.boundRenderFn);
      if (type === 'full') {
        bigBoomState(
          `bigBoom-${this.name}`,
          this.xi, this.yi
        ).emit()
      }
    },
    boundRenderFn: null,
    renderFn(ctx, ts){
      this.calcFn(ts);
      ctx.drawImage(...this.getDrawParams);
    },
  }
}