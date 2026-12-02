import { WORLD, locations, obstacles } from '../config/world.ts';
import type { Direction, Position, Rect } from '../config/world.ts';

export function isWalkable(position: Position, solids: Rect[] = obstacles): boolean {
  const { x, y } = position;
  const r = WORLD.radius;
  if (x < r || x > WORLD.width - r || y < r + 24 || y > WORLD.height - r) return false;
  return !solids.some(rect => x + r > rect.x && x - r < rect.x + rect.width && y + r > rect.y && y - r < rect.y + rect.height);
}

export function movePlayer(position: Position, directions: ReadonlySet<Direction>, elapsed: number): Position {
  let dx = Number(directions.has('right')) - Number(directions.has('left'));
  let dy = Number(directions.has('down')) - Number(directions.has('up'));
  const length = Math.hypot(dx, dy);
  if (!length) return position;
  dx /= length; dy /= length;
  // Substeps prevent tunnelling on a delayed frame; clamp time after backgrounding.
  const distance = WORLD.speed * Math.max(0, Math.min(elapsed, 0.05));
  const count = Math.max(1, Math.ceil(distance / 2));
  let next = { ...position };
  for (let i = 0; i < count; i++) {
    const horizontal = { x: next.x + dx * distance / count, y: next.y };
    if (isWalkable(horizontal)) next = horizontal;
    const vertical = { x: next.x, y: next.y + dy * distance / count };
    if (isWalkable(vertical)) next = vertical;
  }
  return next;
}

export function nearestLocation(position: Position) {
  const nearest = locations.reduce((best, location) => Math.hypot(location.x - position.x, location.y - position.y) < Math.hypot(best.x - position.x, best.y - position.y) ? location : best, locations[0]);
  return Math.hypot(nearest.x - position.x, nearest.y - position.y) <= WORLD.interactionRadius ? nearest : null;
}

export const keyDirections: Record<string, Direction> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', a: 'left', s: 'down', d: 'right' };

export function restoreFocus(target: HTMLElement | null) {
  const usable = target?.isConnected && !target.closest('[hidden]');
  (usable ? target : document.querySelector<HTMLElement>('[data-game-focus]') ?? document.querySelector<HTMLElement>('.mode-toggle button'))?.focus({ preventScroll: true });
}
