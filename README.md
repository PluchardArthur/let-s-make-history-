# Let’s make history

Un jeu de cartes sur téléphone pour apprendre l'histoire des États-Unis, de 1776 à 1865. Première version jouable.

## Le principe

- Une carte, une crise, deux réponses : on glisse à gauche ou à droite.
- Quatre jauges à tenir : Trésor, Union, Opinion, Diplomatie. À zéro, c'est la crise et on rejoue l'époque.
- Après chaque choix, le jeu raconte ce qui s'est vraiment passé.
- À la fin de chaque époque, on remet des événements dans l'ordre. Ceux qui sont mal placés reviennent plus tard.
- Le journal garde tous les événements découverts.
- La progression s'enregistre toute seule après chaque geste, dans le navigateur. L'écran Sauvegarde donne un code pour la retrouver sur un autre appareil.

Il y a 35 événements répartis en 5 époques ; chaque partie en tire 6 par époque, en commençant par ceux qu'on n'a jamais vus.

Les personnages qui parlent sont fictifs, comme leurs répliques. Les faits racontés après chaque choix sont historiques ; les effets sur les jauges sont des choix de jeu.

## Lancer le jeu

Ouvrir `index.html` dans un navigateur. Il n'y a rien à installer.

## Les fichiers

| Fichier | Contenu |
| --- | --- |
| `cartes.js` | Les époques et les événements (tout le contenu historique) |
| `dessins.js` | Les personnages et les décors en SVG |
| `jeu.js` | Les règles et les écrans |
| `style.css` | L'apparence |

## Ajouter une carte

Dans `cartes.js`, copier une carte existante et changer son `id`. `g` est la réponse de gauche, `e` celle de droite, et `h` indique le choix de l'Histoire (`"g"` ou `"d"`). Les effets suivent l'ordre Trésor, Union, Opinion, Diplomatie. Les cartes sont rangées par date.

## Animer une carte

Dans `dessins.js`, `ANIMS` associe chaque événement à un ou plusieurs effets de `EFFETS` (neige, canons, pièces, feux…). Le décor et le personnage sont animés automatiquement.
