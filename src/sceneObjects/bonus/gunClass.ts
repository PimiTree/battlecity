import {BonusSceneObjectClass, type BonusSceneObjectClassProps} from "./bonusClass.ts";
import type {UserTankSceneObjectClass} from "../tanks/userClass.ts";
import type {EnemyTankSceneObjectClass} from "../tanks/enemyClass.ts";



type  GunBonusSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class  GunBonusSceneObjectClass extends BonusSceneObjectClass {
  constructor(props: GunBonusSceneObjectClassProps) {
    const localProps: BonusSceneObjectClassProps = {
      ...props,
      type: 'gun',
      cb(source: UserTankSceneObjectClass | EnemyTankSceneObjectClass) {
        source.lvlUp();
        source.lvlUp();
        source.applyLVL();
        
        if (source.constructor.name === 'EnemyTankSceneObjectClass') {
          source.steelBlockDestroyAllowed = true;
        }
      } 
    } 

    super(localProps);
  }
}