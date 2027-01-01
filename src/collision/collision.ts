import type {Rect} from "../types/types.ts";


interface CollisionVector {
  colliding: boolean;
  // /** Вектор, на який треба зсунути A, щоб прибрати перетин з B */
  // dx: number;
  // dy: number;
  // /** Нормаль контакту (від B до A, куди штовхаємо A) */
  // normalX: number;
  // normalY: number;
  // /** Глибина проникнення */
  // penetration: number;
}

export function resolveAABBCollision(a: Omit<Rect, 'asset'>, b: Omit<Rect, 'asset'>): CollisionVector {
  const aCx = a.x + a.w / 2;
  const aCy = a.y + a.h / 2;
  const bCx = b.x + b.w / 2;
  const bCy = b.y + b.h / 2;

  const dx = bCx - aCx;
  const dy = bCy - aCy;

  const overlapX = a.w / 2 + b.w / 2 - Math.abs(dx);
  const overlapY = a.h / 2 + b.h / 2 - Math.abs(dy);

  if (overlapX <= 0 || overlapY <= 0) {
    return {
      colliding: false,
      // dx: 0,
      // dy: 0,
      // normalX: 0,
      // normalY: 0,
      // penetration: 0,
    };
  }

  if (overlapX < overlapY) {
    //const nx = dx >= 0 ? -1 : 1; // якщо B праворуч від A, штовхаємо A ліворуч
    return {
      colliding: true,
      // dx: nx * overlapX,
      // dy: 0,
      // normalX: nx,
      // normalY: 0,
      // penetration: overlapX,
    };
  }

  //const ny = dy >= 0 ? -1 : 1;
  return {
    colliding: true,
    // dx: 0,
    // dy: ny * overlapY,
    // normalX: 0,
    // normalY: ny,
    // penetration: overlapY,
  };
}