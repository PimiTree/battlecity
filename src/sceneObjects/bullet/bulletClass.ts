import type {TankSceneObjectClass} from "../tanks/tankClass.ts";
import type {
  BulletClassProps,
  Frames,
} from "../../types/types.ts";

import {sprites16} from "../../loader/assetMapping.ts";
import {sprites} from "../../loader/assets.ts";
import {boomLayer} from "../../layers/layers.ts";
import {bulletRegistry} from "../objectRegistry.ts";

import {BoomSceneObjectClass} from "../boom/boomClass.ts";
import {MovableSceneObjectClass, type SceneObjectClass} from "../core.ts";


export class BulletSceneObjectClass extends MovableSceneObjectClass {
  source: TankSceneObjectClass;
  framesSets: Frames;

  constructor(props: BulletClassProps) {
    
    const bullet = sprites16.bullet();
    const framesSets = {
      top: [bullet[0]],
      right: [bullet[1]],
      down: [bullet[2]],
      left: [bullet[3]],
    }
    
    // box is a square with the bullet length as a side, so it is the same for every direction
    const boxSize = Math.max(bullet[0].w, bullet[0].h);

    const localProps = {
      ...props,
      img: sprites.sprite.img,
      framesSet: framesSets[props.source.moveDirection],
      layer: boomLayer,
      w: boxSize,
      h: boxSize,
      boxHighlight: true,
      speed: props.speed,
      isMoving: true,
      destroyOnCollision: true,
    }
    
    super(localProps);

    this.framesSets = framesSets;
    this.source = props.source;
    this.collisionException.add(this.source);
    this.source.collisionException.add(this);
    
    this.registry = bulletRegistry;

    this.isBulletCollidable = true;
    this.isTankCollidable = true;
    this.isBrickCollidable = true;
    this.isBaseCollidable = true;
  }
  sideCorrectionMap = {
    top: () => {
      return [this.source.xi + this.source.dx + this.source.w/2 - this.w/2, this.source.yi + this.source.dy - this.h];
    },
    left: () => {
      return [this.source.xi + this.source.dx - this.w, this.source.yi + this.source.dy + this.source.h/2 - this.h/2];
    },
    right: () => {
      return [this.source.xi + this.source.dx + this.source.w, this.source.yi + this.source.dy + this.source.h/2 - this.h/2];
    },
    down: () => {
      return [this.source.xi + this.source.dx + this.source.w/2 - this.w/2, this.source.yi + this.source.dy + this.source.h];
    }
  }

  emit(xi?: number, yi?: number) {
    this.moveDirection = this.source.moveDirection;
    this.xi = xi ?? this.sideCorrectionMap[this.moveDirection]()[0];
    this.yi = yi ?? this.sideCorrectionMap[this.moveDirection]()[1];
    this.framesSet = this.framesSets[this.moveDirection];
    this.source.bulletCount += 1;

    super.emit();

    return this;
  }
  
  collisionFn() {
    super.collisionFn();

    this.lastCollisionObject.forEach((objectState) => {
      if (
        objectState.constructor.name === 'BaseSceneObjectClass'
      ) {
        objectState.destroy();
      }

      if (
        !(objectState as TankSceneObjectClass).isShielded &&
        (objectState.constructor.name === 'UserTankSceneObjectClass'
        || objectState.constructor.name === 'EnemyTankSceneObjectClass')
      ) {
        objectState.destroy();
      }

      if (
        objectState.constructor.name === 'BrickSceneObjectClass'
        ||objectState.constructor.name === 'SteelSceneObjectClass'
      ) {
        objectState.destroy(this);
      }
    })

    if (this.lastCollisionObject.size > 0) this.destroy();
  }

  destroy(sceneObject?: SceneObjectClass) {
    super.destroy(sceneObject);
    this.source.bulletCount -= 1;

    new BoomSceneObjectClass({
      xi: this.xi + this.dx + this.w / 2 - 8,
      yi: this.yi + this.dy + this.h / 2 - 8,
      type: 'small'
    }).emit();
    
    requestAnimationFrame(() => {
      this.dx = 0;
      this.dy = 0;
    })
  }
}


