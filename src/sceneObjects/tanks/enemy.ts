import {tankRenderFactory, tankStateFactory} from "./tanksState.ts";
import {getTank} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {objectRegistry} from "../objectRegistry.ts";

const enemyCounterName = {value: 0};

const createEnemyFactory = (
  keySetIndex: 1 | 2 | 3 | 4 = 1,
  spawnPosition: 1 | 2 | 3 = 1
) => {
  const framesSets = [
    {
      1: getTank('silver', 4),
      2: getTank('yellow', 4),
      3: getTank('green', 4),
      4: getTank('red', 4),
    },
    {
      1: getTank('silver', 5),
      2: getTank('yellow', 5),
      3: getTank('green', 5),
      4: getTank('red', 5),
    },
    {
      1: getTank('silver', 6),
      2: getTank('yellow', 6),
      3: getTank('green', 6),
      4: getTank('red', 6),
    },
    {
      1: getTank('silver', 7),
      2: getTank('yellow', 7),
      3: getTank('green', 7),
      4: getTank('red', 7),
    }
  ] as const;

  // hereMust be ActionMap

  const initPositonMap = [
    [0,0],
    [sceneState.tPixelSize * 6, 1],
    [sceneState.tPixelSize * 12, 1]
  ] as [number, number][];

  //const speedMap = [0.3, 0.55, 0.35, 0.2] as const;
  const speedMap = [0, 0, 0, 0] as const;

  const frameSet = framesSets[keySetIndex - 1];
  const tankState = tankStateFactory(
    `enemy-${enemyCounterName.value}`,
    ...initPositonMap[spawnPosition - 1],
    frameSet, speedMap[keySetIndex - 1], 'down', 1, true
  )

  enemyCounterName.value += 1;

  objectRegistry.add(tankState);
  
  
  // no key control
  // TODO: enemy AI - 3 - 5 sec into random place and 1 - 1.5 sec to user base

  return tankRenderFactory(tankState)
}


export const enemyTank1 = createEnemyFactory(2, 2);