# flaviutamas.com

Run the blog and calculators locally:

```sh
direnv allow  # Or enter the shell with nix develop
npm ci
npm run dev
```

`nix build` produces the static site in `result/`.

Push to `master` to publish to GitHub Pages.

Posts live in `_posts/`. Put images in `public/assets/images/` and run `make strip-metadata` in the dev shell before committing.

## Publish a sub-site

1. Name the repo after its URL path: `gridfinity-socket-tray` → `https://flaviutamas.com/gridfinity-socket-tray/`. Use relative asset URLs (Vite: `base: './'`).
2. Enable **Settings → Pages → GitHub Actions** and adapt the [socket tray workflow](https://github.com/flaviut/gridfinity-socket-tray/blob/main/.github/workflows/pages.yml) to publish the build. Leave the project’s custom domain blank.
3. Copy `theme.css` and `background.jpg` from [`public/shared/`](public/shared/) into the project and bundle them with its styles. Keep layout and controls in the project. Local builds and forks use the same theme without contacting this site.
4. Set the project’s Actions variable `VITE_SHARED_SITE_ORIGIN` to `https://flaviutamas.com`. The [Vite example](https://github.com/flaviut/gridfinity-socket-tray/blob/main/vite.config.ts) uses it to load GoatCounter and add a backlink in the official build.
5. Link the live site under **Projects** in [`src/pages/index.astro`](src/pages/index.astro). Follow the [published copy rule](AGENTS.md).

To update the theme, edit [`public/shared/theme.css`](public/shared/theme.css) here, then sync both theme files and redeploy each sub-site. To update GoatCounter, edit [`public/shared/analytics.js`](public/shared/analytics.js) and deploy this repo only.
