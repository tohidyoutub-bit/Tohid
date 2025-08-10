# Luna Moda — Women’s Clothing (HTML/CSS/JS)

A professional, responsive e‑commerce frontend for a women’s clothing brand. Pure HTML/CSS/JS, no build step.

## Quick start
- Open `index.html` in your browser.
- Or serve locally for best results:
  - Python: `python3 -m http.server 8080` then visit `http://localhost:8080`
  - Node: `npx serve@latest` then visit the printed URL

## Features
- Modern, accessible UI (semantic HTML, keyboard‑friendly, color contrast)
- Responsive layout, mobile drawer, sticky header
- Product grid with sorting, search, and filters (category, size, color, price)
- Product cards with sale badge, ratings, quick view modal
- Cart drawer with quantity update, remove, subtotal, localStorage persistence
- Newsletter signup (client‑side validation)

## Customize
- Update product data in `script.js` (`PRODUCTS` array)
- Adjust colors, spacing, fonts in `styles.css` (CSS variables)
- Replace hero/category images with your brand photography

## Structure
- `index.html` — markup and UI containers
- `styles.css` — theme variables, components, responsive layout
- `script.js` — data model, rendering, interactivity
- `PROMPT.md` — reusable prompt for extending the site

## License
MIT