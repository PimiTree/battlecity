import type {MoveDirection} from "../../types/types.ts";

import {tankRenderFactory, tankStateFactory} from "./tanksState.ts";
import {getTank} from "../../loader/assetMapping.ts";
import {globalEvents} from "../../contols/globalInputWatchers.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {objectRegistry} from "../objectRegistry.ts";



const userCounterName = {value: 0};

const createUserFactory = (
  keySetIndex: 1 | 2 = 1
) => {
  const userFrameSets = [
    {
      1: getTank('yellow', 0),
      2: getTank('yellow', 1),
      3: getTank('yellow', 2),
      4: getTank('yellow', 3),
    },
    {
      1: getTank('green', 0),
      2: getTank('green', 1),
      3: getTank('green', 2),
      4: getTank('green', 3),
    },
  ] as const;

  const keySets = [
    new Set([
      'KeyS',
      'KeyA',
      'KeyW',
      'KeyD',
    ]),
    new Set([
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
    ])
  ] as const;

  const actionMaps: [Record<string, MoveDirection>, Record<string, MoveDirection>] = [
    {
      KeyS:'down',
      KeyA:'left',
      KeyW:'top',
      KeyD: 'right',
    },
    {
      ArrowDown:'down',
      ArrowLeft:'left',
      ArrowUp:'top',
      ArrowRight: 'right',
    }
  ] as const;

  const initPositonMap = [
    [sceneState.tPixelSize * 3,
      sceneState.tPixelSize * 6],
    [sceneState.tPixelSize * 9,
      sceneState.tPixelSize * 12]
  ] as const;
  
  const fireButtonMap = ['ShiftLeft', 'ShiftRight'];

  const frameSet = userFrameSets[keySetIndex - 1];
  const keySet = keySets[keySetIndex - 1];
  const actionMap = actionMaps[keySetIndex - 1];
  const tankState = tankStateFactory(
    `user-${userCounterName.value}`,
    ...initPositonMap[keySetIndex - 1],
    frameSet, 0.4, 'down'
  )

  userCounterName.value += 1;
  
  objectRegistry.add(tankState);
  
  globalEvents.keydownRef.effect(({value: e}) => {
    if (
      !keySet.has(e.code)
      || actionMap[e.code] === undefined
      || tankState.movingInputSequence.includes(actionMap[e.code])
    ) return;

    tankState.isMoving = true;
    tankState.movingInputSequence.push(actionMap[e.code]);
    tankState.moveDirection = actionMap[e.code];
  })
  globalEvents.keydownRef.effect(({value: e}) => {
    if (e.code !== fireButtonMap[keySetIndex - 1]) return;
    
    tankState.fire();
  })
  
  
  globalEvents.keyupRef.effect(({value: e}) => {
    if (!keySet.has(e.code) || !tankState.movingInputSequence.includes(actionMap[e.code])) return;

    tankState.movingInputSequence = tankState.movingInputSequence.filter((code) => actionMap[e.code] !== code);

    if (tankState.movingInputSequence.length === 0) {
      tankState.isMoving = false;
    } else {
      const lastAction = tankState.movingInputSequence.at(-1);

      if (lastAction === undefined) return;

      tankState.moveDirection = lastAction;
    }
  })


  requestAnimationFrame(() => {
    tankState.fire();
  })
  return tankRenderFactory(tankState);
}

export const user1 = createUserFactory(1);
//export const user2 = createUserFactory(2);
                              