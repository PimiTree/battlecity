import type {RenderFn} from "../engine/types/types.ts";

const counter = {value: 0}

export const textRender: RenderFn = (
  ctx: CanvasRenderingContext2D
) => {
  ctx.fillStyle = 'black';
  ctx.font = '40px sans-serif';
  ctx.fillText(
    counter.value.toString(),
    ctx.canvas.width / 2,
    ctx.canvas.height / 2,
  )
  
  counter.value += 1;
}