# desaiut.github.io

Ops/SRE portfolio — **Astro + TypeScript + Tailwind**, static output → GitHub Pages.

Live: [utkarshdesai.dev](https://utkarshdesai.dev) (also [desaiut.github.io](https://desaiut.github.io)).

## Local preview

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static files → dist/
npm run preview  # serve dist/
```

## Résumé

- Printable page: `/resume.html` — browser **Print or save as PDF**
- Static download: [`Utkarsh-Desai-Resume.pdf`](./public/Utkarsh-Desai-Resume.pdf)
- Also linked from Contact and the ⌘K palette (`resume` / `resume pdf`)

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) builds on `main` and deploys `dist/` to GitHub Pages. `public/CNAME` and `public/.nojekyll` ship with the build.

## Content

Typed collections under `src/content/`:

- `work/` — selected work cards
- `experience/` — roles
- `certifications/` — certs, recognition, education
- `case-studies/` — long-form write-ups (e.g. Helm release-secret)
