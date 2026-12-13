# Portfolio — Florian PINHEIRO

Portfolio de BUT Informatique (parcours Administration, gestion et exploitation des données) :
compétences, projets et SAE, avec pour chaque projet les compétences mobilisées.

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

- `skillGroups` : les compétences techniques et professionnelles ;
- `competencies` : les compétences du BUT (code et titre) ;
- `projects` : les projets (description en un ou plusieurs paragraphes, images, tags et
  compétences mobilisées). Le champ `evidence`
  permet d'ajouter, par compétence, une phrase sur ce que le projet démontre concrètement ;
- `education` et `experience` : la formation et l'expérience professionnelle (section Parcours).

Le CV se trouve dans `public/CV_Florian_PINHEIRO.pdf`.

Le site est servi sous `/Portfolio/` : ce sous-chemin est déclaré par `base` dans
`vite.config.js`. Si le dépôt est renommé, il faut le mettre à jour.
