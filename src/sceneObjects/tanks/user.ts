import type {MoveDirection} from "../../types/types.ts";

import {tankRenderFactory, tankStateFactory} from "./tanksState.ts";
import {getTank} from "../assetMapping.ts";
import {globalEvents} from "../../contols/globalInputWatchers.ts";
import {sceneState} from "../../scene/sceneState.ts";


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
  ];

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
  ];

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
  ];

  const initPositonMap = [
    [sceneState.tPixelSize * 3,
      sceneState.tPixelSize * 12],
    [sceneState.tPixelSize * 7,
      sceneState.tPixelSize * 12,]
  ] as const;

  const userFrameSet = userFrameSets[keySetIndex - 1];
  const keySet = keySets[keySetIndex - 1];
  const userActionMap = actionMaps[keySetIndex - 1];
  const userTankState = tankStateFactory(
    ...initPositonMap[keySetIndex - 1],
    userFrameSet, 0.4,
  )

  globalEvents.keydownRef.effect(({value: e}) => {
    if (
      !keySet.has(e.code)
      || userActionMap[e.code] === undefined
      || userTankState.movingInputSequence.includes(userActionMap[e.code])
    ) return;

    userTankState.isMoving = true;
    userTankState.movingInputSequence.push(userActionMap[e.code]);
    userTankState.moveDirection = userActionMap[e.code];
  })

  globalEvents.keyupRef.effect(({value: e}) => {
    if (!keySet.has(e.code) || !userTankState.movingInputSequence.includes(userActionMap[e.code])) return;

    userTankState.movingInputSequence = userTankState.movingInputSequence.filter((code) => userActionMap[e.code] !== code);

    if (userTankState.movingInputSequence.length === 0) {
      userTankState.isMoving = false;
    } else {
      const lastAction = userTankState.movingInputSequence.at(-1);

      if (lastAction === undefined) return;

      userTankState.moveDirection = lastAction;
    }
  })


  return tankRenderFactory(userTankState);
}

export const user1 = createUserFactory(1);
export const user2 = createUserFactory(2);
