import type {RenderFn} from "../engine/types/types.ts";
import type {SceneObject} from "../types/types.ts";


export const frameCounter = (
  obj: SceneObject<any>,
  ts: number,
  countIf: boolean = true
) => {
  if (!countIf || (ts - obj.ts) < obj.lasts) return;

  obj.frame = obj.frame + 1 > obj.maxFrame
    ? 0
    : obj.frame + 1
  obj.ts = ts;
}

export const filterLayer = (
  layer: RenderFn[],
  renderFn: RenderFn
) => {
  const bulletsLocal = layer.filter((fn) => fn !== renderFn);
  layer.length = 0;
  layer.push(...bulletsLocal);
}

export const setObjectToLayer = (
  sceneObject: SceneObject<any>,
  layer: RenderFn[]
) => {
  if (sceneObject.boundRenderFn === null) sceneObject.boundRenderFn = sceneObject.renderFn.bind(sceneObject);
  layer.push(sceneObject.boundRenderFn);
}