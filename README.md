# StreamFlix (HTML/CSS uniquement)

Projet vitrine inspiré de Netflix, en html/css/js avec l'API Movies

## Contenu
- Design system mobile‑first (variables CSS, reset, utilitaires)
- Pages: `index.html`, `movies.html`, `series.html`, `profile.html`
- Grilles responsive (Grid/Flex)
-thème smbre

## Structure
asset/css/
- reset.css
- variables.css 
- base.css 
- layout.css (grilles utilitaires: `.gallery`, `.grid`, `.stack`)
- components.css
- utilities.css (classes utilitaires)
- index.css, movies.css, series.css, profile.css (styles pour chaque pages)

## Utilisation
- Ouvrez simplement`index.html` dans un navigateur

## Notes techniques
- Mobile‑first avec (480, 768, 1024, 1280, 1536)
- Hover states et micro‑interactions légères

### Fichiers JS
- `asset/js/config.js`: clés et en‑têtes par défaut
- `asset/js/api.js`: utilitaires `fetchJson`, `posterUrl`
- `asset/js/render.js`: rendu des cartes avec `alt` et rôles ARIA
- `asset/js/app.js`: peuplement des rails/grilles selon `data-feed`

