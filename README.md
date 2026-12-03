# Personal Portfolio — Daryl Lai

Personal portfolio website built with Next.js, showcasing data, ML and FinTech projects, experience and photography.

A redesign into two modes, **Work** and **Lens**, is in progress. See [Plan.md](Plan.md) for the plan and [PRODUCT.md](PRODUCT.md) for the product context used by the `impeccable` design skill.

## Tech Stack

- **Framework:** Next.js (App Router), deployed on Vercel
- **Language:** TypeScript
- **Styling:** Tailwind CSS plus CSS variables in `app/globals.css`

## Project Structure

```
app/
  layout.tsx          # Root layout: nav, footer, mode boot script
  globals.css         # Mode tokens (data-mode="work" | "lens") and shared classes
  (work)/page.tsx     # Work home: /
  (work)/work/[slug]/ # Featured project pages: /work/<slug>
  lens/page.tsx       # Lens home: /lens
components/           # Navbar, ModeToggle, Hero, Projects, About, Skills, LensTeaser, Contact, Footer
content/
  projects.ts         # All project data (edit this to add or change projects)
  profile.ts          # Experience, education, skills and credentials
lib/
  mode.ts             # Mode helpers and the boot script
  modeTransition.ts   # Aperture view transition for the toggle
public/
  work/<slug>/        # Project screenshots, charts and share images (og.jpg)
  photography/        # Photos used by Lens and the Lens teaser
.claude/
  skills/impeccable/  # impeccable design skill for Claude Code
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Projects

Projects are data-driven. Add an entry to the `projects` array in `content/projects.ts`:

```ts
{
  slug: "my-project",              // featured projects get /work/my-project
  title: "My Project",
  tier: "featured",                // "featured" | "more"
  context: "Course or setting",
  outcome: "One line on what it achieved.",
  problem: "Featured only: the problem it solves.",
  built: ["Featured only: what was built, one point per item."],
  stack: ["Python", "SQL"],
  links: { repo: "https://github.com/..." },
  images: [{ src: "/work/my-project/cover.webp", alt: "...", width: 1600, height: 1000, fit: "cover" }],
}
```

Featured projects also need a 1200x630 `public/work/<slug>/og.jpg` for link previews.

## Scripts

| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Serve production build   |
| `npm run lint`  | ESLint check             |
