import type {RenderFn} from "../engine/types/types.ts";

export const bgRender: RenderFn = (
  ctx: CanvasRenderingContext2D
) => {
  ctx.fillStyle = 'rgb(168 105 105)';
  ctx.fillRect(
    0,
    0,
    ctx.canvas.width,
    ctx.canvas.height,
  )
}