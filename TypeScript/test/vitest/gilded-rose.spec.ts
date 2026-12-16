import { Item, GildedRose } from '@/gilded-rose';

const BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED = 'Conjured Mana Cake';

// Passe une journée sur un seul objet et renvoie l'objet mis à jour.
function unJourPlusTard(name: string, sellIn: number, quality: number): Item {
  const gildedRose = new GildedRose([new Item(name, sellIn, quality)]);
  return gildedRose.updateQuality()[0];
}

// Chaque ligne : [cas, sellIn, quality] avant -> [sellIn, quality] attendus le lendemain.
type Cas = [string, number, number, number, number];

describe('Gilded Rose', () => {
  describe('un objet normal', () => {
    it.each<Cas>([
      ['perd 1 de qualité par jour', 5, 7, 4, 6],
      ['perd encore 1 la veille de la date de vente', 1, 7, 0, 6],
      ['perd 2 de qualité une fois la date passée', 0, 7, -1, 5],
      ['ne descend jamais sous 0', 5, 0, 4, 0],
      ['ne descend pas sous 0 même après la date', 0, 1, -1, 0],
    ])('%s', (_, sellIn, quality, sellInAttendu, qualityAttendue) => {
      const item = unJourPlusTard('Elixir of the Mongoose', sellIn, quality);
      expect(item.sellIn).toBe(sellInAttendu);
      expect(item.quality).toBe(qualityAttendue);
    });
  });

  describe('Aged Brie', () => {
    it.each<Cas>([
      ['gagne 1 de qualité par jour', 2, 0, 1, 1],
      ['gagne 2 de qualité une fois la date passée', 0, 10, -1, 12],
      ['ne dépasse jamais 50', 5, 50, 4, 50],
      ['ne dépasse pas 50 même après la date', 0, 49, -1, 50],
    ])('%s', (_, sellIn, quality, sellInAttendu, qualityAttendue) => {
      const item = unJourPlusTard(BRIE, sellIn, quality);
      expect(item.sellIn).toBe(sellInAttendu);
      expect(item.quality).toBe(qualityAttendue);
    });
  });

  describe('Sulfuras', () => {
    it.each<Cas>([
      ['ne bouge jamais', 5, 80, 5, 80],
      ['ne bouge pas non plus après la date', -1, 80, -1, 80],
    ])('%s', (_, sellIn, quality, sellInAttendu, qualityAttendue) => {
      const item = unJourPlusTard(SULFURAS, sellIn, quality);
      expect(item.sellIn).toBe(sellInAttendu);
      expect(item.quality).toBe(qualityAttendue);
    });
  });

  describe('Backstage passes', () => {
    it.each<Cas>([
      ['gagne 1 à plus de 10 jours du concert', 11, 20, 10, 21],
      ['gagne 2 à 10 jours du concert', 10, 20, 9, 22],
      ['gagne encore 2 à 6 jours du concert', 6, 20, 5, 22],
      ['gagne 3 à 5 jours du concert', 5, 20, 4, 23],
      ['gagne encore 3 la veille du concert', 1, 20, 0, 23],
      ['tombe à 0 après le concert', 0, 20, -1, 0],
      ['ne dépasse pas 50 à 10 jours du concert', 10, 49, 9, 50],
      ['ne dépasse pas 50 à 5 jours du concert', 5, 48, 4, 50],
    ])('%s', (_, sellIn, quality, sellInAttendu, qualityAttendue) => {
      const item = unJourPlusTard(BACKSTAGE, sellIn, quality);
      expect(item.sellIn).toBe(sellInAttendu);
      expect(item.quality).toBe(qualityAttendue);
    });
  });

  describe('Conjured (deux fois plus vite qu\'un objet normal)', () => {
    it.each<Cas>([
      ['perd 2 de qualité par jour', 3, 6, 2, 4],
      ['perd encore 2 la veille de la date de vente', 1, 6, 0, 4],
      ['perd 4 de qualité une fois la date passée', 0, 10, -1, 6],
      ['ne descend jamais sous 0', 5, 1, 4, 0],
      ['ne descend pas sous 0 même après la date', 0, 3, -1, 0],
    ])('%s', (_, sellIn, quality, sellInAttendu, qualityAttendue) => {
      const item = unJourPlusTard(CONJURED, sellIn, quality);
      expect(item.sellIn).toBe(sellInAttendu);
      expect(item.quality).toBe(qualityAttendue);
    });
  });

  it('met à jour tous les objets de la boutique, pas seulement le premier', () => {
    const items = new GildedRose([
      new Item('Elixir of the Mongoose', 5, 7),
      new Item(BRIE, 2, 0),
    ]).updateQuality();

    expect(items[1].sellIn).toBe(1);
    expect(items[1].quality).toBe(1);
  });

  it('applique la stratégie que la factory injectée lui donne', () => {
    const toujoursQuarante = { update: (item: Item) => { item.quality = 40; } };
    const items = new GildedRose([new Item(BRIE, 2, 0)], () => toujoursQuarante).updateQuality();

    expect(items[0].quality).toBe(40);
  });
});
