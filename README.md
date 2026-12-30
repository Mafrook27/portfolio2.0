# mafrook.dev — Portfolio 2.0

Personal portfolio with a self-updating blog and prompt library. **No backend, no CMS** — all content is plain files in this repo, fetched live by the browser.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Home — hero, about, skills, experience, what I can do for you, projects, certifications, contact |
| `/prompts` | Prompt library — reusable AI prompts with copy / open-in-Claude / open-in-ChatGPT |
| `/prompts/:slug` | Full prompt view (markdown) |
| `/blog` | Blog index |
| `/blog/:slug` | Post view — markdown with Mermaid diagrams, syntax-highlighted code, images, tables |

Global search: press **Ctrl/Cmd + K** anywhere (indexes sections, projects, skills, certifications, prompts and posts).

## ✍️ Updating content (no code!)

Everything editable lives in [`content/`](content/). Push a file (or edit on github.com — even from your phone) and the live site picks it up **without a redeploy**: the browser re-fetches the `content/` folder from GitHub raw (10-minute cache), falling back to the copies bundled at build time if GitHub is unreachable.

### Add a blog post

Create `content/blog/my-post-slug.md`:

```markdown
---
title: My Post Title
date: 2026-08-01
summary: One-liner shown in the blog list.
tags: [react, thoughts]
---

Body in normal markdown. Code fences get highlighting,
mermaid fences render as diagrams, images work too.
```

- File name = URL slug (`/blog/my-post-slug`)
- `draft: true` in frontmatter hides a post
- Images: put them in `content/blog/` and reference relatively (`![alt](diagram.png)`), or use absolute URLs

### Write a post in Notion (easiest)

Posts can also be written in Notion. The small function in [`api/blog.ts`](api/blog.ts) reads them on the server, so the Notion key never reaches the browser.

1. Notion database **Posts** with the fields `Name`, `Date`, `Published` (checkbox), `Slug`, `Summary` (and optionally `Tags`, multi-select).
2. Connect the integration to the page that holds the database (page menu → Connections → add the integration).
3. In Vercel, add `NOTION_TOKEN` (the integration's secret) for Production and Preview, then redeploy. `NOTION_DATABASE_ID` is optional; the default is in `api/blog.ts`.
4. Write the post and tick **Published**. It shows on the site within a few minutes. Untick it to hide it again.

- `Slug` is the URL (`/blog/my-post`). Left empty, it's made from the title. Two posts with the same slug: the older one keeps it, the newer gets `-2`.
- A Notion post with the same slug as a markdown post replaces it.
- Diagrams: a Notion code block with the language set to **Mermaid**, or a picture. Wide ones get an "Open bigger" button.
- Pictures: upload them into Notion. A picture that only points at another website can stop working when that site removes it.
- Headings, lists, to-dos, quotes, callouts, toggles, code, tables, equations, dividers and links all come across. Sub-pages inside a post are never shown.
- If Notion is down or the key is missing, the blog still shows the markdown posts.

### Add a prompt

Create `content/prompts/my-prompt.md`:

```markdown
---
title: My Prompt Name
category: Development
summary: What this prompt does, shown on the card.
tags: [review]
order: 5
---

The prompt text itself (markdown). This whole body is what
"Copy prompt" copies and what opens in Claude / ChatGPT.
```

### Add a project / skill / certification / experience

Edit the matching JSON in `content/data/`:

- `projects.json`, `skills.json`, `certifications.json`, `experience.json`, `socials.json`
- New job: add one entry to the top of `experience.json` (newest first). It gets its own folder tab and colour by itself. Text fields take `en`, and optionally `de` and `ar`; a missing language shows the English text.
- `icon` is a string name resolved via `lib/icons.ts` (any name already registered there; unknown names fall back to a code icon). To use a brand-new icon, add one line to the registry in `lib/icons.ts`.

> These JSON files are bundled at build time, so they update on the next deploy (Vercel/Netlify auto-deploys on push). Blog & prompts additionally update live without any deploy.

`content/site.json` configures which repo/branch the live fetch reads from. Keep `repo` in step with the GitHub repo name: if the repo is renamed and this isn't, live blog/prompt updates silently stop and the site falls back to the bundled copies.

### Resume (served from Google Drive)

Every resume button (hero, menu, modal, contact) reads from one place: `lib/resume.ts`.

- The file is the Google Drive PDF whose id is in `content/site.json` → `resumeDriveId` (or the `VITE_RESUME_DRIVE_ID` env var in Vercel, which wins if set).
- The file must be shared as **Anyone with the link → Viewer**, or visitors see a "request access" page.
- To update the resume: in Drive, right-click the file → **File information → Manage versions → Upload new version**. The id and link stay the same, so the site shows the new resume with no commit and no redeploy.
- If no id is set, the site falls back to the bundled `public/resume.pdf`.

### Hiring sections (case notes, work with me, contact)

Copy for these lives in `features/home/hireCopy.ts` (EN / DE / AR). Keep every claim backed by the resume: no client names, no numbers you can't show.

## Project structure

```
├── api/blog.ts              # Vercel function: blog posts from Notion
├── App.tsx                  # Router + app shell (header, menu, search, footer)
├── components/
│   ├── layout/              # Header, MenuPanel, Footer
│   ├── markdown/            # MarkdownRenderer, CodeBlock, Mermaid, MarkdownImage, ZoomView
│   └── ui/                  # PhysicalCard, PushPin, SectionHeading, …
├── context/                 # Theme, Language, Performance, Ui providers
├── features/
│   ├── home/                # HomePage + section components + ResumeModal
│   ├── blog/                # Blog list + post pages
│   ├── prompts/             # Prompt library pages
│   └── search/              # Global Ctrl+K search overlay
├── lib/                     # content loader, frontmatter parser, data, icons
└── content/                 # ← ALL editable content lives here
```

## Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build (dist/)
npm run preview
```

Deployment: any static host. SPA rewrites are included for Vercel (`vercel.json`) and Netlify (`public/_redirects`).
