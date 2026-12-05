# Yashi Mishra — Portfolio

**Live:** https://yashi-29.github.io

Personal portfolio for Yashi Mishra, AI/ML engineer and agentic AI builder. The site is built around one idea from the work itself: *AI that shows its work*. Every section is a step in an agent run (Query → Context → Runs → Artifacts → Index → Signals → Respond), connected by a single red thread.

## Stack

- **Vite + React 19 + TypeScript.** The output is a fully static build with no backend, database or API keys.
- **Lenis** for smooth scrolling. It is turned off when the visitor prefers reduced motion.
- **Self-hosted fonts** via Fontsource: Instrument Serif, Inter Tight and JetBrains Mono. The site makes no third-party requests.
- Plain CSS with design tokens in `src/styles/global.css`. There is no UI framework.

## Project structure

```
personal/                ORIGINALS — photo, resume, certificates. Gitignored: never pushed.
public/
  media/                 web copies generated from personal/ (portrait, certificates, resume)
  …                      favicon, og.png, robots, sitemap
scripts/
  build_media.py         personal/ → public/media/ (crop, previews, phone-free resume)
  make-og.mjs            regenerates the social share image (npm run og)
src/
  data/content.ts        ← ALL site text lives here. Edit this to update content.
  sections/              one component + stylesheet per page section
  components/            chrome, loader, cursor, RRF demo, architecture diagram, hand diagram
  hooks/                 in-view reveal, reduced motion, smooth scroll
  styles/global.css      tokens, typography, layout primitives
.github/workflows/       GitHub Pages deployment
```

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build at http://localhost:4173
```

No environment variables are needed.

## Common updates

| Change | How |
|---|---|
| Edit any text, project, metric or link | `src/data/content.ts` |
| Replace the photo, resume or a certificate | Put the new original in `personal/` under the same filename, then run the media script below. |
| Add a certificate | Add the PDF to `personal/`, add it to `CERTS` in `scripts/build_media.py`, run the script, then add a `proof` entry to that item in `signals` in `content.ts`. |
| Add a live demo for a project | Set `demo:` for that project in `content.ts`. For now it points at the repository. |
| Change the share image text | Edit `scripts/make-og.mjs`, then run `npm run og`. |

### Media script

The originals in `personal/` stay on your machine only. This command writes web-ready copies to `public/media/`, and those copies are what get committed and deployed:

```bash
uv run --no-project --with pymupdf --with pillow scripts/build_media.py
```

The script makes:
- a 4:5 head-and-shoulders crop of your photo
- an image preview of each certificate, plus a copy of the original PDF
- a copy of `google.pdf` with **only the phone number removed**

It needs [uv](https://docs.astral.sh/uv/). Anything under `public/media/` is publicly downloadable once deployed.

## Deployment (free)

The site is hosted on **GitHub Pages**, which is free for public repositories with no bandwidth bills for normal portfolio traffic. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`:

```bash
git add -A
git commit -m "Update content"
git push            # live in about a minute at https://yashi-29.github.io
```

You can follow each deploy in the repository's **Actions** tab.

To deploy somewhere else, set `base` in `vite.config.ts` to match the URL path. For example, use `/portfolio/` for `username.github.io/portfolio`. Vercel and Netlify also work without changes: use build command `npm run build` and output directory `dist`.

## Content sources

All facts come from the resume and the public READMEs at [github.com/yashi-29](https://github.com/yashi-29). Internal work at QAble (Atlas, Zyra, Basecamp Analytics) is described without code or client names. The EchoGraph RRF demo uses made-up documents and is labelled as an illustration.
