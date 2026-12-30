# Mafrook Kuthpudeen — Portfolio

Personal portfolio with a blog and a prompt library: https://mafrook-portfolio.vercel.app

Vite, React 19, TypeScript and Tailwind v4, hosted on Vercel. Light theme, in English, German and Arabic.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Home: hero, about, skills, experience, what I can do for you, projects, certifications, contact |
| `/blog` | Blog list (Notion posts and markdown posts together) |
| `/blog/:slug` | One post: code with highlighting, Mermaid diagrams, pictures, tables |
| `/prompts` | Prompt library: copy, open in Claude or ChatGPT |
| `/prompts/:slug` | One prompt |

Search: the search button, or **Ctrl/Cmd + K**. It finds sections, projects, posts and prompts.

## Write a blog post in Notion (easiest)

The function in [`api/blog.ts`](api/blog.ts) reads posts from Notion on the server, so the Notion key never reaches the browser.

1. A Notion database **Posts** with the fields `Name`, `Date`, `Published` (checkbox), `Slug`, `Summary` (and optionally `Tags`, multi-select).
2. Connect the integration to the page that holds the database (page menu → Connections).
3. In Vercel, add `NOTION_TOKEN` for Production and Preview, then redeploy.
4. Write the post and tick **Published**. It shows on the site within a few minutes. Untick it to hide it.

- `Slug` is the address (`/blog/my-post`). Left empty, it's made from the title. If two posts share a slug, the newer one gets `-2`.
- A Notion post with the same slug as a markdown post replaces it.
- Pictures: upload them into Notion. The site always fetches a fresh link for them. A picture that only points at another website can disappear if that site removes it; then a small box with its caption shows instead.
- Diagrams: a Notion code block with the language **Mermaid**, or a picture. Wide ones get an "Open bigger" button. A broken Mermaid block shows as text.
- Headings, lists, to-dos, quotes, callouts, toggles, code, tables, equations, dividers and links come across. Sub-pages are never shown.
- Only published posts can be read. If Notion is down or the key is missing, the blog still shows the markdown posts.

## Write a blog post as markdown

Create `content/blog/my-post-slug.md`:

```markdown
---
title: My Post Title
date: 2026-08-01
summary: One line shown in the blog list.
tags: [react, thoughts]
---

Body in normal markdown.
```

- File name = address (`/blog/my-post-slug`). `draft: true` hides a post.
- Pictures: put them in `content/blog/` and use `![alt](picture.png)`, or a full web address.
- Markdown posts and prompts update on the live site without a redeploy: the browser reads `content/` from GitHub (10-minute cache) and falls back to the copy built into the site.

## Add a prompt

Create `content/prompts/my-prompt.md` with `title`, `category`, `summary`, `tags` and `order` at the top, like the files already there. The body is what "Copy prompt" copies.

## Add a job, project, skill or certification

Edit the JSON in `content/data/`. These update on the next deploy (every push to `main`).

- **Job:** add one entry at the top of `experience.json` (newest first). It gets its own folder tab and colour by itself. Text fields take `en`, and optionally `de` and `ar`; a missing language shows the English text.
- **Project:** add an entry to `projects.json` with `title`, `desc`, `github`, optional `live`, `technologies` and `preview` (the name of a drawing in `features/home/drawings/ProjectPreviews.tsx`).
- **Skill:** add `{ "label", "icon", "color" }` to one of the four groups in `skills.json`. `icon` is a name registered in `lib/icons.ts`.
- **Certification:** add `title`, `issuer`, `year`, `url` and `inProgress` to `certifications.json`.
- **Links:** `socials.json` (GitHub, LinkedIn, WhatsApp). The email address is in `lib/contact.ts`.

Text on the home page (all three languages) is in `features/home/homeCopy.ts`.

## Resume

Every resume button reads from `lib/resume.ts`: the Google Drive file in `content/site.json` → `resumeDriveId` (or `VITE_RESUME_DRIVE_ID` in Vercel). Share it as **Anyone with the link → Viewer**. To update it, upload a new version of the same Drive file; the link stays the same. Without an id, the site uses `public/resume.pdf`.

## Project structure

```
├── api/blog.ts              # Vercel function: blog posts from Notion
├── App.tsx                  # Router + app shell (header, menu, search, footer)
├── components/
│   ├── layout/              # Header, MenuPanel, Footer, nav links
│   ├── markdown/            # MarkdownRenderer, CodeBlock, Mermaid, MarkdownImage, ZoomView
│   └── ui/                  # EmailLink, LanguageSwitch
├── context/                 # Language and UI state
├── features/
│   ├── home/                # Home sections, their CSS, homeCopy.ts, drawings/
│   ├── blog/                # Blog list + post pages
│   ├── prompts/             # Prompt library pages
│   └── search/              # Search overlay
├── lib/                     # Content loader, data, icons, resume, small hooks
└── content/                 # Everything you edit: blog, prompts, data, site.json
```

The drawings on the home page are SVG with CSS animations. They move only with `transform` and `opacity`, and pause when they are off screen.

## Development

```bash
npm install
npm run dev       # http://localhost:3000 (the Notion blog needs Vercel, so it is empty here)
npx tsc --noEmit -p .
npm run build     # production build in dist/
npm run preview
```

## Going live

Work on a branch (for example `feature/new-section`). Every push gets a Vercel preview link. Merging into `main` updates the live site. To go back, use Vercel → Deployments → the last good one → Instant Rollback.
