import {bgRender} from "./bg.ts";
import {textRender} from "./text.ts";
import {FPS} from "../engine/loop/fpsIndicator.ts";
import {testTexture} from "./testTexture.ts";


export const service = [
  FPS,
];
export const bg = [
  bgRender,
];
export const top = [
  // textRender,
  testTexture,
];

export const layers = [
  service,
  bg,
  top
]