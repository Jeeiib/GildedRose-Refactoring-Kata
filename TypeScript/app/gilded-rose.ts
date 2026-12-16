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

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  // Plus aucun if sur le nom ici : chaque objet reçoit la stratégie de son type (polymorphisme).
  updateQuality() {
    for (const item of this.items) {
      updaterFor(item).update(item);
    }

    return this.items;
  }
}
