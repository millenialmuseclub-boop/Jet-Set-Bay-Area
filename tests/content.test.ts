import { describe, expect, it } from 'vitest'
import { plainText, fromWpV2, fromWpV11, mergeStories, type Story } from '@/lib/content'
import snapshot from '@/data/snapshot.json'
import { REGIONS } from '@/data/taxonomy'

const stories = (snapshot as { stories: Story[] }).stories

describe('content mapping', () => {
  it('decodes WordPress entities and strips tags', () => {
    expect(plainText('<p>Ca&#8217; Toga &amp; Lovina&nbsp;</p>\n')).toBe('Ca’ Toga & Lovina')
  })
  it('maps a wp/v2 post to regions and departments by id', () => {
    const s = fromWpV2({ id: 1, slug: 'x', date: '2026-12-01T10:00:00', link: 'https://thebrunchmanifesto.blog/x/', categories: [5835, 5839], tags: [5861, 5873], title: 'Bombera', excerpt: '<p>Hi</p>' })
    expect(s.regions).toEqual(['east-bay'])
    expect(s.depts).toEqual(['dining', 'latin'])
  })
  it('maps a public v1.1 post by slug, with its photo', () => {
    const s = fromWpV11({ ID: 2, slug: 'y', date: '2026-12-02T10:00:00-08:00', URL: 'https://thebrunchmanifesto.blog/y/', title: 'Napa &amp; more', excerpt: '', featured_image: 'https://example.com/a.jpg', categories: { Napa: { ID: 999, slug: 'bay-area-napa-valley' } }, tags: { W: { ID: 998, slug: 'the-art-of-the-weekend' } } })
    expect(s).toMatchObject({ title: 'Napa & more', regions: ['napa-valley'], depts: ['escapes'], weekend: true, image: 'https://example.com/a.jpg', date: '2026-12-02T10:00:00' })
  })
  it('merges live over bundled, newest first, and drops posts with no region', () => {
    const a = { ...stories[0] }
    const merged = mergeStories([a, stories[1]], [{ ...a, title: 'Updated' }, { ...a, id: -1, regions: [] }])
    expect(merged.map((s) => s.id)).toEqual([stories[0].id, stories[1].id])
    expect(merged[0].title).toBe('Updated')
  })
})

describe('bundled snapshot', () => {
  it('holds the published Bay Area stories with every region covered', () => {
    expect(stories.length).toBeGreaterThanOrEqual(100)
    for (const r of REGIONS) expect(stories.some((s) => s.regions.includes(r.slug)), r.slug).toBe(true)
  })
  it('links every story to the live website', () => {
    for (const s of stories) expect(s.url.startsWith('https://thebrunchmanifesto.blog/')).toBe(true)
  })
})
