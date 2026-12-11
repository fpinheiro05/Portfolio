# Portfolio — Florian PINHEIRO

Portfolio de BUT Informatique (parcours Administration, gestion et exploitation des données) :
compétences, projets et SAE, avec une double lecture par compétences ou par projets.

En ligne : https://fpinheiro05.github.io/Portfolio/

## Stack

React 19, Vite, Tailwind CSS v4, icônes lucide-react.

## Commandes

```bash
npm install       # installer les dépendances
npm run dev       # serveur de développement
npm run build     # build de production dans dist/
npm run preview   # prévisualiser le build
npm run deploy    # build + publication sur GitHub Pages (branche gh-pages)
```

## Modifier le contenu

Tout le contenu est dans `src/App.jsx`, en haut du fichier :

- `competencies` : les compétences du BUT ;
- `projects` : les projets, leurs tags et les compétences mobilisées. Le champ `evidence`
  permet d'ajouter, par compétence, une phrase sur ce que le projet démontre concrètement ;
- `education` : le parcours de formation.

Le CV se trouve dans `public/CV_Florian_PINHEIRO.pdf`.

Le site est servi sous `/Portfolio/` : ce sous-chemin est déclaré par `base` dans
`vite.config.js`. Si le dépôt est renommé, il faut le mettre à jour.
