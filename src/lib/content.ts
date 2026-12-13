import { DEPARTMENTS, REGIONS, PARENT_CATEGORY, SITE, type DeptKey, type RegionSlug } from '@/data/taxonomy'

/** One editorial story from the publication, in the shape the app uses. */
export interface Story {
  id: number
  slug: string
  title: string
  dek: string
  url: string
  date: string // ISO, site-local time
  regions: RegionSlug[]
  depts: DeptKey[]
  weekend: boolean
  blackBook: boolean
  image?: string
}

export interface Snapshot { generatedAt: string; source: string; stories: Story[] }

const ENTITIES: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' }

/** Strips tags and decodes the entities WordPress puts in titles and excerpts. */
export function plainText(html: string): string {
  return (html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .trim()
}

function classify(catIds: number[], catSlugs: string[], tagIds: number[], tagSlugs: string[]) {
  const regions = REGIONS.filter((r) => catIds.includes(r.categoryId) || catSlugs.includes(r.categorySlug)).map((r) => r.slug)
  const depts = DEPARTMENTS.filter((d) => d.tagIds.some((id) => tagIds.includes(id)) || d.tagSlugs.some((s) => tagSlugs.includes(s))).map((d) => d.key)
  return {
    regions,
    depts,
    weekend: tagIds.includes(5897) || tagSlugs.includes('the-art-of-the-weekend'),
    blackBook: tagIds.includes(5893) || tagSlugs.includes('the-little-black-book'),
  }
}

/** Maps a post from the WordPress REST API (wp/v2 shape, as the snapshot uses). */
export function fromWpV2(p: { id: number; slug: string; date: string; link: string; categories: number[]; tags: number[]; title: string | { rendered: string }; excerpt: string | { rendered: string } }): Story {
  const title = typeof p.title === 'string' ? p.title : p.title.rendered
  const excerpt = typeof p.excerpt === 'string' ? p.excerpt : p.excerpt.rendered
  return { id: p.id, slug: p.slug, title: plainText(title), dek: plainText(excerpt), url: p.link, date: p.date, ...classify(p.categories, [], p.tags, []) }
}

interface V11Post { ID: number; slug: string; date: string; URL: string; title: string; excerpt: string; featured_image?: string; categories?: Record<string, { ID: number; slug: string }>; tags?: Record<string, { ID: number; slug: string }> }

/** Maps a post from the public WordPress.com API v1.1 (used for the live refresh on device). */
export function fromWpV11(p: V11Post): Story {
  const cats = Object.values(p.categories || {})
  const tags = Object.values(p.tags || {})
  return {
    id: p.ID, slug: p.slug, title: plainText(p.title), dek: plainText(p.excerpt), url: p.URL,
    date: p.date.slice(0, 19), image: p.featured_image || undefined,
    ...classify(cats.map((c) => c.ID), cats.map((c) => c.slug), tags.map((t) => t.ID), tags.map((t) => t.slug)),
  }
}

export const LIVE_ENDPOINT = `https://public-api.wordpress.com/rest/v1.1/sites/${SITE}/posts/?category=${PARENT_CATEGORY.slug}&number=100&fields=ID,slug,date,URL,title,excerpt,featured_image,categories,tags`

const CACHE_KEY = 'jsba.liveStories.v1'

/** Newest first, de-duplicated by id. Live stories win over bundled ones. */
export function mergeStories(bundled: Story[], live: Story[]): Story[] {
  const map = new Map<number, Story>()
  for (const s of bundled) map.set(s.id, s)
  for (const s of live) map.set(s.id, { ...map.get(s.id), ...s })
  return [...map.values()].filter((s) => s.regions.length > 0).sort((a, b) => b.date.localeCompare(a.date))
}

export function readCachedLive(): Story[] {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '[]') as Story[] } catch { return [] }
}

/** Fetches the latest stories from the publication's public API. Read only;
 *  failures (offline, blocked) leave the bundled snapshot in place. */
export async function fetchLive(fetcher: typeof fetch = fetch): Promise<Story[]> {
  const res = await fetcher(LIVE_ENDPOINT)
  if (!res.ok) throw new Error('WordPress ' + res.status)
  const data = (await res.json()) as { posts: V11Post[] }
  const stories = data.posts.map(fromWpV11)
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(stories)) } catch { /* storage full or private mode */ }
  return stories
}
