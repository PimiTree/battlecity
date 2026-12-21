import {globalEvents} from "./contols/globalInputWatchers.ts";
import {sceneState} from "./scene/sceneState.ts";






export const run = async () => {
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

  // dynamic import need for sceneScale propper update
  const {round} = await import('./engine/loop/round.ts');
  const {RAF} = await import('./engine/loop/RAF.ts');
  RAF(ctx, round, performance.now());
}


