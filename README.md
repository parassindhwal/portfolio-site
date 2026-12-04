# Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS.

## Editing content

All content lives in typed data files. You don't need to touch the components.

| File | What it holds |
| --- | --- |
| `src/content/profile.ts` | Name, headline, about text, email, socials, resume link |
| `src/content/experience.ts` | Jobs (timeline) and education |
| `src/content/projects.ts` | Projects; `featured` shows one on the home page, `caseStudy` gives it a `/projects/<slug>` page |
| `src/content/skills.ts` | Grouped skill tags |

Search for `TODO` to find placeholders worth filling in.

**Resume button:** put a PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `profile.ts`. Use a copy without your phone number, because the site is public.

## Development

```bash
npm install
cp .env.example .env.local   # optional, fill in to send real contact emails
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

## Contact form

The form posts to a Server Action (`src/app/actions/contact.ts`) that sends email through [Resend](https://resend.com). Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. In development, if those aren't set, messages are logged to the terminal instead. Spam protection: a honeypot field and a per-IP rate limit (best effort).

## Deploy (Vercel)

1. Push to GitHub.
2. Import the repo at vercel.com/new. The framework is auto-detected.
3. Add the env vars from `.env.example` under Project → Settings → Environment Variables.
