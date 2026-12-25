import {MovableSceneObjectClass} from "../core.ts";
import type {
  BulletClassProps,
  Frames,
} from "../../types/types.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {sprites} from "../../loader/assets.ts";
import {boomLayer} from "../../layers/layers.ts";
import {TankSceneObjectClass} from "../tanks/tankClass.ts";
import {BoomSceneObjectClass} from "../boom/boomClass.ts";
import {WaterSceneObjectClass} from "../terrain/waterClass.ts";
import {bulletRegistry} from "../objectRegistry.ts";

export class BulletSceneObjectClass extends MovableSceneObjectClass {
  source: TankSceneObjectClass;
  framesSets: Frames;

  constructor(props: BulletClassProps) {
    const framesSets = {
      top: [sprites16.bullet[0]],
      right: [sprites16.bullet[1]],
      down: [sprites16.bullet[2]],
      left: [sprites16.bullet[3]],
    }
    
    const localProps = {
      ...props,
      img: sprites.sprite.img,
      framesSet: framesSets[props.source.moveDirection],
      layer: boomLayer,
      wi: 4,
      hi: 4,
      boxHighlight: true,
      speed: props.speed,
      isMoving: true,
      destroyOnCollision: true,
    }
    
    super(localProps);

    this.framesSets = framesSets;
    this.source = props.source;
    this.collisionException.add(this.source);
    this.collisionExceptionClass.add(WaterSceneObjectClass);
    this.source.collisionException.add(this);
    
    this.registry = bulletRegistry;

    this.isBulletCollidable = true;
    this.isTankCollidable = true;
  }
  sideCorrectionMap = {
    top: () => {
      return [this.source.xi + this.source.dx + this.source.wi/2 - this.wi/2, this.source.yi + this.source.dy - this.hi];
    },
    left: () => {
      return [this.source.xi + this.source.dx - this.wi, this.source.yi + this.source.dy + this.source.hi/2 - this.hi/2];
    },
    right: () => {
      return [this.source.xi + this.source.dx + this.source.wi, this.source.yi + this.source.dy + this.source.hi/2 - this.hi/2];
    },
    down: () => {
      return [this.source.xi + this.source.dx + this.source.wi/2 - this.wi/2, this.source.yi + this.source.dy + this.source.hi];
    }
  }

  emit(xi?: number, yi?: number) {
    this.moveDirection = this.source.moveDirection;
    this.xi = xi ?? this.sideCorrectionMap[this.moveDirection]()[0];
    this.yi = yi ?? this.sideCorrectionMap[this.moveDirection]()[1];
    this.framesSet = this.framesSets[this.moveDirection];
    this.source.bulletCount = 1;

    super.emit();

    return this;
  }

  destroy() {
    super.destroy();
    this.source.bulletCount = 0;

    new BoomSceneObjectClass({
      xi: this.xi + this.dx - 8,
      yi: this.yi + this.dy - 8,
      type: 'small'
    }).emit();
    
    if (this.lastCollisionObject instanceof TankSceneObjectClass) {
      this.lastCollisionObject.destroy();
    }
    
    requestAnimationFrame(() => {
      this.dx = 0;
      this.dy = 0;
      this.lastCollisionObject = null;
    })
  }
}


