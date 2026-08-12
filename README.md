# satanzs.github.io

Personal GitHub Pages site, published directly from the repository root.

## Local preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deployment

GitHub Pages is configured with **Deploy from a branch**:

- Branch: `main`
- Folder: `/(root)`

### Publish changes

Commit and push changes to `main`. GitHub Pages will build and deploy the site
automatically.

```bash
git add .
git commit -m "Update site"
git push origin main
```

### Trigger a deployment manually

When there are no file changes, create an empty commit to trigger a new Pages
build:

```bash
git commit --allow-empty -m "Trigger GitHub Pages deployment"
git push origin main
```

### Check deployment status

Open the repository on GitHub and go to:

```text
Actions > pages build and deployment
```

The site is available at <https://satanzs.github.io/> after the build finishes.
