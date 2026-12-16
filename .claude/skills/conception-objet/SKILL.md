---
name: conception-objet
description: Refactorer ou faire évoluer du code orienté objet avec les notions du cours de conception avancée, à savoir POO (encapsulation, héritage, abstraction, polymorphisme), SOLID et design patterns (Strategy, Factory, Template Method, Adapter, Observer, injection de dépendances), toujours derrière un filet de tests. À utiliser sur un code legacy plein de if/else selon un type, une classe qui fait tout, une nouvelle règle à ajouter sans casser l'existant, ou un kata de refactoring (Gilded Rose, legacy library, kata SOLID).
---

# Conception objet : POO, SOLID et design patterns

Ce skill sert à transformer du code qui marche mais qu'on n'ose plus toucher en code qu'on peut faire
évoluer sans peur. Il ne cherche pas à placer le plus de patterns possible : chaque notion ne s'utilise
que pour régler un problème visible dans le code.

## 1. Trois règles qui passent avant tout

1. **Pas de refactoring sans filet.** Avant de modifier une ligne, il faut des tests qui figent le
   comportement actuel, bugs compris :
   - des **tests de caractérisation**, un par règle métier, avec les valeurs limites (la veille, le
     jour même, le lendemain d'une échéance ; le minimum et le maximum d'une valeur) ;
   - si le code produit une sortie complète (rapport, simulation), un **Golden Master** : on enregistre
     cette sortie une fois, puis un test vérifie qu'on la retrouve à l'identique.
2. **Refactorer, c'est changer la forme sans changer le comportement.** Les tests restent verts à chaque
   petit pas, et chaque pas vert donne un commit. Si un test devient rouge, on annule le pas au lieu de
   corriger le test.
3. **Un changement de comportement passe par un test rouge** (TDD) : on écrit d'abord le test de la
   nouvelle règle, on le voit échouer pour la bonne raison, puis on écrit le code. Si ce changement
   modifie le Golden Master, on le régénère dans le même commit que la règle et on vérifie que le diff
   ne touche que ce qui devait changer.

## 2. La méthode, dans l'ordre

| Étape | Ce qu'on fait | Notion |
|---|---|---|
| 1. Sécuriser | Tests de caractérisation, Golden Master | Filet de sécurité |
| 2. Nettoyer | Noms parlants, constantes au lieu des chaînes en dur, conditions à l'endroit, petites méthodes | Clean code |
| 3. Protéger l'état | Attributs privés, modifications par des méthodes qui gardent les règles (ex. une valeur bornée) | Encapsulation |
| 4. Séparer les rôles | Une classe = une raison de changer | SRP |
| 5. Remplacer les `if` sur un type | Une classe par cas derrière une interface commune | Polymorphisme, OCP, Strategy |
| 6. Créer au même endroit | Le choix de la bonne classe se fait dans une seule fonction | Factory (ou Registry) |
| 7. Découpler | Le code reçoit ses dépendances au lieu de les créer | DIP, injection de dépendances |
| 8. Faire évoluer | Nouvelle règle = nouveau test puis nouvelle classe, sans modifier les autres | OCP, TDD |

On peut fusionner les étapes 2 et 5 quand une méthode entière va être remplacée par du polymorphisme :
on ne nettoie alors que ce qui survit (les règles communes, les constantes).

## 3. Reconnaître le problème et choisir le remède

| Ce qu'on voit dans le code | Principe violé | Remède |
|---|---|---|
| Attributs publics modifiés de partout | Encapsulation | Attributs privés + méthodes métier qui gardent l'invariant |
| Une classe de 300 lignes qui calcule, enregistre et envoie | SRP | Découper en classes ou services, un rôle chacun |
| `if (type == "A") … else if (type == "B") …` répété | OCP | Strategy : une classe par type, choisie par une Factory |
| Une sous-classe qui lève une exception ou ne fait rien sur une méthode héritée | LSP | Revoir la hiérarchie : la sous-classe n'est pas un vrai « est un » |
| Une interface dont les classes implémentent la moitié à vide | ISP | Plusieurs petites interfaces, une par capacité |
| `new MailService()` ou un état global au milieu de la logique | DIP | Dépendre d'une interface, recevoir l'implémentation par le constructeur |
| Création d'objets à coups de `if/else` dispersés | Pas de Factory | Factory ou Registry (table nom → classe) |
| Même squelette d'algorithme, seules quelques étapes changent | Duplication | Template Method (classe abstraite + étapes redéfinies) |
| Une classe qu'on n'a pas le droit de modifier mais qu'il faut enrichir | Contrainte externe | Composition : un objet qui l'enveloppe ou la reçoit en paramètre (Adapter) |
| Plusieurs parties à prévenir quand un état change | Couplage | Observer : les intéressés s'abonnent, l'émetteur ne les connaît pas |

## 4. Les notions en une fiche chacune

Pour chaque notion : ce que c'est, comment savoir si c'est respecté, le piège classique.

### POO
- **Encapsulation** : l'objet garde son état privé et le protège. *Test* : peut-on mettre l'objet dans
  un état interdit depuis l'extérieur ? *Piège* : des getters/setters publics pour tout, ce qui revient
  à des attributs publics.
