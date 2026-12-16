import type { Item } from '../gilded-rose';
import { decreaseQuality } from '../quality';
import { AgingItemUpdater } from './item-updater';

export class NormalItemUpdater extends AgingItemUpdater {
  protected updateQuality(item: Item, isExpired: boolean): void {
    decreaseQuality(item, isExpired ? 2 : 1);
  }
}
