import {TankSceneObjectClass} from "./tankClass.ts";
import type {LVL, MoveDirection, TankFramesSet} from "../../types/types.ts";

import {getTank} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {sprites} from "../../loader/assets.ts";
import {tanksLayer} from "../../layers/layers.ts";
import {SceneObjectClass} from "../core.ts";
import {GunBonusSceneObjectClass} from "../bonus/gunClass.ts";
import {Bonus} from "../bonus/Bonus.ts";



type EnemyTankClassProps = {
  index: 1 | 2 | 3 | 4;
  spawnPosition: 1 | 2 | 3;
  lvl: LVL;
  bonusTank?: boolean;
  boxHighlight?: boolean;
}




export class EnemyTankSceneObjectClass extends TankSceneObjectClass {
  index: EnemyTankClassProps['index'];
  userIndexFramesSets: TankFramesSet;
  speedMap: readonly [number,number,number,number];
  initIndexPosition: readonly [
    readonly [number, number],
    readonly [number, number],
    readonly [number, number],
  ];
  bonusTank: boolean;
  enemyIndexFramesSets;
  bonusTankFramesSet;
  interval?: number;
  lastBonusSkinUpdate = 0;
  stepTs = 0;
  movingStep: {
    lasts: number;
    direction: MoveDirection;
  } = this.generateStep();
  fireChance = 0.994;


  constructor(props: EnemyTankClassProps) {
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

    const initIndexPosition = [
      [0,0],
      [sceneState.tPixelSize * 12, 0],
      [sceneState.tPixelSize * 24, 0]
    ] as [
      readonly [number, number],
      readonly [number, number],
      readonly [number, number],
    ];

    const speedMap = [0.20, 0.40, 0.25, 0.15] as const;

    const localFramesSet = props.bonusTank ?  bonusTankFramesSet : enemyIndexFramesSets;
    const propsLocal = {
      ...props,
      img: sprites.sprite.img,
      layer: tanksLayer,
      framesSet: localFramesSet[enemyIndex - 1][props.lvl]['down'],
     // userIndex: props.userIndex ?? 1,
      xi: initIndexPosition[props.spawnPosition - 1][0],
      yi: initIndexPosition[props.spawnPosition - 1][1],
      speed: speedMap[enemyIndex - 1],
      lvl: props.lvl,
    }

    super(propsLocal);

    this.index = enemyIndex;
    this.speedMap = speedMap;
    this.enemyIndexFramesSets = enemyIndexFramesSets;
    this.bonusTankFramesSet = bonusTankFramesSet;
    this.bonusTank = props.bonusTank ?? false;
    this.userIndexFramesSets = localFramesSet[enemyIndex - 1];
    
    this.initIndexPosition = initIndexPosition;
    this.moveDirection = this.movingStep.direction;
    this.isMoving = true;
  }

  destroy(sceneObject?: SceneObjectClass) {
    this.lvl -= 1;

    if (this.lvl < 1) {
      super.destroy(sceneObject);

      clearInterval(this.interval);
      return;
    }

    this.bonusTankHitServe();

    //@ts-ignore
    this.framesSet = this.userIndexFramesSets[this.lvl][this.moveDirection];
  }

  bonusTankHitServe() {
    if (this.bonusTank) {
      const bonusClass=Bonus[Math.round(Math.random() * (Bonus.length - 1))];
      new bonusClass({
        xi: sceneState.tPixelSize * Math.round(Math.random() * (sceneState.tCount - 2)),
        yi: sceneState.tPixelSize * Math.round(Math.random() * (sceneState.tCount - 2)),
      }).emit()
      
      if (Math.random() < 0.9) {
        this.bonusTank = false;

        //@ts-ignore I hate this TS behavior of TS - substraction from LVL type gives number type
        this.framesSet = this.enemyIndexFramesSets[this.index - 1][this.lvl][this.moveDirection];
        this.userIndexFramesSets = this.enemyIndexFramesSets[this.index - 1];
      }
      return;
    }
  }

  emit() {
    this.stepTs = sceneState.ts;

    super.emit();
    this.armorTankPassivePerk();

    return this;
  }

  armorTankPassivePerk() {
    if (this.index === 4) {
      this.interval = setInterval(() => {
        if (this.lvl === 4) return;
        this.lvl += 1;
        //@ts-ignore
        this.framesSet = this.userIndexFramesSets[this.lvl][this.moveDirection];
      }, 3000)
    }
  }

  freeze() {
    clearTimeout(this.freezeTimeout);

    this.speed = 0;
    this.noFire = true;
    this.maxFrame = 0;
    this.movingStep.lasts = Infinity;
    
    this.freezeTimeout = setTimeout(() => {
      this.movingStep.lasts = 0;
      this.noFire = false;
      this.speed = this.speedMap[this.index - 1];
      this.maxFrame = 1;
    }, 3000)
  }
  
  applyLVL() {
    this.framesSet = this.userIndexFramesSets[this.lvl][this.moveDirection];
  }


  AI(ts: number) {
    if (ts - this.stepTs > this.movingStep.lasts) {
      this.movingStep = this.generateStep();
      this.moveDirection = this.movingStep.direction;
      this.stepTs = ts;
      this.framesSet =this.userIndexFramesSets[this.lvl][this.moveDirection];
    }
  }

  bonusTankServe(ts: number) {
    if (this.bonusTank && ts - this.lastBonusSkinUpdate > this.lasts + 100) {
      const silver = this.enemyIndexFramesSets[this.index - 1][1][this.moveDirection];
      const bonus = this.bonusTankFramesSet[this.index - 1][1][this.moveDirection];

      this.userIndexFramesSets = this.framesSet === bonus ? this.enemyIndexFramesSets[this.index - 1] : this.bonusTankFramesSet[this.index - 1]
      this.framesSet = this.framesSet === bonus ? silver : bonus;

      this.lastBonusSkinUpdate = ts;
    }
  }


  fire() {
    if (Math.random() > this.fireChance) {
      super.fire();
    }
  }

  renderFn(ctx: CanvasRenderingContext2D, ts: number) {
    this.AI(ts);
    this.bonusTankServe(ts);
    this.fire();
    super.renderFn(ctx, ts);
  }

  generateStep():{
    lasts: number;
    direction: MoveDirection;
  } {
    const directionRandom = Math.random();
    return {
      lasts:  Math.random() * 2000,
      direction: directionRandom < 0.25
        ? 'top'
        : directionRandom >= 0.25 && directionRandom < 0.5
          ? 'right'
          : directionRandom >= 0.5 && directionRandom < 0.75
            ? 'down'
            : 'left'
    }
  }
}