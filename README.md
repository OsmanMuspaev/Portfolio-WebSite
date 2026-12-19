# Osman Nuri — Portfolio

Russian and English portfolio with Eclipse and Sakura themes. Browse 16 projects, including 10 Mac apps, as illustrated cards or a list. The graphics lab has three interactive scenes.

## Local development

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev`. Use the HTTP address printed by Vite. Opening the source files directly skips module bundling and may prevent browser texture uploads.

`npm run build` type-checks the lab and generates both pages in `dist/`. Use `npm run preview` to test that output. Vite uses relative paths for GitHub Pages project URLs.

## Editing

- [Architecture](docs/architecture.md) covers the pages, graphics and accessibility fallbacks.
- [Content maintenance](docs/content-maintenance.md) covers the project catalog and profile.
- [Apple Buttons 1.0.0](https://github.com/millkivey/apple-buttons) and [Liquid Glass 1.4.1](https://github.com/millkivey/liquid-glass) are vendored locally. Manrope is self-hosted. See `public/licenses/` for the notices included in the build.
