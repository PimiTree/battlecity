import {tankRenderFactory, tankStateFactory} from "./tanksState.ts";
import {getTank} from "../assetMapping.ts";
import {globalEvents} from "../../contols/globalInputWatchers.ts";

const userFrameSet ={
  1: getTank('yellow', 0),
  2: getTank('yellow', 1),
  3: getTank('yellow', 2),
  4: getTank('yellow', 3),
}


const keyMap = new Set([
   'KeyS',
   'KeyA',
   'KeyW',
   'KeyD',
])

const userTankState =tankStateFactory(
  450, 500, userFrameSet, 1, 'top', //true
) 

const actionMap = {
  KeyS() {
    userTankState.moveDirection = 'down';
  },
  KeyA() {
    userTankState.moveDirection = 'left';
  },
  KeyW() {
    userTankState.moveDirection = 'top';
  },
  KeyD() {
    userTankState.moveDirection = 'right';
  },
}

globalEvents.keydownRef.effect(({value: e}) => {
   if (actionMap[e.code] !== undefined) {
     userTankState.isMoving = true;
     actionMap[e.code]();
   }
})

globalEvents.keyupRef.effect(({value: e}) => {
  console.log(e.code);
   if (keyMap.has(e.code)) {
     console.log('keuuf');
     userTankState.isMoving = false;
   }
})

export const user1 = tankRenderFactory()
  .bind(userTankState)
