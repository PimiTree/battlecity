import {layers} from "../../sceneObjects/layers.ts";
import type {RenderFn} from "../types/types.ts";

export const round: RenderFn = (
  ctx: CanvasRenderingContext2D,
  ts: number
) => {
  for (let i = 0; i < layers.length; i++) {
    for (let y = 0; y < layers[i].length; y++) {
      layers[i][y](ctx, ts);
    }
  }
}