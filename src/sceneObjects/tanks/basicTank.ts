import {tankRenderFactory, tankStateFactory} from "./tanksState.ts";
import {getTank} from "../assetMapping.ts";




const basicTankFrameSets ={
  1: getTank('silver', 4),
  2: getTank('yellow', 4),
  3: getTank('green', 4),
  4: getTank('red', 4),
}

const fastTankFrameSets ={
  1: getTank('silver', 5),
  2: getTank('yellow', 5),
  3: getTank('green', 5),
  4: getTank('red', 5),
}

const powerTankFrameSets ={
  1: getTank('silver', 6),
  2: getTank('yellow', 6),
  3: getTank('green', 6),
  4: getTank('red', 6),
}

export const armoredTankFrameSets ={
  1: getTank('silver', 7),
  2: getTank('yellow', 7),
  3: getTank('green', 7),
  4: getTank('red', 7),
}

export const basicTank1 = tankRenderFactory()
  .bind(tankStateFactory(
    50, 125, basicTankFrameSets, 1, 4, 'top', // true
  ))
export const basicTank2 = tankRenderFactory()
  .bind(tankStateFactory(
    150, 125, basicTankFrameSets, 1, 4, 'down', true
  ))
export const basicTank3 = tankRenderFactory()
  .bind(tankStateFactory(
    250, 125, basicTankFrameSets, 1, 4, 'left', true
  ))
export const basicTank4 = tankRenderFactory()
  .bind(tankStateFactory(
    350, 125, basicTankFrameSets,1, 4, 'right', true
  ))