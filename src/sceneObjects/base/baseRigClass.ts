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
  timeout?: number;
  rigSceneObjects: (SteelSceneObjectClass | BrickSceneObjectClass)[] = [];
  material: Material;
  materialMap = {
    brick: BrickSceneObjectClass,
    steel: SteelSceneObjectClass
  }

  private rafId?: number;

  constructor(props: BaseRigSceneObjectClassProps) {
    this.material = props.material;
  }

  protectBase() {
    clearTimeout(this.timeout);
    
    this.setMaterial('steel')
    this.timeout = setTimeout(() => {
       this.flickering('brick');
    }, 7000)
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
    const terrainSeq = [
      [11,25],
      [11,24],
      [11,23],
      [12,23],
      [13,23],
      [14,23],
      [14,24],
      [14,25]
    ];
    
    this.rigSceneObjects = terrainSeq.map((point) => {
      return new this.materialMap[this.material]({
        xi: sceneState.tPixelSize * point[0],
        yi: sceneState.tPixelSize * point[1],
        type: 'topLeft'
      }).emit() 
    });
    
    return this;
  }

  private destroyParts() {
    this.rigSceneObjects.forEach((obj) => {
       obj.objectDestroy();
    })
  }

  destroy() {
    this.stopFlickering();
    this.destroyParts();
  }
}