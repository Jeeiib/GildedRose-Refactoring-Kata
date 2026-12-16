import type { Item } from '../gilded-rose';

// Strategy : chaque type d'objet sait faire passer une journée à un Item.
export interface ItemUpdater {
  update(item: Item): void;
}

// Template Method : tous les objets qui vieillissent suivent le même déroulé
// (un jour de moins avant la date de vente, puis la qualité change).
// Seule la règle de qualité diffère, et chaque sous-classe la fournit.
export abstract class AgingItemUpdater implements ItemUpdater {
  update(item: Item): void {
    item.sellIn = item.sellIn - 1;
    this.updateQuality(item, item.sellIn < 0);
  }

  protected abstract updateQuality(item: Item, isExpired: boolean): void;
}
