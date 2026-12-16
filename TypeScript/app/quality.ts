import type { Item } from './gilded-rose';

export const MAX_QUALITY = 50;
export const MIN_QUALITY = 0;

// La classe Item appartient au gobelin : on ne peut pas y mettre ces règles.
// Elles vivent donc ici, et c'est le seul endroit qui garde la qualité entre 0 et 50.

export function increaseQuality(item: Item, amount: number): void {
  if (item.quality < MAX_QUALITY) {
    item.quality = Math.min(MAX_QUALITY, item.quality + amount);
  }
}

export function decreaseQuality(item: Item, amount: number): void {
  if (item.quality > MIN_QUALITY) {
    item.quality = Math.max(MIN_QUALITY, item.quality - amount);
  }
}
