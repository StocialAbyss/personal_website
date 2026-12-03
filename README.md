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
  layout.tsx          # Root layout and metadata
  page.tsx            # Single-page composition
  globals.css         # Colour variables and shared utility classes
components/           # Navbar, Hero, Projects, About, Photography, Contact, Footer
content/
  projects.ts         # All project data (edit this to add or change projects)
hooks/
  useInView.ts        # IntersectionObserver hook for reveal animations
public/
  portrait.jpg
  photography/        # Photos used by the Photography section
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
  slug: "my-project",              // used for /work/<slug>
  title: "My Project",
  tier: "featured",                // "featured" | "more"
  context: "Personal project",
  summary: "One or two sentences on what it does.",
  highlights: ["Highlight one", "Highlight two"],
  stack: ["Python", "SQL"],
  links: { repo: "https://github.com/..." },
  images: [{ src: "/work/my-project/cover.png", alt: "..." }],
}
```

## Scripts

| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Serve production build   |
| `npm run lint`  | ESLint check             |
