// Blog posts from Notion — a small Vercel function.
//
//   GET /api/blog                     → published posts (no body)
//   GET /api/blog?slug=hello-world    → one published post, body as markdown
//   GET /api/blog?slug=…&image=0      → redirect to a fresh link for that post's image
//
// The Notion key (NOTION_TOKEN) is read here on the server only. Visitors can ask
// for a post by its slug and nothing else, and only posts with "Published" ticked
// are ever returned, so no other Notion page can be read through this function.
// Kept in one file on purpose: Vercel builds every file in /api as its own function.

const NOTION_VERSION = '2025-09-03';
const DEFAULT_DATABASE_ID = '44624643c7ac8009a39ed3212d817817';

const LIST_CACHE = 'public, max-age=0, s-maxage=180, stale-while-revalidate=600';
const MISSING_CACHE = 'public, max-age=0, s-maxage=60';
// Notion's own file links stop working after an hour, so the redirect is cached for less.
const IMAGE_CACHE = 'public, max-age=300, s-maxage=1800';

const MAX_DEPTH = 6;
const MAX_BLOCKS = 1500;

// ---------------------------------------------------------------------------
// Notion API
// ---------------------------------------------------------------------------

type NotionObject = Record<string, any>;

const apiBase = () => (process.env.NOTION_API_URL || 'https://api.notion.com').replace(/\/$/, '');

