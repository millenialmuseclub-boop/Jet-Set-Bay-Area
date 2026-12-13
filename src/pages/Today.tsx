import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStories } from '@/lib/useStories'
import { REGIONS, DEPARTMENTS } from '@/data/taxonomy'
import { isLatin, whatsOnGroups } from '@/lib/sections'
import { LeadCard, RowCard, SectionHeader, TileCard } from '@/components/ui'

export function Today() {
  const { stories } = useStories()
  const [lead, ...rest] = stories
  const weekend = stories.filter((s) => s.weekend).slice(0, 6)
  const { now, comingUp } = whatsOnGroups(stories)
  const latin = stories.filter(isLatin).slice(0, 3)
  const [today] = useState(() => new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))
  if (!lead) return null
  return (
    <div className="pb-nav">
      <header className="pt-safe px-5 pb-6 text-center">
        <p className="kicker mt-6 text-stone">{today}</p>
        <h1 className="font-display mt-2 text-[44px] leading-none font-medium tracking-tight">Jet Set <span className="italic">Bay Area</span></h1>
        <p className="mt-2 text-[13px] tracking-wide text-stone">Fashion, fragrance, design and the table, region by region.</p>
      </header>
      <LeadCard story={lead} />

      <SectionHeader title="This weekend" to="/plan" label="Plan one" />
      <div className="scroller">{weekend.map((s) => <TileCard key={s.id} story={s} />)}</div>

      <SectionHeader title="What’s On" to="/whats-on" />
      {[...now, ...comingUp].slice(0, 3).map((s) => <RowCard key={s.id} story={s} />)}

      <SectionHeader title="Nine regions" to="/regions" />
      <div className="grid grid-cols-3 gap-2 px-5">
        {REGIONS.map((r) => (
          <Link key={r.slug} to={`/regions/${r.slug}`} className="cover-pattern flex aspect-square items-end rounded-sm p-2.5" style={{ backgroundColor: r.tone }}>
            <span className="font-display text-[17px] leading-tight text-ivory">{r.name}</span>
          </Link>
        ))}
      </div>

      <section className="mx-5 mt-10 rounded-sm bg-forest px-5 py-7 text-ivory">
        <p className="kicker text-gold-light">A series</p>
        <h2 className="font-display mt-1 text-[32px] leading-tight font-medium">The Latin Connection</h2>
        <p className="mt-2 text-[14px] text-ivory/80">Latin American fashion, food, art and culture in California.</p>
        <ul className="mt-4 space-y-3">
          {latin.map((s) => (
            <li key={s.id}><Link to={`/story/${s.id}`} className="font-display block text-[19px] leading-snug underline-offset-4 hover:underline">{s.title}</Link></li>
          ))}
        </ul>
        <Link to="/latin" className="kicker mt-5 inline-block text-gold-light">Read the series</Link>
      </section>

      <SectionHeader title="The departments" />
      <div className="flex flex-wrap gap-2 px-5">
        {DEPARTMENTS.filter((d) => d.key !== 'latin' && d.key !== 'whatson').map((d) => (
          <Link key={d.key} to={`/section/${d.key}`} className="chip">{d.label}</Link>
        ))}
      </div>

      <SectionHeader title="Latest" />
      {rest.slice(0, 8).map((s) => <RowCard key={s.id} story={s} />)}
      <p className="mx-5 mt-8 text-center text-[12px] text-stone"><Link to="/about" className="underline">About this app</Link></p>
    </div>
  )
}
