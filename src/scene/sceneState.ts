import type {BaseRigSceneObjectClass} from "../sceneObjects/base/baseRigClass.ts";


type SceneStateType = {
  base: null | BaseRigSceneObjectClass;
  tCount: number;
  tPixelSize: number;
  scale: number;
  ts: number;
  ctx: CanvasRenderingContext2D;
  get size(): number;
  get xMin(): number;
  get xMax(): number;
  get yMin(): number;
  get yMax(): number;
  rescale(value: number): number;
  updateScale(): void;
  updateCanvasInternalSize(): void;
  sceneIntersection(rect: {
    x: number,
    y: number,
    w: number,
    h: number
  }): {pass: boolean}
}

export const sceneState: SceneStateType = {
  base: null,
  tCount: 26,
  tPixelSize: 8,
  scale: 1,
  ts: 0,
  ctx: document.createElement('canvas').getContext('2d')!,
  get size() {
    return this.rescale(this.tCount * this.tPixelSize)
  }, 
  get xMin() {
    return (this.ctx.canvas.width - this.size) / 2 - this.rescale(16);
  },
  get xMax() {
    return this.xMin + this.size;
  },
  get yMin() {
    return (this.ctx.canvas.height - this.size) / 2;
  },
  get yMax() {
    return this.yMin + this.size;
  },
  rescale(value: number) {
    return value * this.scale;
  },
  updateScale() {
    const cHeight = this.ctx.canvas.height;
    const cWidth = this.ctx.canvas.width - this.rescale(32);
    const scaleBase =  cHeight > cWidth ? cWidth : cHeight;
    this.scale = scaleBase / this.tCount / this.tPixelSize;
  },
  updateCanvasInternalSize() {
    console.log('Resize');
    this.ctx.canvas.width = document.documentElement.clientWidth * window.devicePixelRatio;
    this.ctx.canvas.height = document.documentElement.clientHeight * window.devicePixelRatio;
    this.ctx.setTransform(
      window.devicePixelRatio,
      0,
      0,
      window.devicePixelRatio,
      0,
      0);
    // @ts-ignore
    this.ctx.imageSmoothDisable = true;
    this.ctx.imageSmoothingEnabled = false;
  },
  sceneIntersection(rect: {
    x: number, 
    y: number, 
    w: number,
    h: number
  }) {
    return {
      pass: rect.x >= this.xMin - 2
        && rect.y >= this.yMin - 2
        && rect.x + rect.w <= this.xMax + 2
        && rect.y + rect.h <= this.yMax + 2,
    }
  }
}