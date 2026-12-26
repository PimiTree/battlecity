import {BrickSceneObjectClass} from "../terrain/brickClass.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {SteelSceneObjectClass} from "../terrain/steelClass.ts";



type Material = 'brick' | 'steel';

type BaseRigSceneObjectClassProps = {
  material: Material;
}

// 1600 + 1600 + 1800 = 5000 ms
const FLICKER_STEPS = [
  {until: 1600, interval: 400},
  {until: 3200, interval: 200},
  {until: 5000, interval: 100},
];
const FLICKER_DURATION = 5000;

export class BaseRigSceneObjectClass {
  topLeft?: SteelSceneObjectClass | BrickSceneObjectClass;
  topRight?: SteelSceneObjectClass | BrickSceneObjectClass;
  left?: SteelSceneObjectClass | BrickSceneObjectClass;
  right?: SteelSceneObjectClass | BrickSceneObjectClass;
  material: Material;
  materialMap = {
    brick: BrickSceneObjectClass,
    steel: SteelSceneObjectClass
  }

  private rafId?: number;

  constructor(props: BaseRigSceneObjectClassProps) {
    this.material = props.material;
  }

  flickering(endMaterial: Material = this.material) {
    this.stopFlickering();

    let startTs: number | undefined;
    let nextSwapAt = this.getFlickerInterval(0);

    const tick = (ts: number) => {
      startTs ??= ts;
      const elapsed = ts - startTs;

      if (elapsed >= FLICKER_DURATION) {
        this.rafId = undefined;
        this.setMaterial(endMaterial);
        return;
      }

      if (elapsed >= nextSwapAt) {
        this.setMaterial(this.material === 'brick' ? 'steel' : 'brick');
        nextSwapAt += this.getFlickerInterval(nextSwapAt);
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private getFlickerInterval(elapsed: number) {
    return FLICKER_STEPS.find(({until}) => elapsed < until)?.interval ?? 100;
  }

  private setMaterial(material: Material) {
    if (this.material === material) return;

    this.destroyParts();
    this.material = material;
    this.emit();
  }

  private stopFlickering() {
    if (this.rafId === undefined) return;

    cancelAnimationFrame(this.rafId);
    this.rafId = undefined;
  }

  emit() {
    this.topLeft = new this.materialMap[this.material]({
      xi: sceneState.tPixelSize * 5.5,
      yi: sceneState.tPixelSize * 11,
      type: 'down'
    }).emit();

    this.topRight = new this.materialMap[this.material]({
      xi: sceneState.tPixelSize * 6.5,
      yi: sceneState.tPixelSize * 11,
      type: 'down'
    }).emit();

    this.left = new this.materialMap[this.material]({
      xi: sceneState.tPixelSize * 7,
      yi: sceneState.tPixelSize * 12,
      type: 'left'
    }).emit();

    this.right = new this.materialMap[this.material]({
      xi: sceneState.tPixelSize * 5,
      yi: sceneState.tPixelSize * 12,
      type: 'right'
    }).emit();

    return this;
  }

  private destroyParts() {
    this.right?.destroy();
    this.left?.destroy();
    this.topRight?.destroy();
    this.topLeft?.destroy();
  }

  destroy() {
    this.stopFlickering();
    this.destroyParts();
  }
}