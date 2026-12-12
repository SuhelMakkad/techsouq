# Techsouq

Techsouq's public-facing website and practical product-development blog, built with Astro, MDX, and Tailwind CSS. The blog includes a software cost calculator, customer portal brief builder, and website redirect-map planner.

## Local development

Use pnpm and a Node.js version matching the `engines.node` range in `package.json`. The project is verified with Node.js 24.18.0. Run commands from the project root.

```sh
pnpm install
pnpm exec astro dev --background
```

The development server normally runs at `http://localhost:4321`. Manage it with:

```sh
pnpm exec astro dev status
pnpm exec astro dev logs
pnpm exec astro dev stop
```

Build the site with `pnpm build`. The static output is written to `dist/`.

## Project structure

The source follows Hostleaf's shared-code and feature-module conventions while keeping Astro's file-based routes and content collections.

```text
src/
├── assets/
│   ├── blog/
│   └── fonts/roobert/
├── common/
│   ├── components/
│   │   └── layout/
│   ├── constants/site.ts
│   ├── styles/global.css
│   └── utils/
│       └── __test__/
├── content/blog/
├── content.config.ts
├── modules/
│   ├── marketing/
│   │   ├── assets/
│   │   └── pages/landing/
│   │       ├── index.astro
│   │       └── components/
│   └── blog/
│       ├── components/
│       ├── covers/
│       ├── lib/
│       │   ├── covers/
│       │   └── posts.ts
│       ├── utils/
│       │   └── __test__/
│       └── pages/
│           ├── list/index.astro
│           └── detail/
│               ├── index.astro
│               └── components/blog-post.astro
└── pages/
    ├── index.astro
    ├── blog/
    │   ├── index.astro
    │   └── [...id].astro
    └── robots.txt.ts
```

Shared components such as the brand, monogram, arrow icon, and formatted date belong in `src/common/components/`; the document head, header, and footer belong in its `layout/` directory. Site constants, global styles, and shared helpers also live under `common/`.

Headings are set in Roobert and body text in Inter. Roobert is a licensed typeface, so its files are not in the repository: put the licensed `.woff2` files in `src/assets/fonts/roobert/` and they are served automatically. Without them, headings fall back to Figtree.

Feature implementations live in `src/modules/`. Keep landing-page sections in the landing page's `components/` directory, reusable blog components in the blog module's `components/` directory, and article layout components beside the detail page. Collection and reading-time helpers belong in `modules/blog/lib/posts.ts`, and the kit that draws blog covers in `modules/blog/lib/covers/`, with one design per article in `modules/blog/covers/`; pure calculation and validation helpers belong in the module's `utils/` directory, such as `modules/blog/utils/`, or in `common/utils/` when more than one area uses them, with colocated tests under `__test__/`. Add directories only when they contain an implementation.

Keep `src/pages/` thin: route files import module page entrypoints directly, and the dynamic article route owns `getStaticPaths()` and URL parameter mapping. Avoid barrel files. Content collections, cover assets, and public files retain their Astro locations.

Use `@/` for shared imports, such as `@/components/layout/header.astro` and `@/styles/global.css`, and `@/modules/` for feature imports, such as `@/modules/blog/pages/list/index.astro`. These aliases map to `src/common/` and `src/modules/` respectively. Use kebab-case component filenames and PascalCase imported identifiers.

## Blog video explainers

