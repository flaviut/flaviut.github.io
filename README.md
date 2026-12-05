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
