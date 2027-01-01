import {TankSceneObjectClass} from "./tankClass.ts";
import type {LVL, MoveDirection, Rect, TankFramesSet, UsersEffects} from "../../types/types.ts";

import {getTank} from "../../loader/assetMapping.ts";
import {sceneState} from "../../scene/sceneState.ts";
import {globalEvents} from "../../contols/globalInputWatchers.ts";
import {sprites} from "../../loader/assets.ts";
import {tanksLayer} from "../../layers/layers.ts";
import {SceneObjectClass} from "../core.ts";
import {brickSteelRegistry, grassRegistry, iceRegistry, waterRegistry} from "../objectRegistry.ts";
import {BasicTerrainSceneObjectClass} from "../terrain/basicTerrainClass.ts";
import {resolveAABBCollision} from "../../collision/collision.ts";



type UserTankClassProps = {
  userIndex: 1 | 2;
  lvl?: LVL;
  boxHighlight?: boolean;
}

export class UserTankSceneObjectClass extends TankSceneObjectClass {
  prevDirection: MoveDirection | null = null;
  userIndex: 1 | 2;
  userIndexFramesSets: TankFramesSet;
  keysIndexSets: readonly [Set<string>, Set<string>];
  actionIndexMap
    : readonly [Record<string, MoveDirection>, Record<string, MoveDirection>];
  initIndexPosition: readonly [
    readonly [number, number],
    readonly [number, number]
  ];
  fireButtonIndexMap: string[];
  userEffects: UsersEffects;

  lvlMap = {
    1: {
      speed: 0.25,
      bulletCount: 1,
      bulletSpeed: 1,
      steelBlockDestroyAllowed: false
    },
    2: {
      speed: 0.30,
      bulletCount: 1,
      bulletSpeed: 1.5,
      steelBlockDestroyAllowed: false
    },
    3: {
      speed: 0.30,
      bulletCount: 2,
      bulletSpeed: 1.5,
      steelBlockDestroyAllowed: false
    },
    4: {
      speed: 0.30,
      bulletCount: 2,
      bulletSpeed: 1.5,
      steelBlockDestroyAllowed: true
    }
  }

  constructor(props: UserTankClassProps) {
    const userIndex: 1 | 2 = props.userIndex ?? 1;
    const userIndexFramesSets = [
      {
        1: getTank('yellow', 0),
        2: getTank('yellow', 1),
        3: getTank('yellow', 2),
        4: getTank('yellow', 3),
      },
      {
        1: getTank('green', 0),
        2: getTank('green', 1),
        3: getTank('green', 2),
        4: getTank('green', 3),
      },
    ] as const;
    const keysIndexSets = [
      new Set([
        'KeyS',
        'KeyA',
        'KeyW',
        'KeyD',
      ]),
      new Set([
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
      ])
    ] as const;
    const actionIndexMap = [
      {
        KeyS:'down',
        KeyA:'left',
        KeyW:'top',
        KeyD: 'right',
      },
      {
        ArrowDown:'down',
        ArrowLeft:'left',
        ArrowUp:'top',
        ArrowRight: 'right',
      }
    ] as const;

    const initIndexPosition = [
      [sceneState.tPixelSize * 9,
        sceneState.tPixelSize * 24],
      [sceneState.tPixelSize * 15,
        sceneState.tPixelSize * 24]
    ] as const;

    const fireButtonIndexMap = ['ShiftLeft', 'ShiftRight'];

    const userEffects = {keydownRef: [], keyupRef: []};

    const propsLocal = {
      ...props,
      img: sprites.sprite.img,
      layer: tanksLayer,
      framesSet: userIndexFramesSets[userIndex - 1][props.lvl ? props.lvl : 1]['top'],
     // userIndex: props.userIndex ?? 1,
      xi: initIndexPosition[props.userIndex - 1][0],
      yi: initIndexPosition[props.userIndex - 1][1],
      speed: 0.4,
    }
    
    super(propsLocal);
    
    this.userIndex = userIndex;
    this.userIndexFramesSets = userIndexFramesSets[userIndex - 1];
    this.keysIndexSets = keysIndexSets;
    this.actionIndexMap = actionIndexMap;
    this.initIndexPosition = initIndexPosition;
    this.fireButtonIndexMap = fireButtonIndexMap;
    this.userEffects = userEffects;
    
    this.applyLVL();
  }

  freeze() {
    clearTimeout(this.freezeTimeout);
    
    this.isMoving = false;
    globalEvents.keydownRef.lock();
    globalEvents.keyupRef.lock();
    this.freezeTimeout = setTimeout(() => {
      globalEvents.keydownRef.unlock();
      globalEvents.keyupRef.unlock();
    }, 3000)
  }
  