The [video authoring guide](docs/blog-explainers.md) walks through the booking example, timing narration and captions, rendering with Remotion, and checking playback on phones. Shared scenes and [article-specific renderers](docs/blog-explainers.md#add-a-renderer) are discovered automatically. The site uses the exported videos directly. Install the separate dependencies in `tools/explainers/` only when working on videos.

## Code quality

Run `pnpm lint` to check JavaScript, TypeScript, and Astro files. Use `pnpm lint:fix` to apply available automatic fixes.

Run `pnpm test` for module utilities: blog tool calculations, brief generation, redirect validation, post features, sitemap dates, and blog covers in `src/modules/blog/utils/__test__/`, and the isometric projection helpers and licensed font loading in `src/common/utils/__test__/`. These use Node's built-in test runner and TypeScript stripping; no test framework is required. Tests import helpers with relative `.ts` paths so they run without resolving Astro's aliases.

Run `pnpm format` to format the project, or `pnpm format:check` to check formatting without changing files. Prettier supports Astro components and sorts Tailwind classes using the site's stylesheet. Markdown prose stays on one source line per paragraph.

Generated output, dependencies, and coverage are excluded from both tools. Prettier also leaves the package-manager lockfile and supplied SVG brand assets unchanged.

## Project enquiries

The homepage enquiry form posts directly to [Techsouq Project Enquiries](https://docs.google.com/forms/d/e/1FAIpQLSfarfqAQz8B0tYfhcw9bPqcGNjmEdp8b_CyID4hnY-3ymW4HA/viewform), owned by `makadsuhel11@gmail.com`. Use the [form editor and Responses tab](https://docs.google.com/forms/d/1dxTskOK7--oZiw-WygDG5GYwD_L1a0vF6Y1_FSaWKjo/edit) to manage the form and read enquiries. Responses are stored in Google Forms; a separate spreadsheet is not configured.

Keep the form published with responder access set to anyone with the link. Leave Google’s email collection, “Limit to 1 response”, and “View results summary” disabled. Email is collected through the required email question with email validation; name and project details are also required, while company is optional.

The public URLs and field mapping live in `src/modules/marketing/pages/landing/components/inquiry-form.astro`:

| Website field | Google Forms field |
| ------------- | ------------------ |
| Name          | `entry.1981866054` |
| Company       | `entry.622898311`  |
| Email         | `entry.1247774499` |
| Project       | `entry.928610320`  |

If you replace the form or recreate a question, use the editor’s **More → Pre-fill form** option, enter distinct sample values in all four fields, and select **Get link**. Match each sample value to its `entry.*` query parameter and update the component. Verify the submission URL against the published form’s HTML action. These identifiers are public configuration, not credentials; no API key or server environment variables are needed.

With JavaScript enabled, the website sends URL-encoded values using a credential-free `no-cors` POST and stays on the same page. Google’s opaque response does not let the website verify that a response was saved, so the acknowledgement does not claim confirmed receipt. The form retains entered values, blocks simultaneous submissions, and restores the submit button after completion, network failure, or a 15-second timeout. Requests are never retried automatically; a manual retry after an uncertain result may create a duplicate. Without JavaScript, the native form POST navigates to Google’s confirmation or validation page.

After changing the mapping or Google Form settings, send a clearly labelled test enquiry and verify its values in the Responses tab, including a blank company and multiline project details. Confirm the form remains accessible without signing in before deploying the site.

## Analytics

The [Techsouq GA4 property](https://analytics.google.com/analytics/web/#/a392586452p569271383/admin) has one production web stream (`G-KH5ZTX2QS7`). The site loads the tag when a visitor allows analytics and the document becomes visible. Visitors can change that choice in the footer and read the [website privacy notice](https://www.techsouqhq.com/privacy/). Withdrawal stops tracking, updates Google consent and clears GA cookies. Re-enabling analytics on the same page does not send another page view. A browser back/forward cache restoration starts a new view.

Keep Enhanced Measurement off in the stream so the site's event definitions control what gets reported. The site omits enquiry fields, search text, tool inputs, transcripts and generated documents from analytics. It strips fragments and arbitrary query parameters, limits external referrers to their origin and keeps only the path for same-site referrals. Use non-personal campaign labels for `utm_source`, `utm_medium`, `utm_campaign`, `utm_id`, `utm_content` and `utm_term`. Labels may contain up to 80 ASCII letters, digits, hyphens or underscores and must start with a letter or digit. The site drops labels with seven consecutive digits after removing separators. A valid slug can still identify someone, so never put personal details in campaign links.

The [Techsouq enquiry journey](https://analytics.google.com/analytics/web/#/analysis/a392586452p569271383/edit/bKwQhNYpRRKy5j8KGxY3uw) shows page views → enquiry section views → starts → submit attempts → dispatched requests. Its steps allow intervening events and break down results by device category. Use Path exploration with page paths or event names to see journeys through services, process pages, and guides before a visitor arrives at the form.

| Events | What they measure |
| --- | --- |
| `navigation_click`, `home_section_view`, `contact_cta_click` | Internal navigation, visible home section headings, and clicks into the enquiry section. |
| `service_view` | One view per service detail page, with its path in `destination`. |
| `contact_view`, `inquiry_start`, `inquiry_validation_error`, `inquiry_submit_attempt`, `inquiry_request_dispatched`, `inquiry_submit_error` | Enquiry reach, first nonblank input or valid submission, validation, submission, dispatch, and network or timeout errors. A dispatch means the browser completed the request to Google Forms. Check the Forms Responses tab for confirmed enquiries. |
| `phone_click` | Clicks on a phone link. The site cannot confirm a connected call. |
| `guide_filter`, `guide_search`, `zero_search_results`, `guide_scroll`, `guide_feature_click` | Topic selection, settled searches with result counts, searches returning no matches, article depth at 25/50/75/90%, and jumps to tools and videos. |
| `tool_start`, `tool_result`, `tool_export` | First interaction, first valid result, and copy or download actions from guide tools. |
| `video_start`, `video_progress`, `video_complete` | Video playback, 25/50/75% of distinct footage played since opt-in, and reaching the end. Skips and replays do not add progress. |
| `file_download`, `outbound_click` | Clicks on worksheets and other site downloads, and outbound link clicks grouped by destination domain. |

The site sends each `phone_click` and `inquiry_request_dispatched` so repeat actions are visible. To count each type of contact intent once per session, set its key event counting method in [GA4 Events](https://analytics.google.com/analytics/web/#/a392586452p569271383/admin/events/hub). Use Google Forms responses to count received enquiries. Reserve `generate_lead` and `qualify_lead` for confirmed receipt and qualification respectively. Register `results_count` as a custom metric in GA4 to report the number of matching guides.

Production tracking runs on `https://www.techsouqhq.com`. For a build with a dedicated test measurement ID, set `PUBLIC_GA_MEASUREMENT_ID` and `SITE_URL` to the test destination. A blank `PUBLIC_GA_MEASUREMENT_ID` disables collection. Astro development mode also disables it.

## Writing blog articles

Follow the [blog generation guide](docs/blog-generation-guide.md) for the full research, writing, interactive-tool, graphics, SEO, and validation workflow, including a reusable brief and generation request.

Add a kebab-case `.mdx` file to `src/content/blog/`. Its filename becomes its stable `/blog/<filename>/` URL. The collection schema is in `src/content.config.ts`; public routes and navigation are generated from the collection. Use `@/modules/blog/components/` imports for blog components and `@/components/` for shared components, and keep each prose paragraph on one source line.

Required frontmatter:

```yaml
title: A specific, useful article title
description: A clear explanation of the question this article helps answer.
pubDate: 2026-10-19
category: Product planning
heroImage: ../../assets/blog/article-slug.svg
heroImageAlt: A descriptive explanation of the graphic.
socialImage: /images/blog/article-slug.png
```

Use the actual publication date. Add `updatedDate` only after a substantive revision. The visible author and structured-data author are Techsouq. Reading time and the linked contents list are derived from the article; related posts appear automatically.

Explain assumptions, label fictional examples, and cite original sources beside factual claims. Add useful graphics and preserve complete explanations without JavaScript. Interactive components live in `src/modules/blog/components/`, with tested calculation and validation helpers in `src/modules/blog/utils/`. Tools run entirely in the browser and do not send or retain reader input after a refresh.

Each article's cover is drawn from a short design in `src/modules/blog/covers/<slug>.ts`, which names a layout and the words to show. After adding or changing a design, draw it:

```sh
pnpm covers article-slug
```

The command writes the cover file in `src/assets/blog/` and the matching 1200 × 630 social image in `public/images/blog/`; do not edit either by hand. It needs Chrome, Chromium, Edge, or Brave to draw the social image in the site's fonts, and reads `CHROME_PATH` when the browser is not in a usual place. `pnpm covers` with no slug redraws every cover, and `pnpm covers --metrics` measures the fonts again first, which is needed after the Roobert files are added or a font package changes. The guide's section 6 covers the layouts and the rules for what a cover shows.

## Production URLs and search indexing

The configured production origin is `https://www.techsouqhq.com`, matching the hosting redirect from `techsouqhq.com` to `www.techsouqhq.com`. Keep production `SITE_URL` overrides aligned with that destination so canonical URLs, social metadata, structured data, and sitemaps agree. Set `SITE_URL` in the build environment to override it. It must be an absolute HTTP(S) origin without a path, credentials, query, or fragment. Configuration reads the process environment; export the variable in your shell or hosting build settings.

```sh
SITE_URL=https://www.techsouqhq.com pnpm build
```

An explicit empty value supports local-only verification: `SITE_URL='' pnpm build`. This omits canonical URLs, absolute social-image URLs, sitemap generation, and the robots sitemap reference instead of substituting a fictitious domain. The site still renders normally. A missing variable uses the configured production origin.

Production builds include `/sitemap-index.xml`, `/sitemap-0.xml`, and `/robots.txt`. Articles include canonical URLs, social previews, `BlogPosting` structured data, and breadcrumbs. There is no RSS feed or search analytics integration in this version.

Article sitemap entries include `<lastmod>` from the latest of their publication date, substantive revision date (`updatedDate`), and the recorded shared article metadata change. The sitemap integration reads the dates already rendered in `BlogPosting` structured data; missing or invalid article dates fail the build. The homepage and blog listing omit `<lastmod>` until they have a reliable modification-date source. Rebuilding alone never advances these dates.

The shared date lives in `src/modules/blog/utils/article-lastmod.ts`, currently recording the successful deployment of the canonical/structured-data domain correction in commit `3f3d4c3` at `2026-10-22T08:23:02Z`. Advance it only when a significant shared change affects existing article pages, and record the reason. Keep article-specific revisions in `updatedDate`; a shared metadata correction does not change the visible editorial revision date. Never use build time, file modification times, or routine copyright/style changes as freshness signals.

After deployment, verify the homepage, blog index, and all article URLs return successful responses; confirm the canonical and social-image URLs use the intended origin. Check that robots rules permit crawling and the sitemap contains all articles. Use Google's Rich Results Test to inspect an article, verify the production property in Search Console, and submit `/sitemap-index.xml`. Monitor indexing, query impressions, and clicks to assess which articles need improvement; a sitemap submission does not guarantee indexing or rankings.
