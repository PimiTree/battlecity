import {MovableSceneObjectClass, SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {brickSteelRegistry} from "../objectRegistry.ts";
import type {MoveDirection} from "../../types/types.ts";



type BrickSceneObjectClassProps = {
  xi: number;
  yi: number;
  type: MoveDirection | 'full' | 'downRight' | 'downLeft' | 'topRight' | 'topLeft';
}

export class BrickSceneObjectClass extends SceneObjectClass {
  damageShift = 4;
  cutShift = 8;
  partsMap: Record<BrickSceneObjectClassProps['type'], () => void> = {
    full: () =>{},
    top: () => {
      this.hi -= this.cutShift;
    },
    right: () => {
      this.framesSet[0][0] += this.cutShift;
      this.dx += this.cutShift;
      this.wi -= this.cutShift;
    },
    down: () => {
      this.framesSet[0][1] += this.cutShift;
      this.dy += this.cutShift;
      this.hi -= this.cutShift;
    },
    left: () => {
      this.wi -= this.cutShift;
    },
    downRight: () => {
      this.partsMap.down();
      this.partsMap.right();
    },
    downLeft: () => {
      this.partsMap.down();
      this.partsMap.left();
    },
    topRight: () => {
      this.partsMap.top();
      this.partsMap.right();
    },
    topLeft: () => {
      this.partsMap.top();
      this.partsMap.left();
    }
  };
  type: BrickSceneObjectClassProps['type'];
  
  constructor(props: BrickSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: [sprites16.brick()[0]],
      wi: 16,
      hi: 16
    }

    super(localProps);
    
    this.registry = brickSteelRegistry;
    
    this.boxHighlight = true;
    this.type = props.type;
    this.partsMap[this.type]();
  }
  
  
  
  destroy(caller?: MovableSceneObjectClass) {
    if (
      caller === undefined
      || caller?.constructor.name !== 'BulletSceneObjectClass'
    ) {

      super.destroy();
      return;
    }
    
    const direction = caller.moveDirection;
    
    if (direction === 'top' && this.hi > this.damageShift) {
      this.hi -= this.damageShift;
      return
    }

    if (direction === 'left' && this.wi > this.damageShift) {
      this.wi -= this.damageShift;
      return
    }

    if (direction === 'right' && this.wi > this.damageShift) {
      this.framesSet[0][0] += this.damageShift;
      this.dx += this.damageShift;
      this.wi -= this.damageShift;
      return
    }

    if (direction === 'down' && this.hi > this.damageShift) {
      this.framesSet[0][1] += this.damageShift;
      this.dy += this.damageShift;
      this.hi -= this.damageShift;
      return
    }

    super.destroy();
  }
}