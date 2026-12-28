# Center Automation website

Marketing site for [centerautomation.ai](https://centerautomation.ai), built with Astro and Tailwind CSS v4.

## Structure

- The site is available in English (`/`), Turkish (`/tr/`) and German (`/de/`). A flag language switcher sits on the right of the header. The home page shows the visitor's country language, whichever version was opened: Turkey and Azerbaijan get `/tr/`, Germany `/de/`, everyone else `/`. The country comes from the browser's time zone (`src/components/LanguageRedirect.astro`). A language picked in the switcher is remembered and always wins.
- `src/i18n/en.ts`, `tr.ts`, `de.ts` – all page copy, one file per language. `en.ts` defines the structure; the others must match it (TypeScript checks this).
- `src/components/HomePage.astro` – the one-page site: hero, audiences, problem, platform, services, process, why us, tools, FAQ, demo form. `src/pages/index.astro`, `src/pages/tr/index.astro` and `src/pages/de/index.astro` render it per language.
- `src/consts.ts` – site name, contact email, form endpoint and booking link.
- `src/layouts/BaseLayout.astro` – header (sticky nav + mobile menu), footer, fonts, icons.
- `src/components/Seo.astro` – meta tags, Open Graph and JSON-LD (Organization + optional extras such as FAQPage).
- `src/styles/global.css` – design tokens and shared utilities (`btn-*`, `eyebrow`, `container-page`).

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Start the dev server at `localhost:4321`  |
| `npm run build`   | Build the production site to `./dist/`    |
| `npm run preview` | Preview the build locally                 |
