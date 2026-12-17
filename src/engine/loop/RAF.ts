import type {round} from "./round.ts";


export const RAF = (
  ctx: CanvasRenderingContext2D,
  roundFn: typeof round,
  ts: number,
) => {
  requestAnimationFrame((timestamp) => {
    RAF(ctx, roundFn, timestamp);
    roundFn(ctx, ts);
  })
}