- **Héritage** : une sous-classe *est un* cas particulier de sa classe mère et la réutilise. *Test* :
  la phrase « un B est un A » est vraie partout, pas seulement dans le code. *Piège* : hériter pour
  réutiliser trois lignes ; préférer alors la composition.
- **Abstraction** : on montre le *quoi* (une classe abstraite ou une interface) et on cache le
  *comment*. *Test* : l'appelant peut-il ignorer la classe concrète ? *Piège* : une abstraction pour une
  seule implémentation qui n'en aura jamais d'autre.
- **Polymorphisme** : le même appel produit le comportement de l'objet réel. *Test* : il n'y a plus de
  `if` ni de `switch` sur le type ou le nom. *Piège* : garder un `instanceof` qui recrée le `if`.

### SOLID
- **S, responsabilité unique** : une classe n'a qu'une raison de changer. *Test* : décrire la classe
  sans dire « et ».
- **O, ouvert/fermé** : on ajoute un comportement en ajoutant du code, sans modifier l'existant. *Test* :
  ajouter un nouveau cas oblige-t-il à rouvrir une classe qui marche ?
- **L, substitution de Liskov** : toute sous-classe peut remplacer sa mère sans surprise. *Test* : les
  tests écrits pour la mère passent avec chaque enfant ; aucun enfant ne lève « non supporté ».
- **I, ségrégation des interfaces** : plusieurs petites interfaces valent mieux qu'une grosse. *Test* :
  aucune classe n'implémente une méthode vide pour faire plaisir au compilateur.
- **D, inversion des dépendances** : le code métier dépend d'abstractions, pas de détails. *Test* : on
  peut tester la classe en lui passant une autre implémentation, sans rien modifier.

### Design patterns
- **Strategy** : une famille d'algorithmes interchangeables derrière une même interface. Remède type à
  l'OCP quand un comportement dépend d'un type.
- **Factory** : un seul endroit sait quelle classe créer. Variante **Registry** : une table
  `clé → classe` à laquelle on ajoute une ligne pour chaque nouveau cas.
- **Template Method** : une classe abstraite fixe l'ordre des étapes, les sous-classes en redéfinissent
  certaines.
- **Adapter / composition** : envelopper un objet qu'on ne contrôle pas pour lui donner l'interface
  dont on a besoin.
- **Observer** : un sujet prévient une liste d'abonnés quand il change.
- **Injection de dépendances** : un objet reçoit ses collaborateurs (souvent par le constructeur) au
  lieu de les fabriquer. Une valeur par défaut garde l'appel existant compatible.

Exemple minimal, Strategy + Registry + injection (TypeScript) :

```ts
interface RegleTarif { prix(base: number): number; }
class TarifNormal implements RegleTarif { prix(base: number) { return base; } }
class TarifEtudiant implements RegleTarif { prix(base: number) { return base * 0.5; } }

// Registry : un nouveau type de client = une ligne ici, aucune autre classe modifiée.
const regles: { [type: string]: RegleTarif } = { etudiant: new TarifEtudiant() };
function regleDe(type: string): RegleTarif { return regles[type] || new TarifNormal(); }

class Caisse {
  // Injection : la caisse reçoit la Factory, avec une valeur par défaut.
  constructor(private choisir: (type: string) => RegleTarif = regleDe) {}
  encaisser(type: string, base: number) { return this.choisir(type).prix(base); }
}
```

## 5. Garde-fous contre la surconception

- Un pattern n'entre que s'il supprime un `if` répété, une duplication ou un couplage qu'on voit.
  « Ça pourrait servir un jour » n'est pas une raison (YAGNI).
- Pas de Singleton ni d'Observer « pour faire propre » : ils ajoutent de l'état partagé et des appels
  cachés.
- Une classe abstraite seulement si plusieurs classes partagent vraiment du code ; sinon une interface
  suffit.
- Respecter les contraintes du code existant : une classe qu'on n'a pas le droit de modifier se compose,
  elle ne s'hérite pas de force et on ne change pas ses attributs.
- Garder l'API publique existante (noms, signatures, valeurs de retour) tant que des appelants ou des
  tests en dépendent.

## 6. Avant de rendre

- [ ] Tous les tests passent, le Golden Master compris ; s'il a changé, le diff ne montre que le
      comportement voulu.
- [ ] Plus aucun `if` / `switch` sur un type ou un nom en dehors de la Factory.
- [ ] Ajouter un nouveau cas = un test + une classe + une ligne dans la Factory, rien d'autre.
- [ ] Chaque classe se décrit en une phrase sans « et ».
- [ ] Aucune sous-classe ne lève « non supporté » ni ne laisse une méthode vide.
- [ ] Le code métier ne crée pas lui-même ses dépendances.
- [ ] Le typage du langage passe sur les fichiers touchés.
- [ ] Dans la PR ou le compte rendu, chaque choix est relié à la notion qui le justifie (« une classe
      par type d'objet : Strategy, pour respecter l'OCP »).
