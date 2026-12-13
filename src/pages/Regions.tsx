import { Link, useParams, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { useStories } from '@/lib/useStories'
import { REGIONS, DEPARTMENTS, regionBySlug, type DeptKey } from '@/data/taxonomy'
import { PageHeader, RowCard, Empty } from '@/components/ui'

export function Regions() {
  const { stories } = useStories()
  return (
    <div className="pb-nav">
      <PageHeader kicker="The map" title="Regions" dek="Nine places to start, from the city to the coast and the valleys." />
      <ul className="px-5">
        {REGIONS.map((r) => {
          const count = stories.filter((s) => s.regions.includes(r.slug)).length
          return (
            <li key={r.slug}>
              <Link to={`/regions/${r.slug}`} className="rule flex items-center gap-4 py-4">
                <span className="cover-pattern h-16 w-16 flex-none rounded-sm" style={{ backgroundColor: r.tone }} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-[24px] leading-tight font-medium">{r.name}</span>
                  <span className="block text-[13px] text-stone">{r.dek}</span>
                </span>
                <span className="kicker text-gold">{count}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function RegionDetail() {
  const { slug = '' } = useParams()
  const region = regionBySlug(slug)
  const { stories } = useStories()
  const [dept, setDept] = useState<DeptKey | null>(null)
  if (!region) return <Navigate to="/regions" replace />
  const here = stories.filter((s) => s.regions.includes(region.slug))
  const depts = DEPARTMENTS.filter((d) => here.some((s) => s.depts.includes(d.key)))
  const shown = dept ? here.filter((s) => s.depts.includes(dept)) : here
  return (
    <div className="pb-nav">
      <div className="cover-pattern pb-2 text-ivory" style={{ backgroundColor: region.tone }}>
        <div className="[&_*]:!text-ivory"><PageHeader back kicker="Region" title={region.name} dek={region.dek} /></div>
        <p className="px-5 pb-5 text-[13px] text-ivory/80">{region.towns.join(' · ')}</p>
      </div>
      <div className="scroller mt-4 !px-5" role="group" aria-label="Filter by department">
        <button className="chip" aria-pressed={dept === null} onClick={() => setDept(null)}>All {here.length}</button>
        {depts.map((d) => <button key={d.key} className="chip" aria-pressed={dept === d.key} onClick={() => setDept(d.key)}>{d.label}</button>)}
      </div>
      <div className="mt-3">{shown.length ? shown.map((s) => <RowCard key={s.id} story={s} />) : <Empty>No stories here yet.</Empty>}</div>
    </div>
  )
}
