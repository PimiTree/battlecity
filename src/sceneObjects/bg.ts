import type {RenderFn} from "../engine/types/types.ts";
import {sceneState} from "../scene/sceneState.ts";

export const bgRender: RenderFn = (
  ctx: CanvasRenderingContext2D
) => {
  ctx.fillStyle = '#666666';
  ctx.fillRect(
    0,
    0,
    ctx.canvas.width,
    ctx.canvas.height,
  )

  ctx.fillStyle = "black";
  ctx.fillRect(
    sceneState.xMin,
    sceneState.yMin,
    sceneState.size,
    sceneState.size
  )
  ctx.fillStyle = '';

}