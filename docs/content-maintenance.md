# Content maintenance

- Keep public profile details and project descriptions aligned with the current resume.
- Link project cards to their canonical repositories when available.
- Check contact links and external destinations when updating them.
- Treat the resume PDF as a local reference. It is excluded from Git by `.gitignore`.
- Keep source comments and repository documentation in English; visitor-facing copy remains Russian.

## Profile consistency

The local job-search workspace uses `../../master_profile.md` relative to the website root as its editorial source. Read the workspace profile before changing biographical claims. TestApp is a solo, non-commercial project confirmed by its author on 2026-11-16. There is no commercial work experience. Do not publish performance multipliers without reproducible benchmarks. Local content changes do not update the deployed GitHub Pages site until an explicitly authorized push.

## Project entries

Choose projects with a distinct use case and a concrete implementation detail that can be verified in the source or tests. Mention experimental features and unverified integration steps explicitly. Group related tools under one entry.

Update the card in `index.html`, the matching `CASE_STUDIES` entry in `js/main.js` and the illustration in `js/covers.js` together. Set `data-category` to `mac`, `dev` or `web`. The key must equal the card's `data-project`. Give each entry a Russian and an English introduction and implementation detail. Use a public GitHub owner/repository pair only after checking the destination. A null repository offers a Telegram contact link. Supply Eclipse defaults in the SVG and define the corresponding Sakura colors in `css/sakura.css`. Check the grid, list and dialog in each theme after edits.

## Availability and technology

The author is open to freelance commissions, remote roles and paid internships. This describes current availability only. Keep the introduction, contact copy and English versions in sync. For each expandable technology group, give an example from a project. Keep C# and Avalonia labeled as coursework.
