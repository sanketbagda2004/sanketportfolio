# Sanket Bagda Portfolio (desktop)

React + Vite + plain CSS, built from the Figma desktop frame.

## Setup
1. Export images from Figma into `public/images/` (see `public/images/README.txt`).
2. `npm install`
3. `npm run dev`  -> open the printed local URL
4. `npm run build` for production

## Notes
- Page background is `--bg` in `src/index.css` (inferred as #0d0d0d from a screenshot).
- Navbar and footer text styles are inferred from layer sizes; compare with Figma.
- Work-section rows scroll sideways (marquee). Remove `animation-name` in
  `.work__track--left` / `.work__track--right` to make them static.
