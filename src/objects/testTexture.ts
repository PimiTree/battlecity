import type {RenderFn} from "../engine/types/types.ts";
import {sprites} from "../loader/assets.ts";


const img = sprites.sprite.img;

const TestTextureState = {
  ts: performance.now(),
  frame: 0,
  maxFrame: 1,
  moveDirection: 'right',
  frames: {
    top: [
      [1,2],
      [17,2]
    ] as [number, number][],
    left: [
      [34,1],
      [50,1]
    ] as [number, number][],
    down: [
      [65,1],
      [81,1]
    ] as [number, number][],
    right: [
      [97,1],
      [113,1]
    ] as [number, number][],
    
  } ,
  lasts: 100,
  img: img,
  render(ts: number) {
    if (ts - this.ts > this.lasts) {
      this.frame = this.frame + 1 > this.maxFrame 
        ? 0 
        : this.frame + 1;
      this.ts = ts;
    }
    
    return [this.img, ...this.frames[this.moveDirection][this.frame], 13,13, 50, 50, 30, 30] as const;
  }
}

export const testTexture: RenderFn = (
  ctx,
  ts
) => {
   ctx.drawImage(...TestTextureState.render(ts))
}