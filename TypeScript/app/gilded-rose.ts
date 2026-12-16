import { increaseQuality, decreaseQuality } from './quality';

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

export const AGED_BRIE = 'Aged Brie';
export const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name === SULFURAS) {
        continue;
      }

      if (item.name === AGED_BRIE) {
        increaseQuality(item, 1);
      } else if (item.name === BACKSTAGE_PASSES) {
        increaseQuality(item, 1);
        if (item.sellIn < 11) {
          increaseQuality(item, 1);
        }
        if (item.sellIn < 6) {
          increaseQuality(item, 1);
        }
      } else {
        decreaseQuality(item, 1);
      }

      item.sellIn = item.sellIn - 1;

      if (item.sellIn < 0) {
        if (item.name === AGED_BRIE) {
          increaseQuality(item, 1);
        } else if (item.name === BACKSTAGE_PASSES) {
          item.quality = 0;
        } else {
          decreaseQuality(item, 1);
        }
      }
    }

    return this.items;
  }
}
