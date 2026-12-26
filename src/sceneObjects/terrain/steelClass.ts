import {SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {lowerTerrain} from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {brickSteelRegistry} from "../objectRegistry.ts";
import type {MoveDirection} from "../../types/types.ts";
import type {BulletSceneObjectClass} from "../bullet/bulletClass.ts";



type SteelSceneObjectClassProps = {
  xi: number;
  yi: number;
  type: MoveDirection | 'full';
}

export class SteelSceneObjectClass extends SceneObjectClass {
  damageShift = 8;
  cutShift = 8;
  partsMap: Record<SteelSceneObjectClassProps['type'], () => void> = {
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
  };
  type: MoveDirection | 'full';
  constructor(props: SteelSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: lowerTerrain,
      xi: props.xi,
      yi: props.yi,
      framesSet: [sprites16.steel()[0]],
      wi: 16,
      hi: 16
    }

    super(localProps);

    this.registry = brickSteelRegistry;

    this.boxHighlight = true;
    this.type = props.type;
    this.partsMap[this.type]();
  }



  destroy(caller?: BulletSceneObjectClass) {
    if (
      caller === undefined
      || (
        caller.constructor.name === 'BulletSceneObjectClass'
        && caller.source.lvl !== 4
        || caller.source.constructor.name === 'EnemyTankSceneObjectClass'
      )
    ) {
      return;
    }

    if (
      caller.constructor.name !== 'BulletSceneObjectClass'
    ) {
      super.destroy();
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