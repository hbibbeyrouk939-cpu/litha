# Litha Coffee Loading · v2.0.0

> **Défi La Nuit de l'Info (20e édition)** — *Litha Coffee Loading : Faites couler le café, pas les performances !*
> Partenaire : **Litha Espresso Chartres** (Hub Lycée Fulbert) · Licence **MIT** · **0 dépendance**

- **Démo interactive & Comptoir** : `./demo/index.html` (ou URL Vercel déployée)
- **Hub de preuve Jury** : `./demo/index.html#/defis` (scénario de vérification en 15 secondes)

---

## Pourquoi cette version 2.0.0 ?

`litha-coffee-loading` transforme un temps de chargement web en une pause-café fidèle à l'identité de **Litha Espresso Chartres** sans jamais sacrifier les performances :

- **0 dépendance d'exécution** : module ESM pur + types TypeScript (`dist/litha.d.ts`) + Web Component natif `<litha-coffee-loader>`.
- **Identité Litha Espresso authentique** : illustration vectorielle `Inline SVG` originale représentant une machine professionnelle bicolore (blanc/noir), trémie à grains transparente, halo LED vert menthe (`#4ADE80`), double buse chromée et verre conique à double paroi portant le marquage blanc *Litha ESPRESSO – MADE WITH RESPECT*.
- **Animation 100 % GPU (60 FPS)** : élévation du liquide dans un `<clipPath>` interne par `transform: translate3d` (zéro déformation `scaleY`, zéro `background-position` repaint), double vague de surface, crema dorée, flux continu sans espace d'air et vapeur subtile filtrée par `feGaussianBlur`.
- **Accessibilité WCAG 2.2 AA/AAA & CLS = 0** : élément natif `<dialog>` (`showModal()`, focus trapping et restauration du focus), cibles tactiles `44×44 px`, zone de pied réservée (aucun saut de hauteur à 100 %), `aria-live="polite"`, et respect strict de `prefers-reduced-motion`.
- **Démarche RSE intégrée** : messages discrets (désactivables) mettant en valeur les 4 piliers de Litha Espresso (torréfaction aux granulés de bois, transport par voilier-cargo, emballages biosourcés, rémunération équitable).

---

## Installation

```sh
npm install litha-coffee-loading
```

Ou depuis l'archive générée par `npm pack` :

```sh
npm install ./litha-coffee-loading-2.0.0.tgz
```

---

## 3 façons rapides d'intégrer le composant

### 1. Suivi réel d'un `ReadableStream` via `track()`

```js
import { createLithaLoader } from 'litha-coffee-loading';

const coffee = createLithaLoader({
  theme: 'light',            // 'light' (#0B663A) | 'dark' (#4ADE80) | 'auto'
  beverage: 'espresso',      // 'espresso' | 'lungo' | 'cappuccino'
  presentation: 'adaptive',  // 'modal' | 'adaptive'
  showEcoTips: true,
});

const blob = await coffee.track(async (update) => {
  const response = await fetch('/api/catalogue');
  if (!response.ok) throw new Error('Échec du chargement');
  const total = Number(response.headers.get('content-length')) || 0;
  const reader = response.body.getReader();
  const chunks = [];
  let received = 0;

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.byteLength;
    update(total > 0 ? (100 * received) / total : null);
  }
  return new Blob(chunks);
}, 0);
```

### 2. Pilotage manuel (`show` / `setProgress` / `complete`)

```js
import { createLithaLoader, createCoffeePreview } from 'litha-coffee-loading';

const loader = createLithaLoader({
  accent: '#0B663A',
  paper: '#FAF8F2',
  autoClose: false,
});

loader.show(0);
loader.setProgress(48);
loader.setProgress(100);
loader.complete();

// Nettoyage au démontage de la vue
loader.destroy();

// Variante d'aperçu réutilisable hors modale
document.querySelector('#preview').append(createCoffeePreview({ level: 0.78 }));
```

### 3. Web Component universel (`<litha-coffee-loader>`)

Compatible HTML pur, React, Vue et Angular sans wrapper obligatoire :

```html
<script type="module">
  import 'litha-coffee-loading';
</script>

<litha-coffee-loader
  open
  progress="65"
  theme="light"
  beverage="espresso"
  presentation="adaptive">
</litha-coffee-loader>
```

---

## Options de configuration

| Option | Valeur par défaut | Description |
| :--- | :--- | :--- |
| `theme` | `'light'` | `'light'` (Crème `#FAF8F2` / Vert `#0B663A`), `'dark'` (Forêt `#101C16` / `#4ADE80`), ou `'auto'`. |
| `beverage` | `'espresso'` | `'espresso'`, `'lungo'` ou `'cappuccino'` (ajuste la crema/mousse et l'icône sur l'écran tactile). |
| `accent`, `paper` | `#0B663A`, `#FAF8F2` | Surcharge des jetons de couleur (également pilotables par `--litha-accent` et `--litha-paper`). |
| `presentation` | `'modal'` | En `'adaptive'`, Échap ou « En arrière-plan » réduit le loader en dock discret et plafonne à 99 % jusqu'au succès. |
| `showEcoTips` | `true` | Affiche les 4 engagements RSE de Litha Espresso pendant le chargement. |
| `ecoTips` | 4 piliers RSE | Tableau personnalisé `{ icon: 'wood' \| 'sail' \| 'leaf' \| 'handshake', text: string }`. |
| `sound` | `false` | Son d'extraction synthétisé en pur Web Audio API (muet par défaut, bouton clavier `44×44 px`). |
| `showDelay` | `120` | Délai en ms avant apparition (évite tout flash pour les réponses rapides en mémoire). |
| `autoClose` | `true` | Fermeture automatique après `closeDelay` ms à la fin de l'extraction. |
| `closeDelay` | `1250` | Durée d'affichage de l'état prêt à être dégusté en ms. |
| `labels` | Libellés français | Surcharge partielle de tous les textes accessibles. |
| `mount`, `nonce` | `document.body`, `undefined` | Conteneur de montage et nonce CSP pour la feuille de style Shadow DOM. |

---

## Accessibilité (WCAG 2.2) & Tests

- **Dialogue natif** : piège de focus clavier via `<dialog.showModal()>` et retour automatique du focus au déclencheur à la fermeture.
- **Contraste vérifié** : texte principal `15.56:1` (clair) / `15.70:1` (sombre), piste de progression `≥ 3.43:1` (WCAG 1.4.11), cibles tactiles `44×44 px`.
- **Réduction de mouvement** : sous `prefers-reduced-motion: reduce`, toutes les boucles s'arrêtent proprement sans flux figé en l'air, avec une vapeur statique douce (`opacity: 0.25`) lorsque le café est prêt.
- **Tests unitaires** : exécutez `npm test` (`node --test`, zéro dépendance).

---

## Registre des actifs & licences (Anti-disqualification NDI)

| Actif | Origine | Licence |
| :--- | :--- | :--- |
| Illustration machine & verre double paroi | Générée à 100 % en `Inline SVG` dans `dist/litha.js` | MIT (création originale) |
| Icônes RSE (granulés, voilier, feuille, poignée de main) | Générées à 100 % en `Inline SVG` | MIT (création originale) |
| Son d'extraction optionnel | Synthèse procédurale `Web Audio API` (aucun fichier MP3/WAV) | MIT (code original) |
| Polices d'interface | Pile système (`system-ui`, zéro requête externe) | Natif navigateur |
