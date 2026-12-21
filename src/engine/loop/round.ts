import type {RenderFn} from "../types/types.ts";

import {drawLayers} from "../../layers/drawLayers.ts";



export const round: RenderFn = (
  ctx: CanvasRenderingContext2D,
  ts: number
) => {
  for (let i = 0; i < drawLayers.length; i++) {
    for (let y = 0; y < drawLayers[i].length; y++) {
      drawLayers[i][y](ctx, ts);
    }
  }
}