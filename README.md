# Shoren-Syi.github.io

Personal academic research monograph and bilingual (中文 / English) technical blog for [Shoren (@Shoren-Syi)](https://github.com/Shoren-Syi).

- **Live site**: https://shoren-syi.github.io (English: https://shoren-syi.github.io/en/)
- **Stack**: Astro 5, Markdown Content Collections, `@astrojs/rss`, `@astrojs/sitemap`, GitHub Pages Actions
- **Contact**: shoren986@gmail.com

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```

## Adding a Bilingual Article

Add paired Markdown files sharing the same `slug` under:

- `src/content/posts/zh/<slug>.md` (`lang: zh`)
- `src/content/posts/en/<slug>.md` (`lang: en`)

Push to `main` and GitHub Actions will automatically build and deploy to GitHub Pages.
