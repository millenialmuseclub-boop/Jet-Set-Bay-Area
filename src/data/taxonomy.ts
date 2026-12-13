// Jet Set Bay Area taxonomy on thebrunchmanifesto.blog (WordPress.com).
// Regions are child categories of "Jet Set Bay Area" (5835); departments and
// series are tags. IDs and slugs were read from the live site on Dec 11-12, 2026.
// The runtime refresh matches on slug, so an ID change on the site is harmless.

export type RegionSlug =
  | 'san-francisco' | 'east-bay' | 'south-bay' | 'peninsula' | 'marin-county'
  | 'sonoma-county' | 'napa-valley' | 'solano-county' | 'beyond-the-bay'

export interface Region {
  slug: RegionSlug
  name: string
  short: string
  categoryId: number
  categorySlug: string
  dek: string
  towns: string[]
  /** CSS colour used for the region's typographic cover */
  tone: string
}

export const PARENT_CATEGORY = { id: 5835, slug: 'jet-set-bay-area' }
export const SITE = 'thebrunchmanifesto.blog'
export const SITE_URL = 'https://thebrunchmanifesto.blog'

export const REGIONS: Region[] = [
  { slug: 'san-francisco', name: 'San Francisco', short: 'SF', categoryId: 5837, categorySlug: 'bay-area-san-francisco', dek: 'Fashion, fragrance, fine dining, art and architecture.', towns: ['Hayes Valley', 'Fillmore', 'Mission', 'Castro', 'North Beach'], tone: '#2C493A' },
  { slug: 'east-bay', name: 'East Bay', short: 'East Bay', categoryId: 5839, categorySlug: 'bay-area-east-bay', dek: 'Independent designers, artisans, creative studios and food culture.', towns: ['Oakland', 'Berkeley', 'Alameda', 'Emeryville'], tone: '#A24D2C' },
  { slug: 'south-bay', name: 'South Bay', short: 'South Bay', categoryId: 5841, categorySlug: 'bay-area-south-bay', dek: 'Luxury shopping, fashion, multicultural dining and contemporary design.', towns: ['San José', 'Santa Clara', 'Los Gatos', 'Saratoga'], tone: '#6E5A3A' },
  { slug: 'peninsula', name: 'The Peninsula', short: 'Peninsula', categoryId: 5843, categorySlug: 'bay-area-peninsula', dek: 'Designer boutiques, wellness, refined dining and architecture.', towns: ['Palo Alto', 'Menlo Park', 'Woodside', 'Burlingame'], tone: '#3E5C6B' },
  { slug: 'marin-county', name: 'Marin County', short: 'Marin', categoryId: 5845, categorySlug: 'bay-area-marin-county', dek: 'Slow living, interiors, wellness, fashion and coastal retreats.', towns: ['Sausalito', 'Mill Valley', 'San Rafael', 'Point Reyes'], tone: '#4F6B4A' },
  { slug: 'sonoma-county', name: 'Sonoma County', short: 'Sonoma', categoryId: 5847, categorySlug: 'bay-area-sonoma-county', dek: 'Artisan fragrances, ceramics, farm-to-table dining and boutique hotels.', towns: ['Healdsburg', 'Sonoma', 'Sebastopol', 'Glen Ellen'], tone: '#7A4B3A' },
  { slug: 'napa-valley', name: 'Napa Valley', short: 'Napa', categoryId: 5849, categorySlug: 'bay-area-napa-valley', dek: 'Fine dining, luxury hospitality, spas, art and design.', towns: ['Napa', 'Yountville', 'St. Helena', 'Calistoga'], tone: '#5B3A4A' },
  { slug: 'solano-county', name: 'Solano County', short: 'Solano', categoryId: 5851, categorySlug: 'bay-area-solano-county', dek: 'Independent businesses, artists, antiques and culinary discoveries.', towns: ['Benicia', 'Vallejo', 'Suisun City', 'Vacaville'], tone: '#8A6A3B' },
  { slug: 'beyond-the-bay', name: 'Beyond the Bay', short: 'Beyond', categoryId: 5853, categorySlug: 'bay-area-beyond-the-bay', dek: 'Carmel, Big Sur, Sacramento, Davis, Winters, Mendocino and Santa Cruz.', towns: ['Carmel', 'Big Sur', 'Sacramento', 'Davis', 'Mendocino'], tone: '#33413F' },
]

export type DeptKey =
  | 'fashion' | 'fragrance' | 'beauty' | 'dining' | 'design' | 'culture' | 'stays'
  | 'escapes' | 'whatson' | 'latin' | 'architecture'

export interface Department { key: DeptKey; label: string; tagSlugs: string[]; tagIds: number[] }

/** Departments: the reader-facing sections. Series tags fold into the closest one. */
export const DEPARTMENTS: Department[] = [
  { key: 'fashion', label: 'Fashion', tagSlugs: ['bay-area-fashion', 'meet-the-designer', 'inside-the-atelier', 'women-behind-the-brand'], tagIds: [5855, 5875, 5877, 5895] },
  { key: 'fragrance', label: 'Fragrance', tagSlugs: ['bay-area-fragrance', 'the-scent-diary'], tagIds: [5857, 5879] },
  { key: 'beauty', label: 'Beauty', tagSlugs: ['bay-area-beauty', 'the-beauty-cabinet'], tagIds: [5859, 5881] },
  { key: 'dining', label: 'Dining', tagSlugs: ['bay-area-dining', 'worth-the-reservation', 'the-coffee-edit'], tagIds: [5861, 5887, 5889] },
  { key: 'design', label: 'Design', tagSlugs: ['bay-area-design', 'the-art-of-living', 'the-collectors-edit'], tagIds: [5863, 5883, 5885] },
  { key: 'architecture', label: 'Architecture', tagSlugs: ['bay-area-architecture'], tagIds: [5902] },
  { key: 'culture', label: 'Culture', tagSlugs: ['bay-area-culture'], tagIds: [5865] },
  { key: 'stays', label: 'Stays', tagSlugs: ['bay-area-stays', 'bay-area-stay', 'checked-in'], tagIds: [5867, 5905, 5891] },
  { key: 'escapes', label: 'Escapes', tagSlugs: ['bay-area-escapes', 'the-art-of-the-weekend'], tagIds: [5869, 5897] },
  { key: 'whatson', label: 'What’s On', tagSlugs: ['bay-area-whats-on'], tagIds: [5871] },
  { key: 'latin', label: 'The Latin Connection', tagSlugs: ['the-latin-connection'], tagIds: [5873] },
]

export const WEEKEND_TAG = { id: 5897, slug: 'the-art-of-the-weekend' }
export const LITTLE_BLACK_BOOK_TAG = { id: 5893, slug: 'the-little-black-book' }

export const regionBySlug = (slug: string) => REGIONS.find((r) => r.slug === slug)
export const deptByKey = (key: string) => DEPARTMENTS.find((d) => d.key === key)

/** Jet Set LatAM city pages on the same publication, for The Latin Connection. */
export const LATAM_CITIES = [
  { name: 'Mexico City', path: '/mexico-city/' },
  { name: 'Rio de Janeiro', path: '/rio-de-janeiro/' },
  { name: 'Cartagena', path: '/cartagena/' },
  { name: 'Guadalajara', path: '/guadalajara/' },
  { name: 'Buenos Aires', path: '/buenos-aires/' },
]
