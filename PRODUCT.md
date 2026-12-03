# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Recruiters and hiring engineers**, mostly arriving from LinkedIn and GitHub. They are sizing Daryl up for **data / ML engineering** and **quant / FinTech** work, usually in a quick scan between other candidates. Daryl is not actively job hunting, so the site is a standing portfolio, not a campaign.
- **Personal visitors** (friends, people met in person, Instagram followers) who want to see who Daryl is and what he notices. Treated as equally important to recruiters.

## Product Purpose

A personal site for Daryl Lai, an Applied Computing (FinTech) undergraduate at SIT in Singapore. One site, two modes:

- **Work** shows what Daryl builds: projects, experience, skills, credentials, contact. Default on a first visit.
- **Lens** shows what Daryl sees: travel photography arranged as trip collections, each opening into its own gallery.

Success: a recruiter understands within a minute what Daryl builds and how well, and can reach the code; a personal visitor can lose a few minutes in the photos. Neither audience should feel they left for a different site.

## Positioning

Someone who builds data, ML and quant systems and also shoots photographs, shown as two sides of one person rather than a portfolio with a photography page bolted on. The hero line "I turn data into decisions." is Daryl's own and stays.

## Operating Context

- Recruiters arrive from a LinkedIn profile or the GitHub profile (github.com/StocialAbyss), often on a phone, and click through to repos and READMEs to check depth.
- Featured projects link out to GitHub; each has a short project page that reuses its README content.
- Photography links out to Instagram [@dryl.jpeg](https://www.instagram.com/dryl.jpeg/).
- The site is deployed on Vercel from this repo.

## Capabilities and Constraints

- **Two modes, one site.** A Work / Lens toggle in the nav switches the whole site. Each mode has its own URLs (`/`, `/work/<slug>` and `/lens`, `/lens/<trip>`), so either can be shared directly. The last mode is remembered in the browser; a shared link always opens the mode in its URL.
- **Shared in both modes:** the nav, Daryl's name, the contact links and the URL structure.
- **Content lives in data files** (`content/projects.ts`, `content/collections.ts`), so adding a project or trip never means touching layout code.
- **Photos:** exported around 2400 px on the long edge, about 500 KB or less each, with GPS data stripped before upload.
- **Stack (existing):** Next.js App Router, TypeScript, Tailwind CSS, Vercel.
- **Terminology:** "Work" and "Lens" are the mode names; a trip in Lens is a "collection".
- **Lens is personal only.** Daryl does not offer photography services; Lens must not read as a booking or commission page.
- **Open decisions:** whether the ACRA internship project stays on the site; the final credentials list (must match LinkedIn); which photos, covers and intros each collection gets.

## Brand Commitments

- Name: Daryl Lai (full name Daryl Lai Weng Hong).
- Hero line: "I turn data into decisions."
- Voice: first person, plain and direct.

## Evidence on Hand

- **Featured projects** (public repos): Quant Kings, RoofLens SG, InclusiveSpace, Breathless.
- **More projects:** KiasuKash, MRT Route Finder, Fraud Review Platform, HDB Resale Price Analysis, Airline Review Sentiment; ACRA ML Risk Profiling and Company Database Tracker have no repo (description only).
- **Experience:** AIA Student Advisor (Sep 2026 to present), AIA FinTech Intern (May–Aug 2026), SAF 41 SAR Combat Engineer Corporal (Jul 2023–May 2025), I-Magination Solutions attachment (Dec 2022–Feb 2023), ACRA Machine Learning Intern (Jul–Nov 2022). Education: SIT, Temasek Polytechnic.
- **Photos:** five edited trip folders in `Desktop\EditedPhotos` (Taiwan 2024, Hong Kong 2024, Qingyuan 2024, Chongqing 2024, Taiwan 2022); nine existing photos in `public/photography/`; portrait at `public/portrait.jpg`.
- **Absent:** no testimonials, no metrics beyond what each project's README states, and no RoofLens app screenshot yet. Do not invent any of these.

## Product Principles

1. **Work leads, Lens rewards.** Recruiters land in Work by default; Lens is one click away and always discoverable, never hidden.
2. **Show the code, not claims.** Every project points to something real: a repo, a README, a screenshot. No inflated outcomes.
3. **One person, two sides.** Switching modes should feel like changing a camera setting, not leaving the site.
4. **Edit tightly.** Fewer, stronger projects and photos beat completeness: four featured projects, and 8 to 20 photos per collection.
5. **Content is data.** New projects and trips are added in data files, not layout code.

## Accessibility & Inclusion

- The mode toggle is a real, keyboard-operable button that announces which mode is active.
- Mode transitions and scroll effects are turned off for visitors who set "reduce motion".
- Gallery lightbox works with the keyboard (arrow keys) and with swipe.
