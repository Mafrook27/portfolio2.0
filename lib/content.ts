// Content engine — no backend required.
//
// Markdown lives in /content/{blog,prompts}. Files bundled at build time are
// the fallback; at runtime the same folders are re-fetched straight from
// GitHub, so pushing a new .md file updates the live site without a rebuild.
// Blog posts can also come from Notion, through the small function in /api/blog.ts.
import { useEffect, useState } from 'react';
import { parseFrontmatter } from './frontmatter';
import siteConfig from '../content/site.json';

export type CollectionName = 'blog' | 'prompts';

export interface ContentEntry {
  slug: string;
  title: string;
  date?: string;
  category?: string;
  summary?: string;
  tags: string[];
  order?: number;
  body: string;
  readingMinutes: number;
  /** 'bundled' = shipped with the build, 'live' = fetched from GitHub, 'notion' = written in Notion */
  source: 'bundled' | 'live' | 'notion';
}

const bundledFiles: Record<CollectionName, Record<string, string>> = {
  blog: import.meta.glob('../content/blog/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }) as Record<string, string>,
  prompts: import.meta.glob('../content/prompts/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }) as Record<string, string>,
};

const { owner, repo, branch, contentDir, liveFetch, cacheMinutes, notionBlog } = siteConfig;

/** Base URL for resolving relative images inside markdown files. */
export function assetBase(collection: CollectionName): string {
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${contentDir}/${collection}/`;
}

const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

function toEntry(fileName: string, raw: string, source: ContentEntry['source']): ContentEntry | null {
  const { meta, body } = parseFrontmatter(raw);
  if (meta.draft === true) return null;

  const slug = fileName.replace(/\.md$/, '');

  return {
    slug,
    title: typeof meta.title === 'string' && meta.title ? meta.title : slug.replace(/[-_]/g, ' '),
    date: typeof meta.date === 'string' ? meta.date : undefined,
    category: typeof meta.category === 'string' ? meta.category : undefined,
    summary: typeof meta.summary === 'string' ? meta.summary : (typeof meta.description === 'string' ? meta.description : undefined),
    tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
    order: typeof meta.order === 'number' ? meta.order : undefined,
    body,
    readingMinutes: readingMinutes(body),
    source,
  };
}

function sortEntries(collection: CollectionName, entries: ContentEntry[]): ContentEntry[] {
  if (collection === 'blog') {
    return entries.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }
  return entries.sort((a, b) => {
    const byOrder = (a.order ?? 999) - (b.order ?? 999);
    return byOrder !== 0 ? byOrder : a.title.localeCompare(b.title);
  });
}

function bundledEntries(collection: CollectionName): ContentEntry[] {
  const entries = Object.entries(bundledFiles[collection])
    .map(([path, raw]) => toEntry(path.split('/').pop() as string, raw, 'bundled'))
    .filter((entry): entry is ContentEntry => entry !== null);
  return sortEntries(collection, entries);
}

// ---------------------------------------------------------------------------
// Live fetch from GitHub (public repo, unauthenticated, sessionStorage cache)
// ---------------------------------------------------------------------------

interface CachePayload {
  fetchedAt: number;
  files: Record<string, string>;
}

function readCache(collection: CollectionName): CachePayload | null {
  try {
    const raw = sessionStorage.getItem(`content:${collection}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachePayload;
    if (Date.now() - parsed.fetchedAt > cacheMinutes * 60_000) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(collection: CollectionName, files: Record<string, string>) {
  try {
    sessionStorage.setItem(
      `content:${collection}`,
      JSON.stringify({ fetchedAt: Date.now(), files } satisfies CachePayload),
    );
  } catch {
    // Storage full/unavailable — live data still renders, it just isn't cached.
  }
}

async function fetchLiveFiles(collection: CollectionName): Promise<Record<string, string> | null> {
  const cached = readCache(collection);
  if (cached) return cached.files;

  const listUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${contentDir}/${collection}?ref=${branch}`;
  const response = await fetch(listUrl, { headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) return null;

  const listing = (await response.json()) as Array<{ name: string; download_url: string | null; type: string }>;
  const markdownFiles = listing.filter((item) => item.type === 'file' && item.name.endsWith('.md') && item.download_url);

  const files: Record<string, string> = {};
  await Promise.all(
    markdownFiles.slice(0, 60).map(async (item) => {
      const fileResponse = await fetch(item.download_url as string);
      if (fileResponse.ok) files[item.name] = await fileResponse.text();
    }),
  );

  if (Object.keys(files).length === 0) return null;
  writeCache(collection, files);
  return files;
}

// ---------------------------------------------------------------------------
// Blog posts from Notion (via /api/blog, cached for a few minutes)
// ---------------------------------------------------------------------------

const NOTION_CACHE_MS = 3 * 60_000;

async function fetchJson<T>(url: string, cacheKey: string): Promise<T | null> {
  try {
    const raw = sessionStorage.getItem(cacheKey);
    if (raw) {
      const cached = JSON.parse(raw) as { fetchedAt: number; data: T };
      if (Date.now() - cached.fetchedAt < NOTION_CACHE_MS) return cached.data;
    }
  } catch {
    // Unreadable cache — fetch again.
  }

  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  // In local dev there is no /api, and the dev server answers with the HTML page.
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return null;
  const data = (await response.json()) as T;
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ fetchedAt: Date.now(), data }));
  } catch {
    // Storage full/unavailable — fine, it just isn't cached.
  }
  return data;
}

interface NotionPost {
  slug: string;
  title: string;
  date?: string;
  summary?: string;
  tags?: string[];
  body?: string;
}

function notionEntry(post: NotionPost): ContentEntry | null {
  if (typeof post?.slug !== 'string' || typeof post.title !== 'string') return null;
  const body = typeof post.body === 'string' ? post.body : '';
  return {
    slug: post.slug,
    title: post.title,
    date: typeof post.date === 'string' ? post.date : undefined,
    summary: typeof post.summary === 'string' ? post.summary : undefined,
    tags: Array.isArray(post.tags) ? post.tags.map(String) : [],
    body,
    // 0 = not known yet; the list only has the post's details, not its words.
    readingMinutes: body ? readingMinutes(body) : 0,
    source: 'notion',
  };
}

async function notionEntries(): Promise<ContentEntry[]> {
  if (!notionBlog) return [];
  try {
    const data = await fetchJson<{ posts?: NotionPost[] }>('/api/blog', 'content:notion');
    return (data?.posts ?? []).map(notionEntry).filter((entry): entry is ContentEntry => entry !== null);
  } catch {
    // Notion is down or not set up — the site keeps the posts it already has.
    return [];
  }
}

/** The words of one Notion post, fetched when the post is opened. */
export function useNotionBody(entry?: ContentEntry) {
  const slug = entry?.source === 'notion' && !entry.body ? entry.slug : null;
  const [state, setState] = useState<{ slug: string; body: string | null } | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    fetchJson<{ post?: NotionPost }>(`/api/blog?slug=${encodeURIComponent(slug)}`, `content:notion:${slug}`)
      .then((data) => data?.post?.body ?? null)
      .catch(() => null)
      .then((body) => active && setState({ slug, body }));
    return () => {
      active = false;
    };
  }, [slug]);

  if (!slug) return { body: entry?.body ?? '', loading: false };
  if (state?.slug !== slug) return { body: '', loading: true };
  return { body: state.body ?? '', loading: false, failed: state.body === null };
}

/** Notion posts are added to the others; a Notion post with the same slug takes its place. */
function withNotion(entries: ContentEntry[], fromNotion: ContentEntry[]): ContentEntry[] {
  const notionSlugs = new Set(fromNotion.map((entry) => entry.slug));
  return sortEntries('blog', [...entries.filter((entry) => !notionSlugs.has(entry.slug)), ...fromNotion]);
}

export async function loadCollection(collection: CollectionName): Promise<ContentEntry[]> {
  if (collection === 'blog') {
    const [entries, fromNotion] = await Promise.all([loadMarkdown('blog'), notionEntries()]);
    return withNotion(entries, fromNotion);
  }
  return loadMarkdown(collection);
}

async function loadMarkdown(collection: CollectionName): Promise<ContentEntry[]> {
  if (liveFetch) {
    try {
      const files = await fetchLiveFiles(collection);
      if (files) {
        const entries = Object.entries(files)
          .map(([name, raw]) => toEntry(name, raw, 'live'))
          .filter((entry): entry is ContentEntry => entry !== null);
        if (entries.length > 0) return sortEntries(collection, entries);
      }
    } catch {
      // Network/rate-limit issues — fall through to the bundled copy.
    }
  }
  return bundledEntries(collection);
}

// ---------------------------------------------------------------------------
// React hook
// ---------------------------------------------------------------------------

export function useCollection(collection: CollectionName) {
  const [entries, setEntries] = useState<ContentEntry[]>(() => bundledEntries(collection));
  const fetchesLive = liveFetch || (collection === 'blog' && notionBlog);
  const [loading, setLoading] = useState(fetchesLive);

  useEffect(() => {
    let active = true;
    setEntries(bundledEntries(collection));

    if (!fetchesLive) {
      setLoading(false);
      return;
    }

    setLoading(true);
    loadCollection(collection).then((result) => {
      if (!active) return;
      setEntries(result);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [collection, fetchesLive]);

  return { entries, loading };
}
