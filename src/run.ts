import {round} from "./engine/loop/round.ts";
import {RAF} from "./engine/loop/RAF.ts";
import {globalEvents} from "./contols/globalInputWatchers.ts";
import {sceneState} from "./scene/sceneState.ts";






export const run = () => {
  console.log('Run game');

  const ctx = sceneState.ctx;
  document.body.append(ctx.canvas);

  sceneState.updateCanvasInternalSize();
  sceneState.updateScale();
  
  globalEvents.init();
  globalEvents.resizeRef.effect(() => {
    sceneState.updateCanvasInternalSize();
    sceneState.updateScale();
  })

  RAF(ctx, round, performance.now());
}


