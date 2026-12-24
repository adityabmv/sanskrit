# Indra·Varuni

A one-page "launching soon" site for a new organisation.

The whole site is two HTML files and a favicon. No build step, no dependencies, no
JavaScript beyond a one-liner that stamps the year.

```
.
├── index.html        the site
├── 404.html          styled "not found" page
├── assets/favicon.svg
└── .github/workflows/pages.yml   GitHub Pages deployment
```

## Preview

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

Pushes to `main` deploy automatically via `.github/workflows/pages.yml`. To enable it, go to
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

> The repository is **private**, and GitHub Pages can only publish from a private repository
> on a Pro, Team, or Enterprise plan. On the Free plan, make the repository public instead.
> Either way the site itself needs no changes.

The site will be at `https://adityabmv.github.io/indra-varuni/`.

## Editing

Everything is in `index.html`. The bits to change are marked with `<!-- TODO: -->`:

- the org name (`<title>` and `<h1>`)
- the two buttons in `.links` — the email address is a placeholder (`hello@example.com`)
- the colour palette — the CSS variables at the top of the `<style>` block; the site follows
  your OS light/dark setting automatically

`404.html` uses absolute paths (`/indra-varuni/...`) because GitHub serves it for any missing
URL under the site root. Update that prefix if the repository is renamed.

## License

MIT — see [LICENSE](LICENSE).
