# Indra·Varuni — landing page template

A zero-dependency, zero-build static website for a project landing page. Designed to be
published on [GitHub Pages](https://pages.github.com/).

- **No build step.** The repository root *is* the site — push and it's live.
- **No dependencies.** Plain HTML, CSS, and vanilla JS. Nothing to install, nothing to audit.
- **No external requests.** No CDN fonts, no trackers, no CDN scripts. Works offline.
- **Responsive, accessible, and themeable.** Dark and light modes, keyboard navigation,
  `prefers-reduced-motion` support, and a skip link.

---

## Preview locally

There's nothing to install — just open the file:

```bash
open index.html
```

Or serve it (recommended, so relative paths and the dev server behave like production):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

### Option A — GitHub Actions (already configured)

The workflow at `.github/workflows/pages.yml` deploys the repository root to Pages on every
push to `main`. To turn it on:

1. Go to **Settings → Pages** → **Build and deployment**.
2. Under **Source**, choose **GitHub Actions**.
3. Save. The first workflow run publishes the site.

Your site will live at `https://adityabmv.github.io/indra-varuni/`.

### Option B — deploy from a branch

If you'd rather not use Actions: **Settings → Pages → Source → Deploy from a branch**,
choose `main` and `/ (root)`. GitHub will publish the files directly.

> **Note on private repositories.** This repository is currently **private**. GitHub Pages can
> only publish from a private repository on a **Pro, Team, or Enterprise** plan — on the Free
> plan the repository must be public. Once you've upgraded, choose either option above and
> the site will go live unchanged.

---

## Project structure

```
.
├── index.html              # The entire page
├── 404.html                # Styled "page not found" page
├── assets/
│   ├── css/styles.css      # All styles (tokens live at the top)
│   ├── js/main.js          # All behaviour
│   └── favicon.svg
├── .github/workflows/
│   └── pages.yml           # GitHub Pages deployment
└── LICENSE
```

---

## Customising it

### Change the colours

Every colour is a CSS custom property in `assets/css/styles.css` §1. Change them in one
place and the whole site follows:

```css
:root {
  --accent:   #7c8cff;   /* primary accent   */
  --accent-2: #38e0d0;   /* secondary accent */
  --gradient: linear-gradient(120deg, #7c8cff 0%, #38e0d0 100%);
}
```

There's a second block for the light theme:

```css
[data-theme="light"] {
  --accent:   #4f5fe0;
  --accent-2: #0d9488;
}
```

The wordmark and favicon use the same two hues — update `assets/favicon.svg` to match.

### Change the content

Everything is in `index.html`, and the placeholder sections are marked with `<!-- TODO: -->`:

| What | Where |
| --- | --- |
| Page title and meta description | `<title>` and `<meta name="description">` in `<head>` |
| Hero headline and lead | `.hero-title` and `.hero-lead` |
| Hero code sample | `.hero-visual .code-block` |
| Feature cards | `.feature-grid` — duplicate a `<article class="card feature-card">` to add more |
| Steps | `.steps` |
| Quick-start code | the `.code-panel` elements (the tabs are wired up in `main.js`) |
| Stats | `.stats` — edit the `data-count-to` and `data-suffix` attributes |
| About section | `.about-copy` and `.about-list` |
| FAQ | `.faq-list` — each `.faq-item` is one question |
| Footer links | `.footer-links` |

### Change the links

The GitHub URL appears in a few places. The quickest way to update all of them is to
search and replace `https://github.com/adityabmv/indra-varuni` in `index.html`:

```bash
grep -rn 'github.com/adityabmv/indra-varuni' index.html
```

### Add a webfont

The template deliberately ships without one so it makes zero external requests. To add
Inter, for example, add to `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;650;700&display=swap" rel="stylesheet">
```

and set `--font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;` in the tokens block.

### Use a custom domain

Add a `CNAME` file to the repository root containing your domain (e.g. `indra-varuni.dev`),
then point your DNS at GitHub's Pages servers and enable **Enforce HTTPS** in
**Settings → Pages**.

### Rename the repository

`404.html` uses absolute paths (`/indra-varuni/assets/...`) because GitHub serves it for
*any* missing URL under the site root. If you rename the repository or move to a custom
domain, update the `/indra-varuni` prefix in `404.html`.

---

## Accessibility notes

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a skip link.
- All interactive elements are reachable and operable by keyboard; the code tabs support
  the arrow keys, Home, and End, per the ARIA tabs pattern.
- The FAQ is a single-open accordion with `aria-expanded` state.
- Focus is visible everywhere via `:focus-visible`.
- Animation is disabled under `prefers-reduced-motion: reduce`.
- The theme is applied before first paint, so the page never flashes the wrong colours.

## Browser support

Any browser from 2021 onwards: Chrome 90+, Firefox 90+, Safari 15+, and their mobile
equivalents. The site uses CSS custom properties, `color-mix()`, `backdrop-filter`, and
`grid-template-rows: 0fr → 1fr` transitions (for the FAQ).

## License

MIT — see [LICENSE](LICENSE).
