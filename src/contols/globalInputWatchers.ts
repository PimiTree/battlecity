import {ref} from "../lib/reactivity.ts";
import {debounce} from "../lib/throttle.ts";


export class GlobalEvents {
  public readonly pointerMoveRef = ref<{ value: PointerEvent }>({ value: new PointerEvent('pointermove') });
  public readonly pointerdownRef = ref<{ value: PointerEvent }>({ value: new PointerEvent('pointerdown') });
  public readonly pointerenterRef = ref<{ value: PointerEvent }>({ value: new PointerEvent('pointerenter') });
  public readonly pointerupRef = ref<{ value: PointerEvent }>({ value: new PointerEvent('pointerup') });
  public readonly pointeroutRef = ref<{ value: PointerEvent }>({ value: new PointerEvent('pointerout') });
  public readonly keydownRef = ref<{ value: KeyboardEvent }>({ value: new KeyboardEvent('keydown') });
  public readonly keyupRef = ref<{ value: KeyboardEvent }>({ value: new KeyboardEvent('keyup') });
  public readonly wheelRef = ref<{ value: WheelEvent }>({ value: new WheelEvent('wheel') });
  public readonly resizeRef = ref<{ value: Event }>({ value: new Event('resize') });

  #isSet = false;

  public get isSet(): boolean {
    return this.#isSet;
  }

  private onPointerMove = (e: PointerEvent) => this.pointerMoveRef.set('value', e);
  private onPointerDown = (e: PointerEvent) => this.pointerdownRef.set('value', e);
  private onPointerEnter = (e: PointerEvent) => this.pointerenterRef.set('value', e);
  private onPointerUp = (e: PointerEvent) => this.pointerupRef.set('value', e);
  private onPointerOut = (e: PointerEvent) => this.pointeroutRef.set('value', e);
  private onKeyDown = (e: KeyboardEvent) => this.keydownRef.set('value', e);
  private onKeyUp = (e: KeyboardEvent) => this.keyupRef.set('value', e);
  private onWheel = (e: WheelEvent) => this.wheelRef.set('value', e);
  private onResize = (e: Event) => this.resizeRef.set('value', e);

  public init() {
    if (this.#isSet) return this;

    document.addEventListener('pointermove', this.onPointerMove);
    document.addEventListener('pointerdown', this.onPointerDown);
    // Capture phase: runs before the per-gesture `pointerup` handlers on el/container.
    document.addEventListener('pointerup', this.onPointerUp, { capture: true });
    document.addEventListener('pointerout', this.onPointerOut, { capture: true });
    document.addEventListener('pointerenter', this.onPointerEnter, { capture: true });
    document.addEventListener('keydown', this.onKeyDown);
    document.addEventListener('keyup', this.onKeyUp);
    document.addEventListener('wheel', this.onWheel);
    window.addEventListener('resize', debounce(this.onResize));

    this.#isSet = true;
    return this;
  }

  public destroy(): void {
    if (!this.#isSet) return;

    document.removeEventListener('pointermove', this.onPointerMove);
    document.removeEventListener('pointerdown', this.onPointerDown);
    document.removeEventListener('pointerup', this.onPointerUp, { capture: true });
    document.removeEventListener('pointerout', this.onPointerOut, { capture: true });
    document.removeEventListener('keydown', this.onKeyDown);
    document.removeEventListener('keyup', this.onKeyUp);
    document.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('wheel', this.onResize);

    this.#isSet = false;
  }
}

export const globalEvents = new GlobalEvents();