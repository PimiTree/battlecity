export const updateCanvasInternalSize = (
  ctx: CanvasRenderingContext2D
) => {
  console.log('Resize');
  ctx.canvas.width = document.documentElement.clientWidth * window.devicePixelRatio;
  ctx.canvas.height = document.documentElement.clientHeight * window.devicePixelRatio;
  ctx.setTransform(
    window.devicePixelRatio, 
    0,
    0, 
    window.devicePixelRatio, 
    0, 
    0);
  // @ts-ignore
  ctx.imageSmoothDisable = true;
  ctx.imageSmoothingEnabled = false;
}