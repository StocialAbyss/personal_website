# Personal Portfolio — Daryl Lai

Personal portfolio website built with Next.js 15, showcasing data & ML projects, photography, and background.

## Tech Stack

- **Framework** — Next.js 15 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS with a custom warm palette
- **Fonts** — Playfair Display (headings), DM Sans (body)
- **Animations** — `IntersectionObserver` hook + `requestAnimationFrame` for scroll-driven effects

## Project Structure

```
app/
  layout.tsx          # Root layout with font loading + global styles
  page.tsx            # Single-page composition
components/
  Navbar.tsx          # Sticky nav with scroll-aware background
  Hero.tsx            # Landing section
  About.tsx           # Bio + interest pills
  Projects.tsx        # Featured project + project grid
  Photography.tsx     # Auto-scrolling, draggable film strip
  Contact.tsx         # Contact links
  ParallaxBackground.tsx  # Scroll-driven concentric circle animation
  Footer.tsx
hooks/
  useInView.ts        # Bidirectional IntersectionObserver hook
public/
  portrait.jpg
  photography/        # Photo assets for film strip
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Projects

Projects are data-driven. Open `components/Projects.tsx` and add an entry to the `projects` array:

```ts
{
  context:     "academic",          // "internship" | "attachment" | "academic"
  org:         "SIT · MODULE",
  period:      "Jan 2025",
  title:       "Project Title",
  description: "Short description.",
  tech:        ["Python", "Flask"],
  highlight: {                      // optional
    type: "metrics",
    items: [
      { label: "Accuracy", value: "92%" },
    ],
  },
}
```

To promote a project to the featured slot, update the `featuredProject` object at the top of the same file.

## Adding Photos

Drop images into `public/photography/` and add entries to the `photos` array in `components/Photography.tsx`:

```ts
{ src: "/photography/filename.jpg", label: "Caption", category: "Street" }
```

## Design Tokens

Custom colors are defined in `tailwind.config.ts`:

| Token    | Hex       | Usage                        |
|----------|-----------|------------------------------|
| `ink`    | `#2C1A0E` | Primary text                 |
| `paper`  | `#F3E4C9` | Page background              |
| `muted`  | `#E8D4AE` | Subtle surface               |
| `border` | `#C8AB96` | Dividers, card borders       |
| `subtle` | `#6B4F3A` | Secondary text (WCAG AA)     |
| `clay`   | `#A98B76` | Accents, hover states        |

## Scripts

| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Serve production build   |
| `npm run lint`  | ESLint check             |
