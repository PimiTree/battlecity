import {BonusSceneObjectClass, type BonusSceneObjectClassProps} from "./bonusClass.ts";
import type {UserTankSceneObjectClass} from "../tanks/userClass.ts";
import type {EnemyTankSceneObjectClass} from "../tanks/enemyClass.ts";



type  TankBonusSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class  TankBonusSceneObjectClass extends BonusSceneObjectClass {
  constructor(props: TankBonusSceneObjectClassProps) {
    const localProps: BonusSceneObjectClassProps = {
      ...props,
      type: 'tank',
      cb(source: UserTankSceneObjectClass | EnemyTankSceneObjectClass) {
        
      } 
    } 

    super(localProps);
  }
}