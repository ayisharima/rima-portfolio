# Ayisha Rima M · Portfolio

Personal portfolio for Ayisha Rima M, AI Engineer (GenAI & Computer Vision).
Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and lucide-react.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Environment variables

Create `.env.local` (it is git-ignored):

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=your-web3forms-access-key   # required for the contact form
NEXT_PUBLIC_SITE_URL=https://your-domain.com           # optional; only for a custom domain
```

On Vercel, add the same variables under Project Settings → Environment Variables.
Without `NEXT_PUBLIC_SITE_URL`, the site uses the production domain Vercel provides.

## Editing content

All content lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `site.ts` | Name, role, tagline, availability, contact links, hero facts, ticker, nav |
| `about.ts` | About paragraphs (`**word**` highlights) and stat chips |
| `projects.ts` | Featured showcase and "More work" cards, links, labels |
| `skills.ts` | Skill groups |
| `experience.ts` | Roles, education, certifications |

Project buttons appear only for real `https://` links; projects without links show their `note` label.
Project preview images live in `public/projects/` (16:10, e.g. 1600×1000). The avatar is `public/avatar.png`.
