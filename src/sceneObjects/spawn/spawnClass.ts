import {SceneObjectClass} from "../core.ts";
import {boomLayer} from "../../layers/layers.ts";
import {sprites} from "../../loader/assets.ts";
import {sprites16} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {UserTankSceneObjectClass} from "../tanks/userClass.ts";
import type {LVL} from "../../types/types.ts";
import {EnemyTankSceneObjectClass} from "../tanks/enemyClass.ts";



type UserSpawnSceneObjectClassProps = {
  type: 'user';
  index: 1 | 2 ;
  spawnPosition?: never;
  lvl: LVL;
}

type EnemySpawnSceneObjectClassProps = {
  type: 'enemy';
  index: 1 | 2 | 3;
  spawnPosition: 1 | 2 | 3;
  lvl: LVL;
}

type SpawnSceneObjectClassProps =
  | UserSpawnSceneObjectClassProps
  | EnemySpawnSceneObjectClassProps;



export class SpawnSceneObjectClass extends SceneObjectClass {
  lasts = 100;
  maxLasts = 1000;
  type: 'user'| 'enemy';
  index: SpawnSceneObjectClassProps['index'];
  lvl: LVL;

  constructor(props: SpawnSceneObjectClassProps) {

    const initIndexPosition = {
      'user' : [
        [sceneState.tPixelSize * 9,
          sceneState.tPixelSize * 24],
        [sceneState.tPixelSize * 15.5,
          sceneState.tPixelSize * 24]
      ] as const,
      'enemy': [
        [0,0],
        [sceneState.tPixelSize * 12, 0],
        [sceneState.tPixelSize * 24, 0]
      ] as const
    };

    const localProp = {
      xi: props.type ==='user' ? initIndexPosition[props.type][props.index - 1][0] : props.type === 'enemy' ? initIndexPosition[props.type][props.spawnPosition - 1][0] : 0,
      yi: props.type ==='user' ? initIndexPosition[props.type][props.index - 1][1] : props.type === 'enemy' ? initIndexPosition[props.type][props.spawnPosition - 1][1] : 0,
      layer: boomLayer,
      img: sprites.sprite.img,
      framesSet: sprites16.spawn(),
    }

    super(localProp);

    this.type = props.type;
    this.index = props.index;
    this.lvl = props.lvl;
  }

  destroy(sceneObject?: SceneObjectClass) {
    super.destroy(sceneObject);

    if (this.type === 'user') {
      new UserTankSceneObjectClass({
        xi: this.xi,
        yi: this.yi,
        userIndex: this.index as UserSpawnSceneObjectClassProps['index'],
        lvl: this.lvl,
        //boxHighlight: true,
      }).emit().shieldClass.emit();
    }
    if (this.type === 'enemy') {
      new EnemyTankSceneObjectClass({
        xi: this.xi,
        yi: this.yi,
        index: this.index,
        lvl: this.lvl,
        //boxHighlight: true,
      }).emit()//.shieldClass.emit();
    }
  }

}