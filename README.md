# Portfolio — Hamadoun CISSE

Site statique (HTML/CSS/JS, aucune dépendance). Mise en scène calquée sur jjettas.com ;
couleurs = uniquement la palette Dymo Labs (bleu nuit #2C2B3F, Kit Black #121619, bleu profond #111C36, blanc).
Pas de logo ni de maquettes Dymo Labs. Titres en Anton, texte en Inter.

Sections : hero sur fond blanc à motifs (buste détouré par IA de images/Hamadoun.jpg — `python outils/hero.py`, rembg en local —, carte à gauche, badge « 23 MODY » à droite) · projets phares
(défilement horizontal épinglé, cartes à retourner) · texte en points · citation lettre à lettre + polaroïds ·
sites web (pile de captures pilotée par le défilement) · galerie défilante · parcours / formation / compétences ·
pied de page avec carte menu.

- `index.html`, `css/style.css`, `js/main.js` (la liste des sites web est dans `js/main.js`, constante `SITES`)
- `images/photos/` — photos WebP (`python outils/photos.py`), détourages (`python outils/detourage.py`)
- `images/sites/` — captures des sites (`python outils/captures.py`, Playwright)

Aperçu local : `python -m http.server 5590 --bind 127.0.0.1` puis http://127.0.0.1:5590

## À compléter (TODO)
- CV PDF : généré par `python outils/cv.py` depuis `outils/cv.html` → `cv/Hamadoun-CISSE-CV.pdf` (lien dans le menu et le pied de page).
- Domaine définitif : remplacer `hamadoun23.github.io/PortfolioHamadoun` dans `index.html`, `sitemap.xml`, `robots.txt`.
- Orthographe « Valérie Tech » / « Valery Tech ».
- Vidéo Facebook : sujet et emplacement à préciser.
- Capture NDS Awards : ndsawards.ml ne répondait pas (10/12/2026), la carte utilise une photo.
- Après la soutenance du master : retirer « Soutenance à venir ».
