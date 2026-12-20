import type {RenderFn} from "../engine/types/types.ts";

export const bgRender: RenderFn = (
  ctx: CanvasRenderingContext2D
) => {
  ctx.fillStyle = 'black';
  ctx.fillRect(
    0,
    0,
    ctx.canvas.width,
    ctx.canvas.height,
  )
}