# EWSDC — Egypt Workforce & Skills Development Corporation

Static website for the **Egypt Workforce & Skills Development Corporation (EWSDC)**
(الشركة المصرية لتنمية المهارات والقوى العاملة) — a national workforce development and
industrial skills company building Egypt's workforce for Industry 4.0.

**Live site:** `https://<your-username>.github.io/<repo-name>/`

## Design

The identity is drawn from the world the organization works in: engineering drawings and the
shop floor. A blueprint grid and a drawing **title block** anchor the hero; a hazard-tape rule
divides sections; programs are catalogued as numbered modules (M-01 … M-08); and the signature
element is the **five-rung progression ladder** (Entrant → Operator → Technician → Engineer →
Leader), which makes the TVET premise visible: a certificate is a rung, not a dead end.

| Token | Value | Use |
|---|---|---|
| Ink | `#08182C` | Primary dark ground |
| Steel | `#123A5E` | Secondary band, headings |
| Blueprint line | `#4FB3D9` | Grid, rules, links |
| Safety amber | `#F2A81D` | Accent, calls to action, data |
| Nile green | `#1E8F63` | Green-transition programs |
| Paper | `#F1EFE9` | Light ground |

Type: **Chakra Petch** (display), **IBM Plex Sans** (body), **IBM Plex Mono** (labels and data),
**IBM Plex Sans Arabic** (Arabic slogan).

## Structure

```
index.html                  Single-page site
assets/style.css            All styles
assets/main.js              Nav, scroll reveal, count-up stats
favicon.svg
.nojekyll                   Serve files as-is on GitHub Pages
robots.txt
.github/workflows/pages.yml Auto-deploy on push to main
LICENSE
```

## Publish on GitHub Pages

1. Create a new repository on GitHub (public).
2. Upload every file in this folder to the repository root — including the hidden
   `.nojekyll` and `.github/` items.
3. Go to **Settings → Pages → Build and deployment** and set **Source** to
   **GitHub Actions**.
4. Push to `main`. The workflow publishes the site automatically; the URL appears
   under the **Actions** run and in **Settings → Pages**.

Command-line alternative:

```bash
git init
git add .
git commit -m "EWSDC website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Custom domain

Add a file named `CNAME` at the repository root containing your domain (e.g. `ewsdc.org`),
then set the same domain under **Settings → Pages → Custom domain**.

## Editing content

All copy lives in `index.html` — no build step, no dependencies. Edit, commit, push.

- Contact details: the `<footer>` block.
- Program modules: the `.modules` section.
- 2030 targets: the `data-count` attributes in the `.stats` block.

## License

Site code released under the MIT License. EWSDC name, logo, and content remain the
property of the Egypt Workforce & Skills Development Corporation.
