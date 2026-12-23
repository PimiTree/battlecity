import {TankSceneObjectClass} from "./tankClass.ts";
import type {TankFramesSet} from "../../types/types.ts";

import {getTank} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {sprites} from "../../loader/assets.ts";
import {tanksLayer} from "../../layers/layers.ts";



type UserTankClassProps = {
  index: 1 | 2 | 3 | 4;
  spawnPosition: 1 | 2 | 3;
  lvl: 1 | 2 | 3 | 4;
  boxHighlight?: boolean;
}

export class EnemyTankSceneObjectClass extends TankSceneObjectClass {
  index: UserTankClassProps['index'];
  userIndexFramesSets: TankFramesSet;
  initIndexPosition: readonly [
    readonly [number, number],
    readonly [number, number],
    readonly [number, number],
  ];

  constructor(props: UserTankClassProps) {
    const enemyIndex = props.index ?? 1;
    const enemyIndexFramesSets = [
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

    const initIndexPosition = [
      [0,0],
      [sceneState.tPixelSize * 6, 1],
      [sceneState.tPixelSize * 12, 1]
    ] as [
      readonly [number, number],
      readonly [number, number],
      readonly [number, number],
    ];

    //const speedMap = [0.3, 0.55, 0.35, 0.2] as const;
    const speedMap = [0, 0, 0, 0] as const;


    const propsLocal = {
      ...props,
      img: sprites.sprite.img,
      layer: tanksLayer,
      name: 'enemy',
      framesSet: enemyIndexFramesSets[enemyIndex - 1][props.lvl]['down'],
     // userIndex: props.userIndex ?? 1,
      collidable: true,
      xi: initIndexPosition[props.spawnPosition - 1][0],
      yi: initIndexPosition[props.spawnPosition - 1][1],
      speed: speedMap[enemyIndex - 1],
      lvl: props.lvl
    }

    super(propsLocal);

    this.index = enemyIndex;
    this.userIndexFramesSets = enemyIndexFramesSets[enemyIndex - 1];


    this.initIndexPosition = initIndexPosition;

  }

  emit() {
    super.emit();


    return this;
  }
}