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
3. Set the project’s Actions variable `VITE_SHARED_SITE_ORIGIN` to `https://flaviutamas.com`. Pass it to the build as in the [Vite example](https://github.com/flaviut/gridfinity-socket-tray/blob/main/vite.config.ts). When set, load `/shared/theme.css` and `/shared/analytics.js` from that origin. When unset, keep local styles and omit the tracker so forks run independently.
4. Link the live site under **Projects** in [`src/pages/index.astro`](src/pages/index.astro). Follow the [published copy rule](AGENTS.md).

Edit [`public/shared/theme.css`](public/shared/theme.css) for typography, paper, and colors; keep layout and controls in each project. [`public/shared/analytics.js`](public/shared/analytics.js) owns the GoatCounter endpoint and reports each page by path. Deploy this repo to update both assets without rebuilding the sub-sites.
