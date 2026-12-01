# Alfin Syawalan — Portfolio

Next.js App Router, TypeScript, Tailwind CSS, GSAP / ScrollTrigger, and Lucide. Fonts are served locally with Fontsource.

## Local development

Requires Node.js 20.9 or newer.

```powershell
npm install
npm run dev
```

Open http://localhost:3000. Production preview: `npm run build`, then `npm start`.

## cPanel without Node.js

For upload-and-extract hosting, use `alfin-portfolio-cpanel.zip`, containing the
static production site with `index.html` at the archive root. Build it locally
with `npm run build:cpanel`; the output directory is `cpanel-dist/`. English and
Indonesian pages are exported separately with working language navigation.
See `DEPLOY_CPANEL.md` for upload steps, rebuilding, and static-server checks.
The earlier `alfin-portfolio-deploy.zip` contains source for Node.js hosting.

## Content

The completed `DATA_PORTOFOLIO_ALFIN (yg udah di isi).md` is the source for public facts. Both Hero and About import the owner-supplied `fp alfin.png` directly from the project root through `src/data/profile.ts`. Replace that file to update both portraits; no manual copy is needed. Next.js gives the imported image a content-based URL when it changes. The intake files and original photo are preserved.

| File                      | Content                                                                                       |
| ------------------------- | --------------------------------------------------------------------------------------------- |
| `src/data/profile.ts`     | Identity, biography, SEO, navigation, skills, experience, email and LinkedIn                  |
| `src/data/projects.ts`    | 9 featured and 6 supporting projects, status, contribution, process, outcomes and limitations |
| `src/data/credentials.ts` | 3 certification/training/test entries and 7 learning entries; public verification pending     |
| `src/data/portfolio.ts`   | Shared exports for content consumers                                                          |
| `src/data/demos.ts`       | Illustrative samples, separate from personal claims and project results                       |

The career focus is Software Engineering, followed by AI Engineering and Data Analytics. Telkom's actual position remains **Project Manager Intern**. Cloud labs are learning, AI Insight Builder is an internal local prototype, and MONA HI/Prime have separate implementation states. Unverified model scores, business impact, frameworks, release claims and unavailable links are omitted. No personal phone number or private company records are published.

The Hero portrait is a transparent cutout without a network overlay or frame. The About portrait retains its framed styling. Header and footer contain no owner-name wordmark. Toolkit cards start collapsed and expose a visible View/Hide toolkit action with a tool count. Back to top returns to the home Hero from any project. The logistics committee entry is omitted. The fire prediction project includes the owner-supplied HDBMS workflow and Gaussian-noise robustness testing, without fabricated scores.

Home order: Hero → Selected Work → About → Expertise → Experience → Recognition → Contact. The gallery supports category filters. Featured and supporting projects each use a horizontal scroll rail with touch/trackpad scrolling, a visible scrollbar, previous/next buttons, and Arrow/Home/End keyboard controls when the rail is focused. Filtering resets the affected rails to the beginning. Every project has a case-study page with an explicit contribution and scope. Existing project slugs remain valid. Awards are hidden; credential entries distinguish training and learning from professional certification and indicate pending verification.

To add approved project images, use the filenames listed in `FOTO_PROYEK.md` under `public/images/projects/`. Existing PNG/JPG/JPEG/WebP files are detected when the page is requested; no component edit is needed. Replaced files receive a versioned URL to avoid stale optimized-image caches. Rebuild and redeploy a published site after asset changes. Keep `liveUrl` and `repositoryUrl` null until an approved public link exists; missing links are hidden. Set a real origin in `profile.siteUrl` or `NEXT_PUBLIC_SITE_URL` after choosing a domain to enable canonical URLs and the sitemap. No domain is invented.

## Languages

The header EN/ID button changes server-rendered page content and client controls. English is the default. A Server Action stores the selection in the `portfolio-language` cookie for one year, preserving it across reloads and navigation. Theme preference is independent. The document language and description metadata follow the choice. Proper names, official role names, credential titles, and technology names retain their original spelling.

Translations live in `src/data/translations.ts`, `technical-translations.ts`, `localized-content.ts`, and `projects.id.ts`. Locale-aware pages render on request so new image files and language preference are available. No external translation service is used.

## Verification

```powershell
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

Playwright checks use the production build on port 3100 and installed headless Edge on Windows. On other systems install Chromium with `npx playwright install chromium` or select `PLAYWRIGHT_CHANNEL`. Tests cover project routes and responsive overflow, real content, filters, keyboard/menu focus, theme persistence, touch interactions, motion, 404, and social preview assets. Screenshots are saved under `test-results/`.

## Structure and interaction

- `components/sections/`: one component per home section; `work-gallery.tsx` owns gallery filtering.
- `components/visuals/`: independent code-native concept diagrams and sample interactions. These are **Illustrative Demo / Not Project Results**, never private screenshots.
- `components/motion/`: scoped GSAP, pointer surfaces, cursor and page transitions with cleanup. Reduced motion and coarse pointers are respected; no scroll hijacking.
- `styles/`: tokens, base, shell, hero, sections, demos, projects and case studies.
- `public/images/CREDITS.md`: current photograph provenance and archived stock attribution.

No forms, tracking, external account connections, or live company-data access. Work remains local; nothing is committed, pushed, or deployed.