async function notion(path: string, body?: unknown, retried = false): Promise<NotionObject> {
  const response = await fetch(`${apiBase()}/v1/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(8000),
  });

  if ((response.status === 429 || response.status >= 500) && !retried) {
    const wait = Math.min(Number(response.headers.get('retry-after')) || 1, 2);
    await new Promise((resolve) => setTimeout(resolve, wait * 1000));
    return notion(path, body, true);
  }
  // Only the status goes into the error, so nothing secret can reach the logs.
  if (!response.ok) throw new Error(`Notion answered ${response.status} for ${path.split('/')[0]}`);
  return response.json();
}

async function allChildren(blockId: string): Promise<NotionObject[]> {
  const blocks: NotionObject[] = [];
  let cursor: string | undefined;
  do {
    const query = `page_size=100${cursor ? `&start_cursor=${encodeURIComponent(cursor)}` : ''}`;
    const page = await notion(`blocks/${blockId}/children?${query}`);
    blocks.push(...(page.results ?? []));
    cursor = page.has_more ? page.next_cursor : undefined;
  } while (cursor && blocks.length < MAX_BLOCKS);
  return blocks;
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

interface Post {
  id: string;
  slug: string;
  title: string;
  date?: string;
  summary?: string;
  tags: string[];
  lastEdited: string;
}

let dataSourceId: string | null = null;
let listCache: { at: number; posts: Post[] } | null = null;
const bodyCache = new Map<string, { at: number; lastEdited: string; body: string; images: string[] }>();

const plain = (items: NotionObject[] = []) =>
  items
    .map((item) => item.plain_text ?? '')
    .join('')
    .trim();

function property(page: NotionObject, name: string) {
  const entry = Object.entries(page.properties ?? {}).find(
    ([key]) => key.toLowerCase() === name.toLowerCase(),
  );
  return entry?.[1] as NotionObject | undefined;
}

function textOf(prop?: NotionObject): string {
  if (!prop) return '';
  if (prop.type === 'title') return plain(prop.title);
  if (prop.type === 'rich_text') return plain(prop.rich_text);
  if (prop.type === 'formula' && prop.formula?.type === 'string') return (prop.formula.string ?? '').trim();
  return '';
}

export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}

function toPost(page: NotionObject): Post | null {
  if (page.object !== 'page' || page.in_trash || page.archived) return null;
  if (property(page, 'Published')?.checkbox !== true) return null;

  const titleProp = Object.values(page.properties ?? {}).find(
    (prop: any) => prop?.type === 'title',
  ) as NotionObject;
  const title = textOf(titleProp) || 'Untitled';
  const date = property(page, 'Date')?.date?.start ?? page.created_time?.slice(0, 10);
  const tagsProp = property(page, 'Tags') ?? property(page, 'Tag');
  const tags =
    tagsProp?.type === 'multi_select' ? tagsProp.multi_select.map((tag: NotionObject) => tag.name) : [];

  return {
    id: page.id,
    slug:
      slugify(textOf(property(page, 'Slug')) || title) ||
      `post-${String(page.id).replace(/-/g, '').slice(0, 8)}`,
    title,
    date: typeof date === 'string' ? date.slice(0, 10) : undefined,
    summary: textOf(property(page, 'Summary')) || undefined,
    tags,
    lastEdited: page.last_edited_time ?? '',
  };
}

/** The same slug twice: the post written first keeps it, later ones get -2, -3 … */
function uniqueSlugs(posts: Post[], createdAt: Map<string, string>) {
  const taken = new Set<string>();
  [...posts]
    .sort((a, b) => (createdAt.get(a.id) ?? '').localeCompare(createdAt.get(b.id) ?? ''))
    .forEach((post) => {
      let slug = post.slug;
      for (let n = 2; taken.has(slug); n++) slug = `${post.slug}-${n}`;
      post.slug = slug;
      taken.add(slug);
    });
}

async function listPosts(): Promise<Post[]> {
  if (listCache && Date.now() - listCache.at < 60_000) return listCache.posts;

  if (!dataSourceId) {
    const database = await notion(`databases/${process.env.NOTION_DATABASE_ID || DEFAULT_DATABASE_ID}`);
    dataSourceId = database.data_sources?.[0]?.id ?? null;
    if (!dataSourceId) throw new Error('Notion database has no data source');
  }

  const pages: NotionObject[] = [];
  let cursor: string | undefined;
  do {
    const result = await notion(`data_sources/${dataSourceId}/query`, {
      filter: { property: 'Published', checkbox: { equals: true } },
      sorts: [{ property: 'Date', direction: 'descending' }],
      page_size: 100,
      ...(cursor ? { start_cursor: cursor } : {}),
    });
    pages.push(...(result.results ?? []));
    cursor = result.has_more ? result.next_cursor : undefined;
  } while (cursor && pages.length < 500);

  const createdAt = new Map(pages.map((page) => [page.id, page.created_time ?? ''] as [string, string]));
  const posts = pages.map(toPost).filter((post): post is Post => post !== null);
  uniqueSlugs(posts, createdAt);
  posts.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

  listCache = { at: Date.now(), posts };
  return posts;
}

async function postBody(post: Post) {
  const cached = bodyCache.get(post.id);
  // Re-read after 40 minutes even when unchanged, so image links never run out.
  if (cached && cached.lastEdited === post.lastEdited && Date.now() - cached.at < 40 * 60_000) return cached;

  const images: string[] = [];
  const counter = { blocks: 0 };
  const body = await renderBlocks(await allChildren(post.id), {
    slug: post.slug,
    images,
    counter,
    depth: 0,
    fetchChildren: allChildren,
  });
  const entry = { at: Date.now(), lastEdited: post.lastEdited, body, images };
  bodyCache.set(post.id, entry);
  return entry;
}

// ---------------------------------------------------------------------------
// Notion blocks → markdown (the same markdown the bundled .md posts use)
// ---------------------------------------------------------------------------

export interface RenderContext {
  slug: string;
  images: string[];
  counter: { blocks: number };
  depth: number;
  inTable?: boolean;
  fetchChildren: (blockId: string) => Promise<NotionObject[]>;
}

const escapeText = (text: string) => text.replace(/[\\`*_[\]<>~|&]/g, '\\$&');

