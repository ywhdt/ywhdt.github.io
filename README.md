# ywhdt.github.io

Static source for project websites published under `https://ywhdt.github.io/`.

## Projects

- [CalPace](https://ywhdt.github.io/calpace/) — Nutrition logging for iPhone and iPad. Home, support and privacy pages in Simplified Chinese and [English](https://ywhdt.github.io/calpace/en/).

- [Audelue](https://ywhdt.github.io/audelue/) — macOS captions; Simplified Chinese by default, with English under `/audelue/en/`.

- [PopTrans](https://ywhdt.github.io/poptrans/) — Simplified Chinese by default, with English under `/poptrans/en/`.
- [Skinfold](https://ywhdt.github.io/skinfold/) — English by default, with Simplified Chinese and Japanese locale paths.

The root URL intentionally has no project homepage and returns a neutral 404 page.

## Layout

```text
/<project>/
├── index.html
├── <locale>/index.html
├── support/index.html
├── privacy/index.html
└── assets/
```

CalPace public pages stay concise: product overview, essential support and privacy details only.
Keep price amounts, development notes and detailed testing instructions in the CalPace app repository.

Each project owns a permanent lowercase directory and keeps its pages and assets inside it. The
project root is its default language; other languages use explicit locale directories. Published
URLs remain stable.

Static compatibility pages under `/body-fat-calculator-site/` serve legacy Skinfold URLs
after the old project repository was deleted on 2026-10-10. Their canonical links point to
`/skinfold/`; keep these pages out of the sitemap. Skinfold's
public GitHub support links now use this repository's Issues, with `[Skinfold]` in new titles.

`404.html`, `robots.txt`, `sitemap.xml`, and `.nojekyll` are shared site infrastructure.

## Publishing

GitHub Pages publishes direct static files from the `main` branch and repository root. There is no
build step. Add only completed canonical pages to the shared `sitemap.xml`.
