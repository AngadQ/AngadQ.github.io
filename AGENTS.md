## Development

### Repository scope

- The only working repository is `/home/angad-kochhar/Projects/astro/AngadQ.github.io-cleanup`.
- Never read from, write to, run commands in, or otherwise modify `/home/angad-kochhar/Projects/astro/AngadQ.github.io`; it is a legacy backup.
- Run commands from the cleanup repository root unless a task explicitly requires a subdirectory.
- Preserve unrelated worktree changes. Check `git status` and inspect relevant diffs before editing.
- Never add credentials, private keys, tokens, environment files, or other secrets to source control. Treat the repository and the generated GitHub Pages site as public.

### Project overview

- This is a static Astro academic portfolio deployed to `https://angadq.github.io` with GitHub Pages.
- `src/pages/index.astro` defines homepage content and section order.
- `src/pages/[section].astro` generates the Education, Experience, Research, Projects, and Activities listing pages.
- `src/data/portfolio.ts` is the primary editable source for profile, news, skills, education, experience, research, project, and activity content.
- `src/components/` contains shared Astro components, `src/styles/global.css` contains global styling, and `public/` contains files copied directly into the built site.
- `.github/workflows/deploy.yml` builds and deploys pushes to `master`.

### Commands

- Install dependencies with `npm install`.
- Create a production build with `npm run build`.
- Run Astro CLI commands through `npm run astro -- <command>` or `npx astro <command>`.

When starting the dev server, use background mode:

```
npx astro dev --background
```

Manage the background server with `npx astro dev stop`, `npx astro dev status`, and `npx astro dev logs`.

Before handing off code changes, run `npm run build`. Do not commit, push, deploy, change repository visibility, or modify GitHub settings unless the user explicitly requests it.

## Content and implementation conventions

- Keep portfolio content in `src/data/portfolio.ts` rather than duplicating it in page templates.
- Use `visible` to control whether sections and work items appear, `featured` to control homepage inclusion, and `detailPage` to control dedicated work-item routes.
- Homepage section position is determined by block order in `src/pages/index.astro`.
- Preserve accessible landmarks, heading order, labels, alternate text, keyboard focus behavior, and responsive styles when changing UI.
- Keep `# Astro Starter Kit: Minimal` in `README.md`. Add project-specific documentation under `# Angad Kochhar — academic portfolio`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
