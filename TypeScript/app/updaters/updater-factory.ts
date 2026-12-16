import type { Item } from '../gilded-rose';
import { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { SulfurasUpdater } from './sulfuras-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';

export const AGED_BRIE = 'Aged Brie';
export const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';
export const CONJURED_PREFIX = 'Conjured';

// Registry : un type d'objet particulier = une ligne ici.
const updatersByName: { [name: string]: ItemUpdater } = {
  [AGED_BRIE]: new AgedBrieUpdater(),
  [BACKSTAGE_PASSES]: new BackstagePassUpdater(),
  [SULFURAS]: new SulfurasUpdater(),
};

const normalItemUpdater = new NormalItemUpdater();
const conjuredItemUpdater = new ConjuredItemUpdater();

// Factory : le seul endroit du code qui regarde le nom d'un objet pour décider de son comportement.
export function updaterFor(item: Item): ItemUpdater {
  if (updatersByName[item.name]) {
    return updatersByName[item.name];
  }
  // Les objets invoqués ont des noms variés ("Conjured Mana Cake"...) : on les reconnaît au préfixe.
  if (item.name.indexOf(CONJURED_PREFIX) === 0) {
    return conjuredItemUpdater;
  }
  return normalItemUpdater;
}
