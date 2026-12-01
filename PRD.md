# PRD & Audit Final — litha-coffee-loading (v2.0.0)

## 1. Présentation & Objectif
Développer pour le défi **Litha Coffee Loading – Faites couler le café, pas les performances !** (20e édition de la Nuit de l'Info, partenaire **Litha Espresso Chartres**) un composant JavaScript réutilisable, personnalisable et publiable sur **npm**, offrant une expérience d'attente fidèle à l'identité de la marque sans dégrader les performances web.

## 2. Spécifications d'Identité Visuelle & Ergonomie
- **Système de couleurs vérifié WCAG 2.2 AA/AAA** :
  - Thème clair par défaut (`light`) : Surface `#FAF8F2`, texte principal `#132219` (`15.56:1`), secondaire `#3B5244` (`7.99:1`), accent `#0B663A` (`6.64:1`), bouton `#FFFFFF` sur `#0B663A` (`7.06:1`), bordure de piste `#738A7C` (`3.50:1`), bordures secondaires `#5B7566` (`4.73:1`).
  - Thème forêt sombre (`dark`) : Surface `#101C16`, texte `#EEF4F0` (`15.70:1`), secondaire `#B5C8BC` (`9.96:1`), accent `#4ADE80` (`10.05:1`), bouton `#0D1A14` sur `#4ADE80` (`10.26:1`), bordure de piste `#557564` (`3.43:1`), bordures secondaires `#688A77` (`4.58:1`).
- **Anatomie SVG unifiée (`viewBox="0 0 320 264"`, axe `cx = 166`)** :
  - Fond circulaire vert sauge (`#93A89A`) + panneau noyer (`#7C4A2D`).
  - Machine professionnelle verticale bicolore (façade blanche, flanc noir mat), trémie transparente avec grains animés en phase de mouture (`0–15 %`), panneau métallique flottant avec halo LED vert menthe (`#4ADE80`), écran tactile à 2 colonnes d'icônes, double buse chromée centrée et bac d'égouttage centré (`0 px` de décalage).
  - Verre conique transparent à double paroi avec `<clipPath>` interne et marquage blanc *Litha ESPRESSO – MADE WITH RESPECT* (`19.20:1` sur l'espresso `#1A0B05`).

## 3. Corrections Critiques Validées (Audit v1.1.0 -> v2.0.0)
- [x] **Élimination de la déformation `scaleY` (10×)** : remplacée par `transform: translate3d` dans un `<clipPath>` interne avec double vague et couche de crema indépendante.
- [x] **Suppression des espaces d'air (`13 px` flux / `9.6–13.7 px` gouttes)** : double flux étendu de `y = 139.5` à `y = 229` derrière le masque liquide ; gouttes indéterminées plongeant directement dans le liquide.
- [x] **Zéro repaint `background-position`** : animations 100 % sur le compositor thread (`transform` et `opacity` uniquement).
- [x] **Vapeur subtile sans chevauchement (`16 px`)** : 3 volutes fines filtrées par `feGaussianBlur(stdDeviation="1.5")`, pic d'opacité `24 %`, strictement confinées entre le bord du verre (`y = 170`) et le dessous des buses (`y = 140`), apparaissant progressivement après `45 %`.
- [x] **Zéro saut vertical (`CLS = 0`)** : remplacement du saut `+47.2 px` par un slot de pied réservé (`display: grid`) alternant entre les messages RSE et le bouton « Déguster ».
- [x] **Cibles tactiles et clavier** : tous les boutons harmonisés à `44×44 px` minimum avec `:hover`, `:active`, `:focus-visible`, et gestion native `<dialog>`.
- [x] **Reduced Motion** : arrêt complet des boucles, aucun flux figé en l'air, vapeur statique douce (`opacity: 0.25`) en état prêt.
- [x] **Zéro actif tiers non licencié** : 100 % SVG inline, Web Audio procédural, pile de polices système, licence MIT.

## 4. Commandes de vérification & publication
```sh
npm test
npm run pack:check
python3 -m http.server 4173
# Ouvrir http://localhost:4173/demo/ et http://localhost:4173/demo/#/defis
```
