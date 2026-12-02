# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

### Common commands

```bash
npm run dev            # dev server with hot reload (http://localhost:4321)
npm run build          # static build into dist/
npm run preview        # serve dist/
npm run check          # astro check (types)
npm run format         # prettier --write src
npm run format:check   # what CI runs
```

There is no test suite; CI (`.github/workflows/pages.yml`) runs `format:check`, `check` and `build`.

### Architecture

Static Astro site deployed to GitHub Pages. It replaced a Django + Wagtail app (removed; see git history before the Astro migration), keeping its design, URLs (`/blog/<slug>/`, `/blog/rss.xml`) and Vue islands.

- `src/content.config.ts` — content collections: `blog` (one Markdown file per post, file name = slug) and `home` (single `src/content/home/index.md`: name, picture, bio).
- `src/data/site.json` — site title, author, email, favicon, footer links (formerly Wagtail `SiteSettings`). Import it via `@/lib/site` (typed, fills defaults), never directly: the CMS omits empty optional keys, so `email`/`shareImage`/`twitter`/`links` may be absent. Its image paths are relative to the JSON file (`../assets/site/...`) and are resolved by `src/lib/site-images.js` (`resolveSiteImage()`), since site.json is not a content collection. `getFaviconSet()` generates the 32/180/192/512 PNGs used by `BaseLayout`, the admin page, `/site.webmanifest` and the RSS channel `<image>`. Favicon uploads are raster only: Astro does not rasterize SVG by default.
- `src/components/Seo.astro` — all head meta (OG, Twitter, JSON-LD via `jsonLd` prop, `noindex`). Helpers in `src/lib/seo.js`. Share image: page `image` → for non-article pages the Site settings `shareImage`; posts without a hero image deliberately share without one. Home uses `shareImage ?? picture`.
- `src/lib/posts.js` — `getPublishedPosts()` (drops drafts and future-dated posts, newest first) and `paginate()` with `POSTS_PER_PAGE`. Always use these rather than `getCollection('blog')` directly.
- `src/lib/urls.js` — every internal link must go through `url()` / `postUrl()` / `listingUrl()` / `projectsUrl` / `projectUrl()` so the configured `base` is applied (the site may be served from `/<repo>/`).
- Projects: `projects` collection (one Markdown file per project in `src/content/projects/`, file name = slug; the body is the optional case study). `src/lib/projects.js` has `getPublishedProjects()` (drops drafts; featured, then `order`, then newest `startDate`), `hasCaseStudy()` (non-blank body) and `projectSchema()` (JSON-LD: `SoftwareSourceCode` when `repoUrl` is set, else `CreativeWork`). Always use these rather than `getCollection('projects')`. `/projects/` (`ProjectList.astro`, no pagination, `noindex` while empty) lists every published project; `/projects/<slug>/` is built only for projects with a case study. Seed entries are `example-*.md` with `draft: true`. Links that open a new tab use `ExternalLink.astro` (Lucide arrow icon + screen-reader "opens in new tab").
- Header nav in `BaseLayout.astro`: "Writing" (`/#writing`, current on `/`, `/page/*`, `/blog/*`) and "Projects" (hidden until a project is published), marked with `aria-current="page"`.
- Listing: `pages/index.astro` renders page 1, `pages/page/[page].astro` renders pages 2..N. `PostList.astro` puts the next page URL in `data-next-page`; the `PostFeed.vue` island fetches that page and appends its `[data-post-card]` elements (infinite scroll). Keep those data attributes intact.
- Vue islands in `src/islands/`: `ThemeToggle` (`client:only`, touches `document`), `PostFeed` (`client:visible`), `RssLink` (no directive, rendered to static HTML). `src/components/ui/` is shadcn-vue generated code.
- Plain scripts in `src/scripts/` (`main.js` page loader, `home.js` parallax + sticky footer) are bundled via `<script>` tags in the layout/page.
- Sveltia CMS (npm `@sveltia/cms`, version pinned by the lockfile) is mounted by the bare page `src/pages/admin/index.astro` with the typed config in `src/cms/config.ts` (`load_config_file: false`, so there is no `config.yml`). When changing a content schema in `content.config.ts`, update the matching CMS fields too. `output.omit_empty_optional_fields` is on, so a `required: false` CMS field must be `.optional()` or `.default()` in the schema (Zod `.optional()` rejects `''`/`null`). Collection `media_folder`s are relative to the entry file (`../../assets/...`) so uploaded images land where Astro's `image()` resolves them. `/admin/` is excluded from the sitemap.
- `astro.config.mjs` reads `SITE_URL` / `BASE_PATH` env vars, which the workflow fills from `actions/configure-pages`.

### Code style

Prettier (`.prettierrc`: no semicolons, single quotes, 120 columns, `prettier-plugin-astro`). `src/components/ui/` is excluded via `.prettierignore`.
