import type {SceneObjectClass} from "./core.ts";
import type {IceSceneObjectClass} from "./terrain/iceClass.ts";
import type {BaseSceneObjectClass} from "./base/baseClass.ts";
import type {GrassSceneObjectClass} from "./terrain/grassClass.ts";




export const tankRegistry = new Set<SceneObjectClass>();
export const bulletRegistry = new Set<SceneObjectClass>();
export const waterRegistry = new Set<SceneObjectClass>(); 
export const brickSteelRegistry = new Set<SceneObjectClass>(); 
export const iceRegistry = new Set<IceSceneObjectClass>();
export const baseRegistry = new Set<BaseSceneObjectClass>();
export const grassRegistry = new Set<GrassSceneObjectClass>();

