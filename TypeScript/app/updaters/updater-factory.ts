import type { Item } from '../gilded-rose';
import { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export const AGED_BRIE = 'Aged Brie';
export const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';

// Registry : un type d'objet particulier = une ligne ici.
const updatersByName: { [name: string]: ItemUpdater } = {
  [AGED_BRIE]: new AgedBrieUpdater(),
  [BACKSTAGE_PASSES]: new BackstagePassUpdater(),
  [SULFURAS]: new SulfurasUpdater(),
};

const normalItemUpdater = new NormalItemUpdater();

// Factory : le seul endroit du code qui regarde le nom d'un objet pour décider de son comportement.
export function updaterFor(item: Item): ItemUpdater {
  return updatersByName[item.name] || normalItemUpdater;
}
