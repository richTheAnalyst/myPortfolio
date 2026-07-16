# Portfolio

A dark, code-editor-inspired portfolio site built with Next.js (App Router),
TypeScript, and Tailwind CSS. No external UI/animation libraries beyond
`lucide-react` for icons — light, fast, and easy to keep customizing.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize your content

Everything personal lives in **one file**: `lib/data.ts`.

- `profile` — your name, role, bio, email, resume link, social links
- `skills` — grouped list of skills shown in the "skills.json" block
- `projects` — your project cards (name, description, tech, links, status)
- `timeline` — your education / work / achievements shown as a "git log"

You generally won't need to touch anything else to make this "yours" — just
edit the values in that file and save.

### Swap the resume link
Set `profile.resumeUrl` in `lib/data.ts` to a hosted PDF (e.g. upload to
`/public/resume.pdf` and set it to `"/resume.pdf"`).

### Change the color palette
Colors are defined as design tokens in `tailwind.config.ts` under
`theme.extend.colors` (`ink`, `text`, `accent`, `amber`, `mint`). Change the
hex values there and the whole site updates.

### Sections
Each section is its own component in `components/`:
`Hero.tsx`, `About.tsx`, `Skills.tsx`, `Projects.tsx`, `Timeline.tsx`,
`Contact.tsx`, `Nav.tsx`, `Footer.tsx`. Reorder, remove, or duplicate them in
`app/page.tsx`.

## Deploy

The easiest option is [Vercel](https://vercel.com) (made by the creators of
Next.js):

1. Push this project to a GitHub repo.
2. Go to vercel.com → "Add New Project" → import the repo.
3. Leave the defaults (it auto-detects Next.js) → Deploy.

You'll get a free `.vercel.app` URL, and can attach a custom domain later.

## Notes

- Animations respect `prefers-reduced-motion`.
- Built with the Next.js App Router (`app/` directory), Tailwind CSS v3, and
  `lucide-react` icons.
- Fonts: Inter (body) + JetBrains Mono (code/labels), loaded via
  `next/font/google`.
