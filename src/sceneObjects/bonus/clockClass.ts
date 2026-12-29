import {BonusSceneObjectClass, type BonusSceneObjectClassProps} from "./bonusClass.ts";

import type {UserTankSceneObjectClass} from "../tanks/userClass.ts";
import type {EnemyTankSceneObjectClass} from "../tanks/enemyClass.ts";
import {tankRegistry} from "../objectRegistry.ts";



type  ClockBonusSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class ClockBonusSceneObjectClass extends BonusSceneObjectClass {
  constructor(props: ClockBonusSceneObjectClassProps) {
    const localProps: BonusSceneObjectClassProps = {
      ...props,
      type: 'clock',
      cb(source: UserTankSceneObjectClass | EnemyTankSceneObjectClass) {
        tankRegistry.forEach((tank) => {
          if (
            source.constructor.name === 'UserTankSceneObjectClass'
            && tank.constructor.name === 'EnemyTankSceneObjectClass'
          ) {
            tank.freeze();
          }

          if (
            source.constructor.name === 'EnemyTankSceneObjectClass'
            && tank.constructor.name === 'UserTankSceneObjectClass'
          ) {
            tank.freeze();
          }
        })
       
        //source.freeze();
      } 
    } 

    super(localProps);
  }
}