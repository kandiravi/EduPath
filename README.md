# EduPath app (light theme)

Plain HTML, CSS and JavaScript. Open `index.html`: no server and no install needed. `EduPath_App.html` is the same app in one file, for sharing.

## Structure
- `index.html`: all page markup. Each page is a `<main class="view" id="view-…">`; `data-go="page"` on any button opens a page. Icons are one inline SVG sprite: `<svg class="icon"><use href="#icon-name"/></svg>`.
- `assets/css/styles.css`: design tokens in `:root` (colours, radii, shadows, spacing), shared components, header, footer and home page.
- `assets/css/app.css`: inside pages. It uses the tokens from `styles.css`, so change a colour once, there.
- `assets/css/controls.css` and `assets/js/controls.js`: every field, dropdown, checkbox, radio, file button, form message, expandable row, tooltip and scrollbar. The Reactor uses the same two files. Write a normal `<select>` anywhere, with or without `<optgroup>`, and it gets the themed list by itself; its value and `change` event work as usual.
- `assets/js/data.js`: data tables. `assets/js/app.js`: app logic (routing, roles, forms, languages). `assets/js/ui.js`: courses, site search, home page behaviour, header, footer.
- `reactor/reactor.html`: source of the Pathway Reactor. The app loads the generated `assets/js/reactor-src.js`.
- `tools/build.mjs`: run `node tools/build.mjs` after you edit any source file. It regenerates `reactor-src.js` and `EduPath_App.html`.

## Background picture
`assets/img/edu-bg-full.webp` is the supplied picture. The pages load four cuts of it: `edu-bg-top` and `edu-bg-bottom`, each with a `-mobile` version for screens up to 700 px. The rules are in the "Educational background picture" block at the end of `app.css`. To change the space for the closing scene, edit `--edu-scene`; for the white behind text, edit `--panel`.

## Settings to fill in
- Social links: `SOCIAL` at the top of `assets/js/ui.js`. Icons appear in the footer once an address is set.
- Downloads: put these beside `index.html`. The Super Admin pages link to them and they were not supplied:
  `EduPath_BRD_Redline.docx`, `EduPath_Binding_Audit.xlsx`, `EduPath_Business_Plan.pptx`, `EduPath_Complete_Project_Documentation.docx`, `EduPath_Master_Data_Workbook.xlsx`.
- Privacy and Terms pages are draft wording. Have them reviewed before launch.
- Learner numbers, ratings and stories on the home page are samples and are labelled so.
- Photos in `assets/img/` were cut from the design picture. Replace them with originals, using the same file names.

Breakpoints: 1080, 860 and 600 px. Font: Plus Jakarta Sans (Google Fonts), with a system fallback offline.
