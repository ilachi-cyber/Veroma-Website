/*
  Journal essays from Sanity, fetched at build time over Sanity's public HTTP API.
  No Sanity library ships to visitors. Publishing in the Studio triggers a Vercel rebuild through a webhook.
  Without SANITY_PROJECT_ID the Journal renders its empty state.
*/
import { escapeHtml } from './text';

const env = (import.meta.env ?? {}) as Record<string, string | undefined>;
const projectId = env.SANITY_PROJECT_ID;
const dataset = env.SANITY_DATASET ?? 'production';
const apiVersion = '2024-01-01';

export interface Essay {
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  category: string;
  excerpt: string;
  seoDescription?: string;
  cover?: { url: string; alt: string };
  body: PortableBlock[];
  html: string;
  readMinutes: number;
}

type Span = { _type: 'span'; text: string; marks?: string[] };
type MarkDef = { _key: string; _type: string; href?: string };
type PortableBlock = {
  _type: string;
  style?: string;
  listItem?: 'bullet' | 'number';
  children?: Span[];
  markDefs?: MarkDef[];
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
};

export const sanityConfigured = Boolean(projectId);

function imageUrl(ref: string, width = 1600): string {
  // Sanity's own reference format: image, id, dimensions, extension. Its separator is fixed by Sanity.
  const [, id, dims, ext] = ref.split('-');
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${dims}.${ext}?w=${width}&auto=format`;
}

function spans(block: PortableBlock): string {
  const defs = new Map((block.markDefs ?? []).map((d) => [d._key, d]));
  return (block.children ?? [])
    .map((s) => {
      let out = escapeHtml(s.text);
      for (const m of s.marks ?? []) {
        if (m === 'strong') out = `<strong>${out}</strong>`;
        else if (m === 'em') out = `<em>${out}</em>`;
        else {
          const d = defs.get(m);
          if (d?._type === 'link' && d.href) {
            const external = /^https?:/.test(d.href);
            out = `<a href="${escapeHtml(d.href)}"${external ? ' rel="noopener"' : ''}>${out}</a>`;
          }
        }
      }
      return out;
    })
    .join('');
}

export function toHtml(blocks: PortableBlock[]): string {
  const out: string[] = [];
  let list: 'bullet' | 'number' | null = null;
  const closeList = () => {
    if (list) out.push(list === 'bullet' ? '</ul>' : '</ol>');
    list = null;
  };
  for (const b of blocks) {
    if (b._type === 'image' && b.asset) {
      closeList();
      const cap = b.caption ? `<figcaption>${escapeHtml(b.caption)}</figcaption>` : '';
      out.push(`<figure><img src="${imageUrl(b.asset._ref)}" alt="${escapeHtml(b.alt ?? '')}" loading="lazy" decoding="async">${cap}</figure>`);
      continue;
    }
    if (b._type !== 'block') continue;
    if (b.listItem) {
      if (list !== b.listItem) {
        closeList();
        list = b.listItem;
        out.push(list === 'bullet' ? '<ul>' : '<ol>');
      }
      out.push(`<li>${spans(b)}</li>`);
      continue;
    }
    closeList();
    const tag = b.style === 'h2' ? 'h2' : b.style === 'h3' ? 'h3' : b.style === 'blockquote' ? 'blockquote' : 'p';
    out.push(`<${tag}>${spans(b)}</${tag}>`);
  }
  closeList();
  return out.join('\n');
}

function words(blocks: PortableBlock[]): number {
  return blocks.reduce((n, b) => n + (b.children ?? []).reduce((m, s) => m + s.text.split(/\s+/).filter(Boolean).length, 0), 0);
}

const query = `*[_type == "essay" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc){
  title, "slug": slug.current, author, publishedAt, category, excerpt, seoDescription,
  "coverRef": coverImage.asset._ref, "coverAlt": coverImage.alt, body
}`;

let cache: Essay[] | null = null;

export async function getEssays(): Promise<Essay[]> {
  if (!projectId) return [];
  if (cache) return cache;
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity request failed: ${res.status}`);
  const { result } = (await res.json()) as { result: any[] };
  cache = result.map((r) => {
    const body = (r.body ?? []) as PortableBlock[];
    return {
      title: r.title,
      slug: r.slug,
      author: r.author ?? 'Ilachi Vinit Nagada',
      publishedAt: r.publishedAt,
      category: r.category ?? 'Strategy',
      excerpt: r.excerpt ?? '',
      seoDescription: r.seoDescription,
      cover: r.coverRef ? { url: imageUrl(r.coverRef), alt: r.coverAlt ?? '' } : undefined,
      body,
      html: toHtml(body),
      readMinutes: Math.max(1, Math.round(words(body) / 220)),
    };
  });
  return cache;
}
