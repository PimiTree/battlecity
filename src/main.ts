
import {updateCanvasInternalSize} from "./engine/updateCanvasInternals.ts";
import {round} from "./engine/loop/round.ts";
import {RAF} from "./engine/loop/RAF.ts";
import {globalEvents} from "./contols/globalInputWatchers.ts";





export const main = () => {
  console.log('Run game');
  const canvas = document.getElementById('canvas');
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error('No canvas element')
  }

  const ctx = canvas.getContext("2d");
  if (ctx === null) {
    throw new Error('No canvas 2D context available')
  }
  updateCanvasInternalSize(ctx);

  RAF(ctx, round, performance.now());

  globalEvents.init();
  globalEvents.resizeRef.effect(() => {
    updateCanvasInternalSize(ctx)
  })
}


