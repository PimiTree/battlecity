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
    top: () => this.cut('top', this.cutShift),
    right: () => this.cut('right', this.cutShift),
    down: () => this.cut('down', this.cutShift),
    left: () => this.cut('left', this.cutShift),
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
      framesSet: props.framesSet
    }

    super(localProps);

    this.damageShift = props.damageShift
    this.type = props.type;
    this.partsMap[this.type]();
    //this.boxHighlight = true;
  }

  // cut off a part of the terrain, `side` is the side which stays. Shift is in sprite px
  cut(side: MoveDirection, shift: number) {
    const isHorizontal = side === 'left' || side === 'right';

    this.framesSet.forEach((asset) => {
      if (isHorizontal) {
        // render size is reduced in the same proportion as the sprite cut
        asset.w *= (asset.wi - shift) / asset.wi;
        asset.wi -= shift;
        if (side === 'right') asset.point[0] += shift;
      } else {
        asset.h *= (asset.hi - shift) / asset.hi;
        asset.hi -= shift;
        if (side === 'down') asset.point[1] += shift;
      }
    });

    const {w, h} = this.framesSet[0];
    if (side === 'right') this.dx += this.w - w;
    if (side === 'down') this.dy += this.h - h;
    this.w = w;
    this.h = h;
  }

  // returns false if there is nothing left to cut
  damage(direction: MoveDirection) {
    const {wi, hi} = this.framesSet[0];
    const size = direction === 'left' || direction === 'right' ? wi : hi;
    if (size <= this.damageShift) return false;

    this.cut(direction, this.damageShift);
    return true;
  }

  destroy(caller?: MovableSceneObjectClass) {
    if (
      caller === undefined
      || caller?.constructor.name !== 'BulletSceneObjectClass'
    ) {

      super.destroy();
      return;
    }

    if (this.damage(caller.moveDirection)) return;

    super.destroy();
  }

  objectDestroy() {
    super.destroy();
  }
}