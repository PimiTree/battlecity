interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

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

export function resolveAABBCollision(a: Rect, b: Rect): CollisionVector {
  const aCx = a.x + a.width / 2;
  const aCy = a.y + a.height / 2;
  const bCx = b.x + b.width / 2;
  const bCy = b.y + b.height / 2;

  const dx = bCx - aCx;
  const dy = bCy - aCy;

  const overlapX = a.width / 2 + b.width / 2 - Math.abs(dx);
  const overlapY = a.height / 2 + b.height / 2 - Math.abs(dy);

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