# Pedro José Bidoggia — CV

Personal CV and portfolio website for **Pedro José Bidoggia**, Software Engineer focused on Go, microservices, automation, cloud services, and software quality.

This repository is intentionally lightweight: it is a static HTML, CSS, and JavaScript site with no build step or runtime dependencies.

## Resume downloads

- [English CV (PDF)](./assets/Pedro_Jose_Bidoggia_CV_English.pdf)
- [CV en español (PDF)](./assets/Pedro_Jose_Bidoggia_CV_Espanol.pdf)

## Browse locally

Opening an HTML file directly works, but a local HTTP server more closely matches how the site is served online:

```bash
git clone git@github.com:3lm0n0/MyCV.git
cd MyCV
python3 -m http.server 4173
```

Then open one of these URLs:

- `http://localhost:4173/` — redirects to the English portfolio
- `http://localhost:4173/theme-1/index.html` — English portfolio
- `http://localhost:4173/theme-1/es/index.html` — portfolio en español

## Repository layout

```text
assets/                       Exported CV PDFs
index.html                    Redirect to the English portfolio (site home)
theme-1/index.html            English portfolio
theme-1/es/index.html         Spanish portfolio
theme-1/assets/               Shared theme styles, scripts, images, and icons
.github/workflows/            Automated local-link validation
```

## Updating the CV

1. Replace the appropriate PDF in `assets/`, preserving the current filenames.
2. Update the matching portfolio page when its content changes:
   - English: `theme-1/index.html`
   - Español: `theme-1/es/index.html`
3. Start the local server and verify the language selector, contact links, and PDF download links.
4. Commit the changes. GitHub Actions checks that local HTML links and resources exist on each push and pull request.

## Tecnologías

HTML, CSS, vanilla JavaScript, and GitHub Actions.

---

## Español

Este repositorio contiene el CV y portafolio personal de Pedro José Bidoggia. Es un sitio estático: no requiere instalación de dependencias ni proceso de compilación.

Los PDFs actualizados se encuentran en [`assets/`](./assets/). Para previsualizar el sitio localmente, ejecutá `python3 -m http.server 4173` desde la raíz del repositorio y abrí las rutas indicadas arriba.
