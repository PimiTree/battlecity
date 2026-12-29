import type {SceneObjectClass} from "./core.ts";
import type {IceSceneObjectClass} from "./terrain/iceClass.ts";
import type {BaseSceneObjectClass} from "./base/baseClass.ts";
import type {GrassSceneObjectClass} from "./terrain/grassClass.ts";
import type {UserTankSceneObjectClass} from "./tanks/userClass.ts";
import type {EnemyTankSceneObjectClass} from "./tanks/enemyClass.ts";




export const tankRegistry = new Set<UserTankSceneObjectClass | EnemyTankSceneObjectClass>();
export const bulletRegistry = new Set<SceneObjectClass>();
export const waterRegistry = new Set<SceneObjectClass>(); 
export const brickSteelRegistry = new Set<SceneObjectClass>(); 
export const iceRegistry = new Set<IceSceneObjectClass>();
export const baseRegistry = new Set<BaseSceneObjectClass>();
export const grassRegistry = new Set<GrassSceneObjectClass>();
export const bonusRegistry = new Set<GrassSceneObjectClass>();

