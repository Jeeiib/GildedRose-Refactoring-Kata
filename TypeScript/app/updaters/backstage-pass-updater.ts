import type { Item } from '../gilded-rose';
import { increaseQuality } from '../quality';
import { AgingItemUpdater } from './item-updater';

export class BackstagePassUpdater extends AgingItemUpdater {
  // sellIn compte déjà la journée qui passe : "< 10" ici correspond aux "10 jours ou moins" de l'énoncé.
  protected updateQuality(item: Item, isExpired: boolean): void {
    if (isExpired) {
      item.quality = 0;
    } else if (item.sellIn < 5) {
      increaseQuality(item, 3);
    } else if (item.sellIn < 10) {
      increaseQuality(item, 2);
    } else {
      increaseQuality(item, 1);
    }
  }
}
