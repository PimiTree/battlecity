import type {round} from "./round.ts";
import {sceneState} from "../../scene/sceneState.ts";

let rafId = 0;

export const RAF = (
  ctx: CanvasRenderingContext2D,
  roundFn: typeof round,
  ts: number,
) => {
  rafId = requestAnimationFrame((timestamp) => {
    try {
      sceneState.ts = ts;
      RAF(ctx, roundFn, timestamp);
      roundFn(ctx, ts); 
    } catch(e) {
      cancelAnimationFrame(rafId);
      throw e;
    }
  })
}