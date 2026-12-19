interface SceneObject {
  ts: number;
  frame: number;
  lasts: number;
  maxFrame: number;
}


export const frameCounter = (
  obj: SceneObject, 
  ts: number,
  countIf: boolean = true
) => {
  if (!countIf || (ts - obj.ts) < obj.lasts) return;

  obj.frame = obj.frame + 1 > obj.maxFrame
    ? 0
    : obj.frame + 1
  obj.ts = ts;
}