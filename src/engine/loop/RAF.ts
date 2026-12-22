import type {round} from "./round.ts";

let rafId = 0;

export const RAF = (
  ctx: CanvasRenderingContext2D,
  roundFn: typeof round,
  ts: number,
) => {
  rafId = requestAnimationFrame((timestamp) => {
    try {
      RAF(ctx, roundFn, timestamp);
      roundFn(ctx, ts); 
    } catch(e) {
      cancelAnimationFrame(rafId);
      throw e;
    }
  })
}