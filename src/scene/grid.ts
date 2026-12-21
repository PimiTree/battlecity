import type {RenderFn} from "../engine/types/types.ts";
import {sceneState} from "./sceneState.ts";


export const grid: RenderFn = (
  ctx
) => {
  ctx.fillStyle = "blue";

  const sceneSize = sceneState.size;
  const XShift = sceneState.xMin;
  const YShift = sceneState.yMin;
  
  
  for (let i = 0; i <= sceneState.tCount; i++) {
    ctx.fillRect(
      sceneState.rescale(i *  sceneState.tPixelSize) + XShift,
      YShift,
      1,
      sceneSize
    )
    ctx.fillRect(
      XShift,
      sceneState.rescale(i *  sceneState.tPixelSize) + YShift,
      sceneSize,
      1
    )
  }
  
  ctx.fillStyle = '';
}