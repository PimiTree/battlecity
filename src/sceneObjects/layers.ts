import {bgRender} from "./bg.ts";

import {FPS} from "../engine/loop/fpsIndicator.ts";
import {user1} from "./tanks/user.ts";
import {basicTank1, basicTank2, basicTank3, basicTank4} from "./tanks/basicTank.ts";


export const service = [
  FPS,
];
export const bg = [
  bgRender,
];
export const top = [
  user1
];

export const layers = [
  service,
  bg,
  top
]