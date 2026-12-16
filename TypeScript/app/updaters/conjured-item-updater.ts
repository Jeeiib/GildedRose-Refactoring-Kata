import type { Item } from '../gilded-rose';
import { decreaseQuality } from '../quality';
import { AgingItemUpdater } from './item-updater';

// Un objet invoqué se dégrade deux fois plus vite qu'un objet normal.
export class ConjuredItemUpdater extends AgingItemUpdater {
  protected updateQuality(item: Item, isExpired: boolean): void {
    decreaseQuality(item, isExpired ? 4 : 2);
  }
}
