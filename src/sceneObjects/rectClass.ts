import type {RenderObjectClassProps} from "../types/types.ts";

import {RenderObjectClass} from "./core.ts";


type RectObjectClassProps = RenderObjectClassProps & {
  color: string;
}

export class RectObjectClass extends RenderObjectClass {
  color: string;

  constructor(props: RectObjectClassProps) {
    super(props);

    this.color = props.color;
  }

  drawFn(
    ctx: CanvasRenderingContext2D,
  ) {
    const rect = this.rect;
    ctx.fillStyle = this.color;
    ctx.fillRect(
      rect.x,
      rect.y,
      rect.w,
      rect.h
    );

    super.drawFn(ctx);
  }
}