const escapeLineStart = (text: string) =>
  text.replace(/^(\s*)(\d+)([.)])(\s|$)/, '$1$2\\$3$4').replace(/^(\s*)([#>+=-])/, '$1\\$2');

const isWebLink = (href?: string | null): href is string =>
  !!href && /^(https?:|mailto:)/i.test(href) && !/^https?:\/\/(www\.)?notion\.so\//i.test(href);

/** Keeps spaces outside the markers, so "**bold **" never breaks. */
function wrap(text: string, marker: string) {
  const [, before, middle, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text) as RegExpExecArray;
  return middle ? `${before}${marker}${middle}${marker}${after}` : text;
}

function codeSpan(text: string) {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(longest + 1);
  const padded = text.startsWith('`') || text.endsWith('`') ? ` ${text} ` : text;
  return `${fence}${padded}${fence}`;
}

export function richText(items: NotionObject[] = [], ctx?: Pick<RenderContext, 'inTable'>): string {
  return items
    .map((item) => {
      const notes = item.annotations ?? {};
      let text: string =
        item.type === 'equation' ? (item.equation?.expression ?? '') : (item.plain_text ?? '');
      if (!text) return '';

      if (item.type === 'equation' || notes.code) {
        text = codeSpan(text.replace(/\n/g, ' '));
        if (ctx?.inTable) text = text.replace(/\|/g, '\\|');
      } else {
        text = escapeText(text);
        if (notes.bold) text = wrap(text, '**');
        if (notes.italic) text = wrap(text, '_');
        if (notes.strikethrough) text = wrap(text, '~~');
      }

      const href = item.href ?? item.text?.link?.url;
      if (isWebLink(href) && text.trim()) text = `[${text}](${href.replace(/[()\s]/g, encodeURIComponent)})`;
      return text;
    })
    .join('')
    .replace(/\n/g, ctx?.inTable ? ' ' : '  \n');
}

const codeLanguages: Record<string, string> = {
  'plain text': '',
  'c++': 'cpp',
  'c#': 'csharp',
  'f#': 'fsharp',
  shell: 'bash',
  'objective-c': 'objectivec',
  'java/c/c++/c#': 'java',
};

function codeBlock(code: string, language = '') {
  const longest = Math.max(2, ...(code.match(/^`+/gm) ?? []).map((run) => run.length));
  const fence = '`'.repeat(longest + 1);
  const lang = codeLanguages[language] ?? language.replace(/\s+/g, '-');
  return `${fence}${lang}\n${code.replace(/\n$/, '')}\n${fence}`;
}

const indent = (text: string, spaces: number) =>
  text
    .split('\n')
    .map((line) => (line ? ' '.repeat(spaces) + line : line))
    .join('\n');

const quoted = (text: string) =>
  text
    .split('\n')
    .map((line) => (line ? `> ${line}` : '>'))
    .join('\n');

const listKinds = new Set(['bulleted_list_item', 'numbered_list_item', 'to_do']);

// Never follow these: a sub-page or a linked database is a separate Notion page
// that may not be published.
const neverOpen = new Set([
  'child_page',
  'child_database',
  'link_to_page',
  'unsupported',
  'table_of_contents',
  'breadcrumb',
]);

async function childrenOf(block: NotionObject, ctx: RenderContext): Promise<string> {
  if (!block.has_children || neverOpen.has(block.type) || ctx.depth >= MAX_DEPTH) return '';
  if (ctx.counter.blocks >= MAX_BLOCKS) return '';
  const children = await ctx.fetchChildren(block.id);
  return renderBlocks(children, { ...ctx, depth: ctx.depth + 1 });
}

async function renderTable(block: NotionObject, ctx: RenderContext): Promise<string> {
  const rows = (await ctx.fetchChildren(block.id)).filter((row) => row.type === 'table_row');
  if (rows.length === 0) return '';
  const width = Math.max(block.table?.table_width ?? 1, ...rows.map((row) => row.table_row.cells.length));
  const line = (row: NotionObject) => {
    const cells = Array.from(
      { length: width },
      (_, i) => richText(row.table_row.cells[i], { inTable: true }) || ' ',
    );
    return `| ${cells.join(' | ')} |`;
  };
  const [head, ...rest] = rows;
  return [line(head), `|${' --- |'.repeat(width)}`, ...rest.map(line)].join('\n');
}

async function renderBlock(block: NotionObject, ctx: RenderContext, number: number): Promise<string> {
  ctx.counter.blocks++;
  const type: string = block.type;
  const data = block[type] ?? {};
  const text = richText(data.rich_text);
  const caption = plain(data.caption).replace(/[[\]]/g, '');

  const heading = /^heading_(\d)$/.exec(type);
  if (heading) {
    // The post title is the page's only h1, so Notion's headings move down one step.
    const level = Math.min(Number(heading[1]) + 1, 6);
    return [text && `${'#'.repeat(level)} ${text}`, await childrenOf(block, ctx)]
      .filter(Boolean)
      .join('\n\n');
  }

  switch (type) {
    case 'paragraph':
      return [text && escapeLineStart(text), await childrenOf(block, ctx)].filter(Boolean).join('\n\n');

    case 'bulleted_list_item':
    case 'numbered_list_item':
    case 'to_do': {
      const marker =
        type === 'numbered_list_item'
          ? `${number}. `
          : type === 'to_do'
            ? `- [${data.checked ? 'x' : ' '}] `
            : '- ';
      const width = type === 'numbered_list_item' ? marker.length : 2;
      const children = await childrenOf(block, ctx);
      const item = `${marker}${indent(text, width).trimStart()}`;
      return children ? `${item}\n${indent(children, width)}` : item;
    }

    case 'quote':
    case 'callout': {
      const icon = type === 'callout' && data.icon?.type === 'emoji' ? `${data.icon.emoji} ` : '';
      const inner = [text && `${icon}${escapeLineStart(text)}`, await childrenOf(block, ctx)].filter(Boolean);
      return inner.length ? quoted(inner.join('\n\n')) : '';
    }

    case 'toggle':
      return [text && escapeLineStart(text), await childrenOf(block, ctx)].filter(Boolean).join('\n\n');

    case 'code': {
      const code = (data.rich_text ?? []).map((item: NotionObject) => item.plain_text ?? '').join('');
      return code.trim() ? codeBlock(code, data.language) : '';
    }

    case 'equation':
      return data.expression ? codeBlock(data.expression, 'latex') : '';

    case 'divider':
      return '---';

    case 'image': {
      // The caption goes in as the title too, so the site shows it under the picture.
      const title = caption ? ` "${caption.replace(/["\\]/g, '')}"` : '';
      if (data.type === 'file' && data.file?.url) {
        ctx.images.push(data.file.url);
        return `![${caption}](/api/blog?slug=${ctx.slug}&image=${ctx.images.length - 1}${title})`;
      }
      const url = data.external?.url;
      return isWebLink(url) ? `![${caption}](${url.replace(/[()\s]/g, encodeURIComponent)}${title})` : '';
    }

    case 'bookmark':
    case 'embed':
    case 'link_preview':
    case 'video':
    case 'audio':
    case 'pdf':
    case 'file': {
      // Files uploaded to Notion are left out: their links only last an hour.
      const url = data.url ?? data.external?.url;
      if (!isWebLink(url)) return '';
      return `[${escapeText(caption || data.name || url)}](${url.replace(/[()\s]/g, encodeURIComponent)})`;
    }

    case 'table':
      return renderTable(block, ctx);

    case 'column_list':
    case 'column':
      return childrenOf(block, ctx);

    case 'synced_block':
      // Only the original copy; a synced copy points at a block somewhere else.
      return data.synced_from ? '' : childrenOf(block, ctx);

    default:
      // A block the site doesn't know still shows its words.
      return [text && escapeLineStart(text), await childrenOf(block, ctx)].filter(Boolean).join('\n\n');
  }
}

export async function renderBlocks(blocks: NotionObject[], ctx: RenderContext): Promise<string> {
  let out = '';
  let previousType = '';
  let number = 0;

  for (const block of blocks) {
    if (ctx.counter.blocks >= MAX_BLOCKS) break;
    if (block.in_trash || block.archived) continue;

    number = block.type === 'numbered_list_item' && previousType === 'numbered_list_item' ? number + 1 : 1;
    const chunk = await renderBlock(block, ctx, number);
    if (!chunk) continue;

    const sameList = listKinds.has(block.type) && block.type === previousType;
    out += out ? (sameList ? '\n' : '\n\n') + chunk : chunk;
    previousType = block.type;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------

const json = (data: unknown, cache: string, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache },
  });

const publicFields = ({ slug, title, date, summary, tags }: Post) => ({ slug, title, date, summary, tags });

export async function GET(request: Request): Promise<Response> {
  if (!process.env.NOTION_TOKEN) return json({ posts: [] }, MISSING_CACHE);

  const params = new URL(request.url).searchParams;
  const slug = params.get('slug');
  const image = params.get('image');

  try {
    if (slug === null) return json({ posts: (await listPosts()).map(publicFields) }, LIST_CACHE);

    const post = /^[a-z0-9][a-z0-9-]{0,119}$/.test(slug)
      ? (await listPosts()).find((entry) => entry.slug === slug)
      : undefined;
    if (!post) return json({ post: null }, MISSING_CACHE, 404);

    const { body, images } = await postBody(post);

    if (image !== null) {
      const url = /^\d{1,3}$/.test(image) ? images[Number(image)] : undefined;
      // Notion's files are always https; plain http is only allowed for a local stand-in of Notion.
      if (!url || !(url.startsWith('https://') || (process.env.NOTION_API_URL && url.startsWith('http://'))))
        return json({ image: null }, MISSING_CACHE, 404);
      return new Response(null, { status: 302, headers: { Location: url, 'Cache-Control': IMAGE_CACHE } });
    }

    return json({ post: { ...publicFields(post), body } }, LIST_CACHE);
  } catch (error) {
    console.error('Notion blog:', error instanceof Error ? error.message : 'unknown error');
    return json({ posts: [], post: null }, 'no-store', 503);
  }
}
