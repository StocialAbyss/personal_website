# Portfolio Website Redesign Plan

Dec 3, 2026 · @Daryl

## Concept

One site, two modes: **Work** shows what Daryl builds, **Lens** shows what he sees. A single toggle in the nav restyles the whole site, so it feels like flipping a camera from one setting to another rather than leaving for a different page.

- **Audience:** recruiters and personal visitors equally. Work mode is the default on first visit, because most traffic will come from LinkedIn and GitHub.
- **Work mode:** light, clean, data-driven. Projects first, then experience, skills and contact.
- **Lens mode:** dark, image-led, quiet type. Trips as collections, each opening into a gallery.
- **What stays the same in both:** the nav, Daryl's name, the contact links, and the URL structure, so a visitor never feels lost.

## What to keep, update and remove

The current site at [daryllaiwh.vercel.app](https://daryllaiwh.vercel.app) has a strong hero and a clear structure, but its projects stop at 2023 and none of this year's work appears.

| Section today | Verdict | Change |
| --- | --- | --- |
| Hero: "I turn data into decisions." | Keep | Keep the line. Swap the toolkit strip for the current stack (Python, SQL, PySpark, AWS, PostgreSQL, Java). |
| Featured work: ACRA risk profiling, Airline sentiment, Company Database Tracker | Update | Lead with Quant Kings, RoofLens, InclusiveSpace and Breathless. Move the three current projects to a smaller "Earlier work" list. |
| Experience: AIA, SAF, I-Magination, ACRA | Keep | Add the AIA Student Advisor role (Sep 2026 to present), which is missing. |
| Current toolkit | Update | C# and Google Cloud lead today. Regroup into Data, Backend, Cloud and Tools, matching the GitHub profile. |
| Credentials | Check | The site lists AWS Cloud Practitioner, Google Cloud Fundamentals and NVIDIA Deep Learning, which LinkedIn does not show. Bloomberg Market Concepts is on LinkedIn but not here. Make the two match. |
| Photography: "Through my lens", 4 photos | Replace | Becomes the whole of Lens mode. The Instagram handle renders as a bare "@" with no name after it. |
| Contact: email, LinkedIn, GitHub | Keep | Add Instagram in Lens mode. |
| Repo: `.next` and `.claude` folders committed | Remove | Delete both from git and add them to `.gitignore`. |

## Work mode

Work mode is a single scrolling page in five sections, with each featured project linking out to its GitHub repo and README.

1. **Hero:** "I turn data into decisions.", one line on who Daryl is, buttons for *See my work* and *Say hello*, and the mode toggle visible in the nav.
2. **Featured projects:** four large cards, each with a screenshot, a one-line outcome, tech tags and a GitHub link.
3. **More projects:** a compact list or a collapsible grid, like the GitHub profile.
4. **Experience and education:** a timeline of roles, then SIT and Temasek Poly.
5. **Skills, credentials and contact.**

| Project | Tier | Card picture | Link |
| --- | --- | --- | --- |
| Quant Kings | Featured | Model vs baseline chart | [repo](https://github.com/StocialAbyss/quant-kings) |
| RoofLens SG | Featured | Architecture diagram, or an app screenshot if one exists | [repo](https://github.com/BlueberryDealer/INF2003-RoofLens-SG) |
| InclusiveSpace | Featured | Landing page | [repo](https://github.com/StocialAbyss/inclusivespace) |
| Breathless | Featured | Main menu | [repo](https://github.com/StocialAbyss/breathless) |
| KiasuKash | More | Logo | [repo](https://github.com/StocialAbyss/kiasu-kash) |
| MRT Route Finder | More | Route screenshot | [repo](https://github.com/StocialAbyss/MRT-Route-Finder) |
| Fraud Review Platform | More | Not decided yet | [repo](https://github.com/BlueberryDealer/fraud-review-platform), now public |
| HDB Resale Price Analysis | More | Chart | [repo](https://github.com/StocialAbyss/singapore-hdb-resale-analysis) |
| Airline Review Sentiment | More | None | [repo](https://github.com/StocialAbyss/Airline-Review-Sentiment-Analysis) |
| ACRA ML Risk Profiling | More | None, internship work with no repo | Description only |
| Company Database Tracker | More | None | Description only |

Each featured card opens a short project page (`/work/<project>`) with the problem, what was built, the stack and two or three screenshots. That page reuses the README content, so it is written once.

## Lens mode

Lens mode opens on one full-screen photo, then a grid of trip collections; each collection opens into its own gallery.

1. **Lens home:** a full-bleed hero photo, a short line on why Daryl shoots, then the collection grid.
2. **Collection cards:** a cover photo, the place, the month and year, and the number of photos.
3. **Collection page** (`/lens/<trip>`): a short intro of two or three lines, then a masonry gallery that keeps each photo's own shape.
4. **Lightbox:** click any photo to view it full-screen, with arrow-key and swipe navigation and an optional caption.
5. **Footer:** a link to Instagram [@dryl.jpeg](https://www.instagram.com/dryl.jpeg/) and the contact links.

Starting collections: five trips from `Desktop\EditedPhotos`, which are already edited and ready to export.

| Order | Collection | Source folder | URL |
| --- | --- | --- | --- |
| 1 | Taiwan, 2024 | `EditedPhotos\PioneerTaiwan2024` | `/lens/taiwan-2024` |
| 2 | Hong Kong, 2024 | `EditedPhotos\HongKong` | `/lens/hong-kong-2024` |
| 3 | Qingyuan,2024 | `EditedPhotos\QingYuan,China` | `/lens/qingyuan` |
| 4 | Chongqing,2024 | `EditedPhotos\ChongQingChina` | `/lens/chongqing` |
| 5 | Taiwan, 2022 | `EditedPhotos\TaiwanOld` | `/lens/taiwan-2022` |

Collections are shown newest first, both in the Lens grid and in `content/collections.ts`.

JB 2025, Kukup, SgF1 2022 and the other trip folders on the Desktop can be added later as new collections.

Aim for 8 to 20 photos per collection. A tight edit of 12 strong photos reads better than 60 similar ones.

## The mode toggle

The toggle is a two-position switch in the nav, labelled **Work** and **Lens**. Flipping it changes the colours, type and content in one short transition, and the URL changes with it, so each mode can be shared on its own.

|  | Work mode | Lens mode |
| --- | --- | --- |
| URL | `/` and `/work/...` | `/lens` and `/lens/...` |
| Background | Off-white, as today | Near-black, so photos stand out |
| Accent | The current electric blue | A warm accent (e.g. amber) or none, letting photos carry the colour |
| Headings | A bold sans-serif, as today | A lighter or serif display face |
| Layout | Text and cards, dense | Full-bleed images, generous spacing |
| Nav links | Work · Experience · Contact | Collections · About · Instagram |

Behaviour:

- **Transition:** a quick cross-fade of about 300 to 400 ms, like a camera shutter or an aperture closing and opening. It is switched off for visitors who set "reduce motion".
- **Memory:** the site remembers the last mode in the browser. A shared link always opens the mode in its URL.
- **Discoverability:** the first time a visitor sees Work mode, a small hint next to the toggle says "Switch to Lens to see my photography", shown once.
- **Cross-links:** the Work page ends with a teaser of three photos and a link into Lens, and Lens ends with a link back to projects.
- **Accessibility:** the toggle is a real button with a clear label, works with the keyboard, and shows which mode is on.

## Technical plan

Keep the current stack (Next.js 15 App Router, TypeScript, Tailwind, Vercel) and move every piece of content into data files, so adding a project or a trip never means touching layout code.

- **Routes:** `app/(work)/page.tsx` and `app/(work)/work/[slug]/page.tsx` for Work; `app/lens/page.tsx` and `app/lens/[trip]/page.tsx` for Lens. Both share a root layout with the nav and toggle.
- **Theming:** two sets of CSS variables (colours, fonts, spacing) on the `<html>` element, switched by a `data-mode` attribute, so Tailwind classes stay the same in both modes.
- **Content:** `content/projects.ts` (title, tier, summary, stack, links, images) and `content/collections.ts` (slug, place, date, cover, photos with captions).
- **Photos:** stored in `public/lens/<trip>/`, shown with `next/image` for automatic resizing, lazy loading and blur placeholders. Export at about 2400 px on the long edge as JPEG or WebP, and keep each file under roughly 500 KB.
- **Photo metadata:** strip GPS location from the EXIF data before upload, so photos don't reveal where you live.
- **Performance:** aim for a Lighthouse score of 90+ on mobile; only the hero photo loads eagerly.
- **SEO and sharing:** a page title, description and Open Graph image for each project page and collection, so links preview well on LinkedIn.
- **Repo hygiene:** remove `.next` and `.claude` from git and add them to `.gitignore`.

## Build order in Claude Code

Build in six steps, checking the site with `npm run dev` and committing after each one, so a step that goes wrong is easy to undo.

1. **Set up:** open `personal_website` in Claude Code, run `npx impeccable skills install`, then `/impeccable init`. Paste the Concept and Toggle sections of this doc when it asks about the brand.
2. **Clean up:** "Remove `.next` and `.claude` from git, add them to `.gitignore`, and move all hard-coded project data into `content/projects.ts`."
3. **Mode system:** "Add Work and Lens modes using a `data-mode` attribute and two sets of CSS variables, with a nav toggle and routes at `/` and `/lens`. Remember the last mode, and respect reduced motion."
4. **Work mode:** "Rebuild the projects section from `content/projects.ts`: four featured cards linking to `/work/[slug]` pages, plus a collapsible More projects list." Then update the experience, skills and credentials.
5. **Lens mode:** "Build `/lens` with a hero photo and a collection grid from `content/collections.ts`, and `/lens/[trip]` with a masonry gallery and an accessible lightbox." Add one collection first, then the rest.
6. **Polish:** run `/impeccable critique`, then `/impeccable audit` for accessibility and performance, and `/impeccable polish`. Check it on your phone, then push and let Vercel deploy.

## Before building

These decisions and files are needed before steps 4 and 5; everything up to step 3 can start now.

- [ ] Pick 8 to 20 edited photos for each collection, plus one hero photo for Lens home.
- [ ] Choose a cover photo for each collection.
- [ ] Write a two-to-three-line intro for each trip (where, when, what caught your eye).
- [ ] Confirm the credentials list: are AWS Cloud Practitioner, Google Cloud Fundamentals and NVIDIA Deep Learning current? Then make LinkedIn and the site match.
- [ ] Decide whether internship work (the ACRA risk profiling project) stays on the site, since it was left off GitHub and the LinkedIn About section.
- [ ] Find an app screenshot of RoofLens for its card, if the team has one.
- [ ] Choose the Lens look: warm accent or monochrome, and serif or sans-serif headings.
