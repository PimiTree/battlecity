import type {boomFrames, SceneObject} from "../../types/types.ts";
import {sprites} from "../../loader/assets.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {bigExplosion} from "../../loader/assetMapping.ts";
import {filterLayer, frameCounter, setObjectToLayer} from "../core.ts";
import {boomLayer} from "../../layers/drawLayers.ts";



const img = sprites.sprite.img;
export const bigBoomState = (
 name: string,
 xi: number,
 yi: number
): SceneObject<boomFrames> => {
  return {
    name: `destroy-big-${name}`,
    ts:performance.now(),
    frame: 0,
    img: img,
    xi: xi,
    yi: yi,
    wi: 32,
    hi: 32,
    maxFrame: 1,
    lasts: 60,
    framesSet: bigExplosion,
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
      this.ts = performance.now() + this.lasts;
      setObjectToLayer(this, boomLayer);
    },
    destroy() {
      if (this.boundRenderFn === null) return;
      filterLayer(boomLayer, this.boundRenderFn);
    },
    boundRenderFn: null,
    renderFn(ctx, ts){
      this.calcFn(ts);
      ctx.drawImage(...this.getDrawParams);
    },
  }
}