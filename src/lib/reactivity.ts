export type Effect<T> = (refValue: T, prev: T) => void;

export interface NewReactivityOptions {
  firstCall: boolean;
}

export interface Reactivity<T> {
  __isQueued: boolean;
  __dirty: boolean;
  prev: T;
  refValue: T;
  effects: Set<Effect<T>>;
  isLocked: boolean;
  ignoreSameValue: boolean;
  markDirty(): void;
  addEffect(effect: Effect<T>, options?: NewReactivityOptions): void;
  effect(effect: Effect<T> | Effect<T>[], options?: NewReactivityOptions): void;
  callEffects(): void;
  runEffects(): void;
  assign<Z extends T>(obj: Z): void;
  get<K extends keyof T>(key: K): T[K];
  set<K extends keyof T>(key: K, value: T[K]): void;
  lock(): void;
  unlock(): void;
}

const snapshot = <T>(v: T): T =>
  (Array.isArray(v) ? [...v] : { ...v }) as T;

export const ref = <T extends object>(obj: T): Reactivity<T> => {
  return {
    __isQueued: false,
    __dirty: false,
    prev: snapshot(obj),
    refValue: obj,
    effects: new Set<Effect<T>>([]),
    isLocked: false,
    ignoreSameValue: true,
    markDirty() {
      if (this.__dirty) return;
      this.prev = snapshot(this.refValue);
      this.__dirty = true;
    },
    assign(patch) {
      this.markDirty();
      Object.assign(this.refValue, patch);
      this.callEffects();
    },
    set(key, value) {
      if (this.ignoreSameValue && Object.is(this.refValue[key], value)) return;
      this.markDirty();
      this.refValue[key] = value;
      this.callEffects();
    },
    addEffect(effect, options) {
      this.effects.add(effect);
      if (this.isLocked || options?.firstCall === false || this.__isQueued) return;
      effect(this.refValue, this.refValue);
    },
    effect(effect: Effect<T> | Effect<T>[], options?: NewReactivityOptions) {
      if (Array.isArray(effect) && effect.every((ef) => typeof ef === 'function')) {
        effect.forEach((ef) => {
          this.addEffect(ef, options);
        });
      } else if (typeof effect === 'function') {
        this.addEffect(effect, options);
      }
    },
    runEffects() {
      if (!this.__dirty) this.prev = snapshot(this.refValue);
      this.callEffects();
    },
    callEffects() {
      if (this.isLocked || this.__isQueued) return;
      this.__isQueued = true;
      queueMicrotask(() => {
        this.__isQueued = false;
        const prev = this.prev;
        this.__dirty = false;
        for (const effect of [...this.effects]) {
          try { effect(this.refValue, prev); }
          catch (e) { console.error(e) }
        }
      });
    },
    get<K extends keyof T>(key: K): T[K] {
      return this.refValue[key];
    },
   
    lock() {
      this.isLocked = true;
    },
    unlock() {
      this.isLocked = false;
      if (this.__dirty) this.callEffects();
    }
  };
};



