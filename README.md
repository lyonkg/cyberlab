# CyberLab — Version d’aperçu gratuite

**CyberLab** est une plateforme interactive d’apprentissage de la cybersécurité en français, structurée du zéro absolu jusqu’au niveau expert (5 niveaux, 13 modules, 46 leçons, 24 labs simulés et 13 quiz).

Ce dépôt public contient **uniquement la version d’aperçu gratuite** publiée sur GitHub Pages :
- Page d’accueil et présentation du programme complet
- Diagnostic initial (10 questions de placement sur 5 niveaux)
- Aperçu gratuit du Module 1 (*Culture numérique de base* : 2 premières leçons + 1 lab interactif d’hygiène numérique)
- Page Sponsors

## Modèle économique (Freemium)

- **Aperçu gratuit** : accessible sans compte sur [https://lyonkg.github.io/cyberlab/](https://lyonkg.github.io/cyberlab/).
- **Version complète (licence payante)** : **29 €** (licence à vie, paiement unique — configurable via `VITE_PRICE_LABEL`). Donne accès aux 13 modules complets, aux 46 leçons, aux 24 labs interactifs, aux 13 quiz, au parcours guidé, au mode Mentor et aux certificats de niveau.
- Le contenu pédagogique complet et le code des labs avancés sont hébergés dans des dépôts privés séparés et ne sont jamais inclus dans ce dépôt public ni dans son bundle de production.

## Développement local

```bash
npm ci
npm run dev
```

## Tests, build et contrôle anti-fuite

```bash
npm test
npm run lint
VITE_BASE=/cyberlab/ npm run build
npm run check:leak
```

Le script `npm run check:leak` vérifie à la fois l’arborescence `src/` et le dossier compilé `dist/` pour garantir qu’aucun contenu premium (leçons, quiz, moteurs ou composants de labs payants, identifiants/titres de modules payants) n’est présent dans la version publique.

## Licence

Ce dépôt ne comporte pas encore de licence open source explicite (décision de licence à finaliser séparément).
