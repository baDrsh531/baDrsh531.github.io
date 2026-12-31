# Portfolio — Badr Sahraoui

Site portfolio construit avec React + Vite, déployé automatiquement sur GitHub
Pages à chaque push sur `main`.

**En ligne :** https://baDrsh531.github.io

## Développement local

```bash
npm install
npm run dev      # http://localhost:5174
```

## Build

```bash
npm run build    # génère dist/
npm run preview  # sert dist/ localement
```

## Ajouter un projet

1. Crée `<nom>Project.js` à la racine, sur le modèle d'un projet existant : un
   objet bilingue (`fr`, `en`) avec les textes, les chiffres et les captures.
2. Place ses captures dans `public/screenshots/`.
3. Ajoute le projet à la liste `PROJECTS` de `App.jsx`, et sa ligne de sommaire
   dans `i18n.js` (`projects.summary`), dans les deux langues.

`ProjectCard.jsx` est partagé par tous les projets : seules les données changent.
Palette et thème (clair / sombre) se pilotent via les variables CSS `--pc-*`
documentées dans le fichier.

## Déploiement

Le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
construit le site et le publie sur GitHub Pages. Aucune action manuelle après le
push : l'URL se met à jour toute seule.
