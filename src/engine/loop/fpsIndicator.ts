import type {RenderFn} from "../types/types.ts";
import {ONE_SECOND_IN_MS} from "../constants.ts";

const fpsElement = document.getElementById('FPS') as HTMLElement;


const FPSCounter = {
  frameCount: 0, 
  ts: performance.now(),
  fps: 0
};

export const FPS: RenderFn = (
  _,
  ts
) => {
  FPSCounter.frameCount += 1;
  
  const deltaTime = ts - FPSCounter.ts;
  if (deltaTime > ONE_SECOND_IN_MS) {
    FPSCounter.fps = Math.round(FPSCounter.frameCount / deltaTime * 1000) 
    FPSCounter.ts = ts; 
    FPSCounter.frameCount = 0;
  } 

  fpsElement.innerText = `FPS: ${FPSCounter.fps}`;
}