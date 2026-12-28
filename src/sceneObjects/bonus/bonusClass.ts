import {MovableSceneObjectClass, SceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {bonusLayer, } from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";



type BonusSceneObjectClassProps = {
  type: 
    | 'helmet'  | 'clock'
    | 'shovel'  | 'star'
    | 'grenade' | 'tank'
    | 'gun';
  xi: number;
  yi: number;
}

export class BonusSceneObjectClass extends MovableSceneObjectClass {
  ts = sceneState.ts;
  lasts = 200;
  
  constructor(props: BonusSceneObjectClassProps) {
    const typeMap = {
      helmet:sprites16.powerUps()[0],
      clock:sprites16.powerUps()[1],
      shovel:sprites16.powerUps()[2],
      star:sprites16.powerUps()[3],
      grenade:sprites16.powerUps()[4],
      tank:sprites16.powerUps()[5],
      gun:sprites16.powerUps()[6]
    }
    
    const localProps = {
      img: sprites.sprite.img,
      layer: bonusLayer,
      xi: props.xi,
      yi: props.yi,
      framesSet: [typeMap[props.type]],
      wi: 16,
      hi: 16
    }

    super(localProps);
    
    this.isTankCollidable = true;
    //this.boxHighlight = true;
  }

  renderFn(
    ctx: CanvasRenderingContext2D,
    ts: number
  ) {

    super.collisionFn();
    const isTank = this.lastCollisionObject
      .values()
      .some(obj => obj.constructor.name === 'UserTankSceneObjectClass');
    
    if (isTank) {
      sceneState.base.flickering();
      this.destroy();
      return;
    };
    
    if ((ts - this.ts) <= this.lasts) {
      this.drawFn(ctx)
    }
    if ((ts - this.ts) / this.lasts >= 2) this.ts = ts;
  }
  
}