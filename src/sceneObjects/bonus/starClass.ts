import {BonusSceneObjectClass, type BonusSceneObjectClassProps} from "./bonusClass.ts";
import type {UserTankSceneObjectClass} from "../tanks/userClass.ts";
import type {EnemyTankSceneObjectClass} from "../tanks/enemyClass.ts";



type  StarBonusSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class  StarBonusSceneObjectClass extends BonusSceneObjectClass {
  constructor(props: StarBonusSceneObjectClassProps) {
    const localProps: BonusSceneObjectClassProps = {
      ...props,
      type: 'star',
      cb(source: UserTankSceneObjectClass | EnemyTankSceneObjectClass) {
        source.lvlUp();
        source.applyLVL();
      } 
    } 

    super(localProps);
  }
}