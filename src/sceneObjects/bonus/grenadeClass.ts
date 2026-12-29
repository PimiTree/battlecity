import {BonusSceneObjectClass, type BonusSceneObjectClassProps} from "./bonusClass.ts";

import type {UserTankSceneObjectClass} from "../tanks/userClass.ts";
import type {EnemyTankSceneObjectClass} from "../tanks/enemyClass.ts";
import {tankRegistry} from "../objectRegistry.ts";



type  GrenadeBonusSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class GrenadeBonusSceneObjectClass extends BonusSceneObjectClass {
  constructor(props: GrenadeBonusSceneObjectClassProps) {
    const localProps: BonusSceneObjectClassProps = {
      ...props,
      type: 'grenade',
      cb(source: UserTankSceneObjectClass | EnemyTankSceneObjectClass) {
        tankRegistry.forEach((tank) => {
          if (
            source.constructor.name === 'UserTankSceneObjectClass'
            && tank.constructor.name === 'EnemyTankSceneObjectClass'
          ) {
            tank.lvl = 1;
            tank.destroy();
          }

          if (
            source.constructor.name === 'EnemyTankSceneObjectClass'
            && tank.constructor.name === 'UserTankSceneObjectClass'
          ) {
            tank.lvl = 1;
            tank.destroy();
          }
        })
       
        //source.freeze();
      } 
    } 

    super(localProps);
  }
}