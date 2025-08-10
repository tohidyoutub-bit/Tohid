Professional Prompt: Women’s Clothing E‑Commerce Frontend (HTML/CSS/JS)

Objective
Design and implement a polished, conversion‑focused women’s fashion storefront using vanilla HTML, CSS, and JavaScript. Prioritize responsive design, accessibility, performance, and brand aesthetics that feel modern, feminine, and premium.

Audience & Tone
- Target: women 20–45 seeking versatile, high‑quality wardrobe staples
- Tone: refined, approachable, confident, minimal

Core Requirements
- Pages/Sections: header with navigation, hero, featured categories, product grid, filters, quick view modal, newsletter, footer, cart drawer
- Product UI: image, title, rating, price (with optional sale price), badges (e.g., “Sale”, “New”), sizes, colors
- Filtering: category, size, color, min/max price; search; sort (featured, price asc/desc, rating, newest)
- Cart: add, remove, update quantity; subtotal; localStorage persistence; cart icon count
- Accessibility: semantic structure, focus states, aria labels, keyboard operable modals/drawers, sufficient color contrast
- Responsive: mobile‑first; breakpoints at ~720px and ~1024px; mobile nav drawer; sticky header
- Performance: optimized images (object‑fit, dimensions), minimal JS/CSS, no heavy libraries
- SEO: descriptive title/description, alt text, clean headings, logical DOM order

Brand Direction
- Colors: warm neutrals and blush accents; emphasize a tasteful brand color for CTAs
- Typography: modern sans (e.g., Inter) + editorial serif for headlines (e.g., Playfair Display)
- Spacing: generous negative space; soft rounded corners; subtle shadows
- Motion: micro‑interactions on hover/focus; gentle transitions (no parallax)

Data Model
- Product fields: id, title, category, price, originalPrice?, rating (0–5), colors[], sizes[], image, description, createdAt

Deliverables
- `index.html` with all sections and aria hooks
- `styles.css` with CSS variables, layout, components, and responsive rules
- `script.js` with data, rendering, filters/sort/search, cart logic, quick view modal, and localStorage
- README with quick start and customization notes

Quality Checklist (must‑haves)
- No external frameworks; lighthouse‑friendly
- Works offline (no bundling required); open `index.html` directly
- Keyboard and screen‑reader accessible modals/drawers
- Clear empty states, validation for newsletter email
- Code is readable, well‑structured, and easy to extend

Stretch Ideas
- Favorites/wishlist
- Product detail page template
- Pagination or infinite scroll
- Color/size availability matrix and disabled chip states