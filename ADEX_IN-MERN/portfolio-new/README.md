# Portfolio (React + Vite)

```bash
npm install
npm run dev      # live preview
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Where to edit things

Almost everything lives in `src/data/mockData.ts`:

| What | Where |
| --- | --- |
| All button and heading text | `copy` |
| Projects (add `href`, or `image` for a screenshot) | `projects` |
| Reading roadmap (set `status: 'done' \| 'reading' \| 'next'`) | `readingPhases` |
| Tech and founder shelves | `techBooks`, `founderBooks` |
| Research papers (add `href` for a "Read the paper" button) | `papers` |
| Talks and events | `talks` |
| The "Right now" terminal | `nowItems` |
| Email, phone, social links, contact form endpoint | `portfolioLinks` |


## Lenses (different sides of me)

`src/data/lenses.ts` holds one entry per audience: Tech, Research, Leadership, Management, Founder and All sides.
Picking a lens on the page:

- reorders the sections (`sections`) and opens the matching "mode" tab (`domain`) and bookshelf tab (`shelf`)
- puts the projects in `projectNotes` first, each with a one-line "why it matters for this lens"
- highlights matching timeline entries (`experience`) and skill chips (`skills`)
- swaps the hero tagline and the contact-form hint, and tags the message subject, e.g. `[Research]`

Every lens has its own link, so you can send the right view to the right person:
`https://your-site/?lens=tech`, `?lens=research`, `?lens=leadership`, `?lens=management`, `?lens=founder`.
Visitors also get a "Copy link to this view" button.

To add a lens (say "Speaker"), copy an entry in `lenses`, add its id to `LensId`, and fill in the fields.

## Resume downloads

The Hero and lens panel resume buttons download the current lens PDF directly. PDFs stay private in `api/_assets/` and are served by `api/download-resume.ts`; they are not published from `public/`. The `all` lens uses `aditya-resume.pdf`; tech, research, leadership, management, and founder lenses use their matching `resume-*.pdf` files. Legacy direct PDF URLs return HTTP 404. Vite dev and preview serve the same private API route locally; Vercel runs the serverless function in deployment.

## Contact form

Paste a Formspree (or similar) endpoint into `portfolioLinks.formEndpoint`
(e.g. `https://formspree.io/f/xxxxxx`). Until then the form falls back to opening the visitor's email app.

## Before sharing the link

1. Deploy (Vercel or Netlify). `public/404.html` is served for unknown URLs.
2. Copy `.env.example` to `.env` and set `VITE_SITE_URL` to your live URL so link previews find `og-image.png`.
3. Add your real screenshots, links and photos.

## Fun stuff

- Theme toggle (Paper / Arcade) and button sounds (off by default) live in the header.
