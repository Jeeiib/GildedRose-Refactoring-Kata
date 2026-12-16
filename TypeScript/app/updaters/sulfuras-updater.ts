import type { Item } from '../gilded-rose';
import { ItemUpdater } from './item-updater';

// Sulfuras est légendaire : il ne vieillit pas et sa qualité ne bouge pas.
// Il implémente donc l'interface sans étendre AgingItemUpdater : le faire hériter d'un objet
// qui vieillit pour ensuite annuler ce vieillissement violerait Liskov.
export class SulfurasUpdater implements ItemUpdater {
  update(_item: Item): void {}
}
