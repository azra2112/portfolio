# Azra Görür — Portfolio

## Run locally
Open `index.html` in a browser. No install or build step. (Google Fonts need an internet connection.)

## Replace images
1. Put your photos in `assets/images/` (for example `hero.jpg`).
2. Open `script.js` and fill in the `IMAGES` list at the top: `hero: "assets/images/hero.jpg"`.
3. Slots left as `""` show a designed grey placeholder with a label saying what image belongs there.

Suggested style: monochrome, desaturated, cool-toned. The CSS already applies a grayscale filter.
Use only images you have the right to use (Unsplash and Pexels are fine; check each licence).

## Edit content
- Text: edit `index.html`. Look for the `<!-- COMMENT -->` markers.
- Add a project: copy an `<article class="proj ...">` block in the Selected Work section. Set `data-status` to `progress`, `planned` or `academic` so filters and status stay accurate.
- Academic work: fill in the five fields (course, assignment, objective, methodology, deliverables) inside each `<details>` block.
- Links: the Contact section. LinkedIn and email come from your CV. Replace `YOUR-USERNAME` in the GitHub link.
- CV: replace `assets/Azra_Gorur_CV.pdf` (same file name keeps the link working).
- Colours: the `:root` block at the top of `styles.css`.

## Publish for free
Upload the whole folder to GitHub Pages, Netlify Drop or Cloudflare Pages.
