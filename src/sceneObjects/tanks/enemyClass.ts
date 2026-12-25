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
  bonusTank?: boolean;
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
  bonusTank: boolean;
  enemyIndexFramesSets;
  bonusTankFramesSet;
  lastBonusSkinUpdate = 0;


  constructor(props: UserTankClassProps) {
    const enemyIndex = props.index ?? 1;
    const enemyIndexFramesSets = [
      {
        1: getTank('silver', 4),
        2: getTank('yellow', 4),
        3: getTank('green', 4),
        4: getTank('silver', 4),
      },
      {
        1: getTank('silver', 5),
        2: getTank('yellow', 5),
        3: getTank('green', 5),
        4: getTank('silver', 5),
      },
      {
        1: getTank('silver', 6),
        2: getTank('yellow', 6),
        3: getTank('green', 6),
        4: getTank('silver', 6),
      },
      {
        1: getTank('silver', 7),
        2: getTank('yellow', 7),
        3: getTank('green', 7),
        4: getTank('silver', 7),
      }
    ] as const;

    const bonusTankFramesSet = [
      {
        1: getTank('red', 4),
        2: getTank('red', 4),
        3: getTank('red', 4),
        4: getTank('red', 4),
      },
      {
        1: getTank('red', 5),
        2: getTank('red', 5),
        3: getTank('red', 5),
        4: getTank('red', 5),
      },
      {
        1: getTank('red', 6),
        2: getTank('red', 6),
        3: getTank('red', 6),
        4: getTank('red', 6),
      },
      {
        1: getTank('red', 7),
        2: getTank('red', 7),
        3: getTank('red', 7),
        4: getTank('red', 7),
      }
    ]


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

    const localFramesSet = props.bonusTank ?  bonusTankFramesSet : enemyIndexFramesSets;
    const propsLocal = {
      ...props,
      img: sprites.sprite.img,
      layer: tanksLayer,
      name: 'enemy',
      framesSet: localFramesSet[enemyIndex - 1][props.lvl]['down'],
     // userIndex: props.userIndex ?? 1,
      collidable: true,
      xi: initIndexPosition[props.spawnPosition - 1][0],
      yi: initIndexPosition[props.spawnPosition - 1][1],
      speed: speedMap[enemyIndex - 1],
      lvl: props.lvl,
    }

    super(propsLocal);

    this.index = enemyIndex;
    this.enemyIndexFramesSets = enemyIndexFramesSets;
    this.bonusTankFramesSet = bonusTankFramesSet;
    this.bonusTank = props.bonusTank ?? false;
    this.userIndexFramesSets = localFramesSet[enemyIndex - 1];

    this.initIndexPosition = initIndexPosition;
    this.moveDirection = 'down';
  }

  destroy() {

    this.lvl -= 1;

    if (this.lvl < 1) {
      super.destroy();
      return;
    }

    if (this.bonusTank) return;

    // TODO: remove ts-ignore
    //@ts-ignore
    this.framesSet = this.userIndexFramesSets[this.lvl][this.moveDirection];
  }

  renderFn(ctx: CanvasRenderingContext2D, ts: number) {
    if (this.bonusTank && ts - this.lastBonusSkinUpdate > this.lasts + 100) {
      const silver = this.enemyIndexFramesSets[this.index - 1][1][this.moveDirection];
      const bonus = this.bonusTankFramesSet[this.index - 1][1][this.moveDirection];

      this.framesSet = this.framesSet === bonus ? silver : bonus;

      this.lastBonusSkinUpdate = ts;
    }

    super.renderFn(ctx, ts);
  }

  emit() {
    if (this.index === 4) this.name = 'special-enemy';

    super.emit();


    return this;
  }
}