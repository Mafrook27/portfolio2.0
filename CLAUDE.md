NEVER add "Co-Authored-By: Claude" or any AI attribution to commits in this repo.
NEVER author commits as "Claude" — always use the repo owner's configured git identity.
This applies to every commit, every session, no exceptions.

# Repository notes

Mafrook Kuthpudeen's personal portfolio: https://mafrook-portfolio.vercel.app
Vite + React 19 + TypeScript + Tailwind v4, hosted on Vercel. README.md explains how content is edited.

## Rules for code in this repo

- Follow the existing style and folder structure. Keep code simple and easy to read.
- Prettier settings used here: single quotes, print width 110. Format only the files you change.
- Animations move only `transform` and `opacity`, so scrolling never stutters.
- Animated drawings pause when off screen (`lib/usePlayWhenVisible.ts` adds `.is-paused`) and respect `prefers-reduced-motion`.
- Hover effects go inside `@media (hover: hover)` so they don't stick on phones.
- Light theme only. No dark mode.
- No secrets in the repo: no `.env`, keys or passwords. Server-only keys are read in `/api` and never get a `VITE_` name.
- Every page must work on a 360px phone with no sideways scroll, in English, German and Arabic (right to left).

## Git

- Branch names: clean and short, like `feature/notion-blog` or `fix/menu-width`. No "claude" in branch names.
- Commit titles: short and plain. No AI names in commits, PRs or merges.
- Work on a branch; Vercel builds a preview for every push. `main` is the live site: merge only after the owner says yes.
- To undo a bad release: Vercel → Deployments → the last good deployment → Instant Rollback, or `git revert -m 1 <merge commit>`.

## Where things are

- `features/home/`: home page sections, their CSS, `homeCopy.ts` (all EN/DE/AR text) and `drawings/` (hand-drawn SVG pieces).
- `content/data/*.json`: experience, projects, skills, certifications, socials. `lib/data.ts` reads them.
- `content/blog`, `content/prompts`: markdown posts and prompts. `lib/content.ts` loads them.
- `api/blog.ts`: Vercel function that reads blog posts from Notion (`NOTION_TOKEN` in Vercel settings).
- `components/markdown/`: how posts are shown (code, Mermaid diagrams, pictures, tables).

## Check before pushing

```bash
npx tsc --noEmit -p .
npm run build
npm run preview
```

Then open the preview at 360px and at desktop width, and tap through the menu, search, language switch, experience tabs and a blog post.
