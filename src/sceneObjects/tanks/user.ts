import type {MoveDirection} from "../../types/types.ts";

import {tankRenderFactory, tankStateFactory} from "./tanksState.ts";
import {getTank} from "../assetMapping.ts";
import {globalEvents} from "../../contols/globalInputWatchers.ts";
import {sceneState} from "../../scene/sceneState.ts";

const userFrameSet ={
  1: getTank('yellow', 0),
  2: getTank('yellow', 1),
  3: getTank('yellow', 2),
  4: getTank('yellow', 3),
}


const keySet = new Set([
   'KeyS',
   'KeyA',
   'KeyW',
   'KeyD',
])

const userTankState = tankStateFactory(
  sceneState.tPixelSize * 3,
  sceneState.tPixelSize * 12,
  userFrameSet, 0.4, 1, 'top', //true
)

const actionMap: Record<string, MoveDirection> = {
  KeyS:'down',
  KeyA:'left',
  KeyW:'top',
  KeyD: 'right',
}

globalEvents.keydownRef.effect(({value: e}) => {
  if (
    !keySet.has(e.code) 
    || actionMap[e.code] === undefined 
    || userTankState.movingInputSequence.includes(actionMap[e.code])
  ) return;
  
  userTankState.isMoving = true;
  userTankState.movingInputSequence.push(actionMap[e.code]);
  userTankState.moveDirection = actionMap[e.code];
})

globalEvents.keyupRef.effect(({value: e}) => {
  if (!keySet.has(e.code) || !userTankState.movingInputSequence.includes(actionMap[e.code])) return;

  userTankState.movingInputSequence = userTankState.movingInputSequence.filter((code) => actionMap[e.code] !== code);
  
  if (userTankState.movingInputSequence.length === 0) {
    userTankState.isMoving = false;
  } else {
    const lastAction = userTankState.movingInputSequence.at(-1);
    
    if (lastAction === undefined) return;
    
    userTankState.moveDirection = lastAction;
  }
})

export const user1 = tankRenderFactory(userTankState);
