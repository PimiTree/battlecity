import {MovableSceneObjectClass} from "../core.ts";
import {sprites} from "../../loader/assets.ts";
import {bonusLayer, } from "../../layers/layers.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {TankShieldSceneObjectClass} from "../tanks/tankSheild.ts";
import {TankSceneObjectClass} from "../tanks/tankClass.ts";
import {bonusRegistry} from "../objectRegistry.ts";



export type BonusSceneObjectClassProps = {
  type: 
     'helmet'  | 'clock'
    | 'shovel'  | 'star'
    | 'grenade' | 'tank'
    | 'gun';
  xi: number;
  yi: number;
  cb(source: TankSceneObjectClass):void;
}

export class BonusSceneObjectClass extends MovableSceneObjectClass {
  ts = sceneState.ts;
  lasts = 200;
  cb: BonusSceneObjectClassProps['cb'];
  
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
    
    
    bonusRegistry.forEach((bonus) => bonus.destroy());
    bonusRegistry.clear();
    this.registry = bonusRegistry;
    
    this.isTankCollidable = true;
    //this.boxHighlight = true;
    
    this.cb = props.cb;
  }
  
  renderFn(
    ctx: CanvasRenderingContext2D,
    ts: number
  ) {
    super.collisionFn();

    if ((ts - this.ts) <= this.lasts) {
      this.drawFn(ctx)
    }
    if ((ts - this.ts) / this.lasts >= 2) this.ts = ts;
    
    const isTank = this.lastCollisionObject
      .values()
      .find(obj => obj.constructor.name === 'UserTankSceneObjectClass' || obj.constructor.name === 'EnemyTankSceneObjectClass');
    if (isTank) {
      this.cb(isTank as TankSceneObjectClass);
      //sceneState.base?.flickering();
      this.destroy();
      return;
    };
  }
}