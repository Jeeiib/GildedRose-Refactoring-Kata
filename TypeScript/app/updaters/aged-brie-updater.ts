import type { Item } from '../gilded-rose';
import { increaseQuality } from '../quality';
import { AgingItemUpdater } from './item-updater';

export class AgedBrieUpdater extends AgingItemUpdater {
  protected updateQuality(item: Item, isExpired: boolean): void {
    increaseQuality(item, isExpired ? 2 : 1);
  }
}
