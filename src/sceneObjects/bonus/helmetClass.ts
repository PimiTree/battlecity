import {BonusSceneObjectClass, type BonusSceneObjectClassProps} from "./bonusClass.ts";
import {TankSceneObjectClass} from "../tanks/tankClass.ts";



type  HelmetBonusSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class HelmetBonusSceneObjectClass extends BonusSceneObjectClass {
  constructor(props: HelmetBonusSceneObjectClassProps) {
    const localProps: BonusSceneObjectClassProps = {
      ...props,
      type: 'helmet',
      cb(source: TankSceneObjectClass) {
        source.shieldClass.emit();
      } 
    } 

    super(localProps);
  }
}