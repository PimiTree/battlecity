import type {Asset, MoveDirection} from "../../types/types.ts";
import {MovableSceneObjectClass, SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import type {RenderFn} from "../../engine/types/types.ts";



type BasicTerrainSceneObjectClassProps = {
  damageShift: number;
  framesSet: Asset[];
  xi: number;
  yi: number;
  type: MoveDirection | 'full' | 'downRight' | 'downLeft' | 'topRight' | 'topLeft';
  layer: RenderFn[]
}

export class BasicTerrainSceneObjectClass extends SceneObjectClass {
  damageShift: number;
  cutShift = 8;
  type: BasicTerrainSceneObjectClassProps['type'];
  partsMap: Record<BasicTerrainSceneObjectClass['type'], () => void> = {
    full: () =>{},
    top: () => {
      this.hi -= this.cutShift;
    },
    right: () => {
      this.framesSet[0].point[0] += this.cutShift;
      this.dx += this.cutShift;
      this.wi -= this.cutShift;
    },
    down: () => {
      this.framesSet[0].point[1] += this.cutShift;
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

  constructor(props: BasicTerrainSceneObjectClassProps) {
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      layer: props.layer,
      xi: props.xi,
      yi: props.yi,
      framesSet: props.framesSet,
      // terrain is cut by changing its own wi/hi
      useClassSize: true,
      wi: 16,
      hi: 16
    }

    super(localProps);

    this.damageShift = props.damageShift
    this.type = props.type;
    this.partsMap[this.type]();
    //this.boxHighlight = true;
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
      this.framesSet[0].point[0] += this.damageShift;
      this.dx += this.damageShift;
      this.wi -= this.damageShift;
      return
    }

    if (direction === 'down' && this.hi > this.damageShift) {
      this.framesSet[0].point[1] += this.damageShift;
      this.dy += this.damageShift;
      this.hi -= this.damageShift;
      return
    }

    super.destroy();
  }

  objectDestroy() {
    super.destroy();
  }
}