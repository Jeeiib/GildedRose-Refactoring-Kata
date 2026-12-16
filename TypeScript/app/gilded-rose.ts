import { ItemUpdater } from './updaters/item-updater';
import { updaterFor } from './updaters/updater-factory';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;
  private readonly chooseUpdater: (item: Item) => ItemUpdater;

  // Injection de dépendances : la boutique reçoit la factory qui choisit les stratégies.
  // La valeur par défaut garde l'appel existant new GildedRose(items) valable.
  constructor(items = [] as Array<Item>, chooseUpdater: (item: Item) => ItemUpdater = updaterFor) {
    this.items = items;
    this.chooseUpdater = chooseUpdater;
  }

  // Plus aucun if sur le nom ici : chaque objet reçoit la stratégie de son type (polymorphisme).
  updateQuality() {
    for (const item of this.items) {
      this.chooseUpdater(item).update(item);
    }

    return this.items;
  }
}
