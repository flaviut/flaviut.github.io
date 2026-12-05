# flaviutamas.com

Run the blog and calculators locally:

```sh
direnv allow  # Or enter the shell with nix develop
npm ci
npm run dev
```

`nix build` produces the static site in `result/`.

Push to `master` to publish to GitHub Pages.

Posts live in `_posts/`. Put post images in `public/assets/images/` and run `make prepare-media` in the dev shell to generate previews and strip metadata.
