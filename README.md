# First Mention

A single-page site for First Mention, an answer engine optimization (AEO) agency. The agency helps businesses get mentioned accurately when people ask ChatGPT, Perplexity, Gemini, Google AI Overviews, and other AI assistants for a recommendation.

Built with Next.js (App Router), TypeScript, and Tailwind CSS. It deploys on the Vercel Hobby plan with no environment variables.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm start
```

## Deploy to Vercel

Import this repository. Vercel detects Next.js. No environment variables, databases, or paid add-ons are required.

Before launch, set `SITE_URL` in `lib/site.ts` to the real domain. That constant is the only place the public URL is defined. It feeds the canonical link, Open Graph and Twitter tags, `robots.txt`, `sitemap.xml`, and JSON-LD. Update the links in `public/llms.txt` to the same domain.

## Free audit form

The form submits in the browser with `fetch` to FormSubmit's AJAX endpoint:

`https://formsubmit.co/ajax/FirstMention123@gmail.com`

The URL lives in `FORM_ENDPOINT` inside `lib/site.ts`, so it can be swapped later. The JSON body includes:

- `_subject` — `New free audit request: <website>`
- `_captcha` — `"false"`
- `_template` — `"table"`
- `_honey` — a hidden honeypot. If it is filled, the request is dropped in the browser and the visitor still sees the success message.

No FormSubmit account or API key is required. The first submission triggers a one-time activation email to FirstMention123@gmail.com. That email must be confirmed before later requests are delivered.

## Fonts

Headings use Newsreader and body text uses Source Sans 3, both loaded with `next/font` under the SIL Open Font License. Generated icons and the share image use a vendored Newsreader file in `assets/fonts/`. The license is `assets/fonts/OFL.txt`.
