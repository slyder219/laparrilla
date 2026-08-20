# La Parrilla Steak House

A fast, responsive Vite + React rebuild of the La Parrilla Steak House website.

## Local development

```bash
npm install
npm run dev
```

## Deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the site whenever `main` is pushed. In the GitHub repository, set **Settings → Pages → Source** to **GitHub Actions**.

The Vite base is relative, so the build works both on a user/organization Pages domain and under a repository subpath.
