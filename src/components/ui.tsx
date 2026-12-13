import { NavLink, Link, useNavigate } from 'react-router-dom'
import { Newspaper, Map, CalendarDays, Route, Bookmark, BookmarkCheck, ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Story } from '@/lib/content'
import { regionBySlug, deptByKey } from '@/data/taxonomy'
import { isSaved, toggleSaved } from '@/lib/saved'
import { useStorageVersion } from '@/lib/useStories'

const TABS = [
  { to: '/', label: 'Today', icon: Newspaper, end: true },
  { to: '/regions', label: 'Regions', icon: Map },
  { to: '/whats-on', label: 'What’s On', icon: CalendarDays },
  { to: '/plan', label: 'Plan', icon: Route },
  { to: '/saved', label: 'Saved', icon: Bookmark },
]

export function BottomNav() {
  return (
    <nav aria-label="Main" className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex flex-col items-center gap-1 py-2.5 text-[11px] tracking-wide ${isActive ? 'text-forest font-medium' : 'text-stone'}`}>
            <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function PageHeader({ kicker, title, dek, back }: { kicker?: string; title: string; dek?: string; back?: boolean }) {
  const nav = useNavigate()
  return (
    <header className="pt-safe px-5 pb-4">
      {back && (
        <button onClick={() => nav(-1)} className="mt-3 -ml-1 flex items-center gap-1 text-sm text-stone" aria-label="Back">
          <ChevronLeft size={18} /> Back
        </button>
      )}
      {kicker && <p className="kicker mt-5 text-gold">{kicker}</p>}
      <h1 className="font-display mt-1 text-[40px] leading-[1.02] font-medium">{title}</h1>
      {dek && <p className="mt-2 text-[15px] leading-relaxed text-stone">{dek}</p>}
    </header>
  )
}

export function SectionHeader({ title, to, label = 'See all' }: { title: string; to?: string; label?: string }) {
  return (
    <div className="rule mx-5 mt-9 flex items-baseline justify-between pt-3 pb-3">
      <h2 className="font-display text-[26px] font-medium">{title}</h2>
      {to && <Link to={to} className="kicker text-forest">{label}</Link>}
    </div>
  )
}

/** Photo when the live feed provides one; otherwise a typographic cover in the region's tone. */
export function Cover({ story, className = '' }: { story: Story; className?: string }) {
  const region = regionBySlug(story.regions[0])
  if (story.image) return <img src={story.image + '?w=900'} alt="" loading="lazy" className={`object-cover ${className}`} />
  return (
    <div className={`cover-pattern flex items-end p-4 ${className}`} style={{ backgroundColor: region?.tone ?? '#2C493A' }} aria-hidden="true">
      <span className="font-display text-[22px] leading-none text-ivory/90 italic">{region?.name}</span>
    </div>
  )
}

export function Meta({ story }: { story: Story }) {
  const region = regionBySlug(story.regions[0])
  const dept = deptByKey(story.depts[0])
  return <p className="kicker text-gold">{[region?.short, dept?.label].filter(Boolean).join(' · ')}</p>
}

export function SaveButton({ id, className = '' }: { id: number; className?: string }) {
  useStorageVersion()
  const saved = isSaved(id)
  const Icon = saved ? BookmarkCheck : Bookmark
  return (
    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaved(id) }} aria-pressed={saved} aria-label={saved ? 'Remove from saved' : 'Save'} className={`grid h-9 w-9 place-items-center rounded-full ${saved ? 'bg-forest text-ivory' : 'bg-paper/90 text-charcoal'} ${className}`}>
      <Icon size={17} strokeWidth={1.7} />
    </button>
  )
}

export function LeadCard({ story }: { story: Story }) {
  return (
    <Link to={`/story/${story.id}`} className="relative mx-5 block">
      <Cover story={story} className="aspect-[4/5] w-full rounded-sm" />
      <SaveButton id={story.id} className="absolute top-3 right-3" />
      <div className="mt-4"><Meta story={story} /></div>
      <h3 className="font-display mt-1 text-[30px] leading-[1.08] font-medium">{story.title}</h3>
      <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-stone">{story.dek}</p>
    </Link>
  )
}

export function RowCard({ story, trailing }: { story: Story; trailing?: ReactNode }) {
  return (
    <Link to={`/story/${story.id}`} className="rule mx-5 flex gap-4 py-4">
      <Cover story={story} className="h-24 w-20 flex-none rounded-sm" />
      <div className="min-w-0 flex-1">
        <Meta story={story} />
        <h3 className="font-display mt-1 text-[20px] leading-tight font-medium">{story.title}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] text-stone">{story.dek}</p>
      </div>
      {trailing ?? <SaveButton id={story.id} className="flex-none" />}
    </Link>
  )
}

export function TileCard({ story }: { story: Story }) {
  return (
    <Link to={`/story/${story.id}`} className="block w-[240px]">
      <Cover story={story} className="aspect-[3/4] w-full rounded-sm" />
      <div className="mt-3"><Meta story={story} /></div>
      <h3 className="font-display mt-1 line-clamp-3 text-[19px] leading-tight font-medium">{story.title}</h3>
    </Link>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="mx-5 rounded-sm bg-sage px-5 py-8 text-center text-[15px] text-stone">{children}</p>
}