  setEvents() {
    this.userEffects.keydownRef.push(
      ({value: e}) => {
        const index = this.userIndex - 1;
        const action = this.actionIndexMap[index][e.code];

        if (
          !this.keysIndexSets[index].has(e.code)
          || action === undefined
          || this.movingInputSequence.includes(action)
        ) return;

        this.isMoving = true;
        this.movingInputSequence.push(action);
        
        this.prevDirection = this.moveDirection;
        this.moveDirection = action;
        this.onDirectionChange();
        
        this.framesSet = this.userIndexFramesSets[this.lvl][this.moveDirection];
      },
      ({value: e}) => {
        if (e.code !== this.fireButtonIndexMap[this.userIndex - 1]) return;

        this.fire();
      }
    )
    globalEvents.keydownRef.effect(this.userEffects.keydownRef[0]);
    globalEvents.keydownRef.effect(this.userEffects.keydownRef[1]);

    this.userEffects.keyupRef.push(
      ({value: e}) => {
        const index = this.userIndex - 1;
        const action = this.actionIndexMap[index][e.code];

        if (
          !this.keysIndexSets[index].has(e.code)
          || !this.movingInputSequence.includes(action)
        ) return;

        this.movingInputSequence = this.movingInputSequence.filter((code) => action !== code);

        if (this.movingInputSequence.length === 0) {
          this.isMoving = false;
        } else {
          const lastAction = this.movingInputSequence.at(-1);

          if (lastAction === undefined) return;

          this.prevDirection = this.moveDirection;
          this.moveDirection = lastAction;
          this.onDirectionChange();
          
          this.framesSet = this.userIndexFramesSets[this.lvl][this.moveDirection];
        }
      }
    )
    globalEvents.keyupRef.effect(this.userEffects.keyupRef[0])
  }

  onDirectionChange() {
    if (this.prevDirection === null) return;
    // module level
    const X = { axis: 'x', pos: 'xi', delta: 'dx', size: 'w' } as const;
    const Y = { axis: 'y', pos: 'yi', delta: 'dy', size: 'h' } as const;

    const DIRECTIONS = {
      top:   { ...Y, sign: -1 },
      down:  { ...Y, sign: 1 },
      left:  { ...X, sign: -1 },
      right: { ...X, sign: 1 },
    } as const;

    const MAX_OVERLAP = 0.75;
    const SNAP_GAP = 0.01;
    
    const from = DIRECTIONS[this.prevDirection];
    const to = DIRECTIONS[this.moveDirection];
    if (!from || !to || from.axis === to.axis) return;

    const bricks = Array.from(brickSteelRegistry);
    const findHit = (rect: Omit<Rect, 'asset'>) =>
      bricks.find((b) => resolveAABBCollision(rect, b.getDrawRect()).colliding);

    const shift = sceneState.rescale(4);
    bricks.forEach((b) => { b.boxHighlight = false; });
    
    const { x, y, w, h } = this.getDrawRect();
    const probe = { x, y, w, h };
    probe[to.axis] += to.sign * shift;
    
    const brick = findHit(probe);
    if (!brick) return;
    
    const r = brick.getDrawRect();
    const neighbour = { x: r.x + shift, y: r.y + shift, w: 2, h: 2 };
    neighbour[from.axis] += from.sign * r[from.size];
    if (findHit(neighbour)) return;

    brick.boxHighlight = true;
    
    const { pos, delta, size, sign } = from;
    const target = brick[pos] + (sign > 0 ? brick[size] : -this[size]);
    const offset = target - this[pos];
    if (sign * (offset - this[delta]) > brick.h * MAX_OVERLAP) return;

    const bias = this.prevDirection === 'top' ? 0.25 : 0;
    this[delta] = Math.trunc(offset - bias) + sign * SNAP_GAP;
  }

  applyLVL() {
    const props = this.lvlMap[this.lvl];

    this.speed = props.speed;
    this.bulletMaxCount = props.bulletCount;
    this.bulletsSpeed = props.bulletSpeed;
    this.steelBlockDestroyAllowed = props.steelBlockDestroyAllowed;
    this.framesSet = this.userIndexFramesSets[this.lvl][this.moveDirection];
  }

  destroy(sceneObject?: SceneObjectClass) {
    if (this.lvl === 4) {
      this.lvl = 3;
      this.applyLVL();
      return;
    }

    super.destroy(sceneObject);

    globalEvents.keydownRef.effects.delete(this.userEffects.keydownRef[0]);
    globalEvents.keydownRef.effects.delete(this.userEffects.keydownRef[1]);
    globalEvents.keyupRef.effects.delete(this.userEffects.keyupRef[0]);
  }

  emit() {
    super.emit();
    
    this.setEvents();
    
    return this;
  }
}