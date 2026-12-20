

export const sceneState = {
  tCount: 13,
  tPixelSize: 16,
  scale: 1,
  ctx: document.createElement('canvas').getContext('2d')!,
  get size() {
    return Math.round(this.tCount * this.tPixelSize * sceneState.scale)
  }, 
  get xMin() {
    return Math.round((this.ctx.canvas.width - this.size) / 2)
  },
  get xMax() {
    return Math.round(this.xMin + this.size);
  },
  get yMin() {
    return Math.round((this.ctx.canvas.height - this.size) / 2);
  },
  get yMax() {
    return Math.round(this.yMin + this.size);
  },
  updateScale() {
    const cHeight = this.ctx.canvas.height;
    const cWidth = this.ctx.canvas.width;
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
  sceneIntersection(
    // axis: 'dx' | 'dy',
    x: number, y: number, width: number, height: number
  ) {
    // const correctionMatrixIndex = {
    //   dx: [this.xMin - x, x - this.xMax + width],
    //   dy: [this.yMin - y, y - this.yMax + height]
    // }[axis].findIndex((el) => el > 0);
    
    return {
      pass: x >= this.xMin
        && y >= this.yMin
        && x + width <= this.xMax
        && y + height <= this.yMax,
      // correction: {
      //   dx: [this.xMin, this.xMax - width],
      //   dy: [this.yMin, this.yMax - height]
      // }[axis][correctionMatrixIndex]
    }
  }
}