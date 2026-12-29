import {BonusSceneObjectClass, type BonusSceneObjectClassProps} from "./bonusClass.ts";
import {sceneState} from "../../scene/sceneState.ts";



type  ShovelBonusSceneObjectClassProps = {
  xi: number;
  yi: number;
}

export class ShovelBonusSceneObjectClass extends BonusSceneObjectClass {
  constructor(props: ShovelBonusSceneObjectClassProps) {
    const localProps: BonusSceneObjectClassProps = {
      ...props,
      type: 'shovel',
      cb(_) {
        sceneState.base?.protectBase();
      } 
    } 

    super(localProps);
  }
}