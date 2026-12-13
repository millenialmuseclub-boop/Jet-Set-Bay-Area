import { useParams, Navigate, Link } from 'react-router-dom'
import { useStories } from '@/lib/useStories'
import { deptByKey, LATAM_CITIES, SITE_URL } from '@/data/taxonomy'
import { isLatin } from '@/lib/sections'
import { openSite } from '@/lib/links'
import { PageHeader, RowCard, Empty } from '@/components/ui'

export function Section() {
  const { key = '' } = useParams()
  const dept = deptByKey(key)
  const { stories } = useStories()
  if (!dept) return <Navigate to="/" replace />
  if (dept.key === 'latin') return <Navigate to="/latin" replace />
  const shown = stories.filter((s) => s.depts.includes(dept.key))
  return (
    <div className="pb-nav">
      <PageHeader back kicker="Department" title={dept.label} />
      {shown.length ? shown.map((s) => <RowCard key={s.id} story={s} />) : <Empty>No stories yet.</Empty>}
    </div>
  )
}

export function LatinConnection() {
  const { stories } = useStories()
  const shown = stories.filter(isLatin)
  return (
    <div className="pb-nav">
      <div className="bg-forest pb-2 text-ivory [&_h1]:!text-ivory [&_p]:!text-ivory/80 [&_button]:!text-ivory/80">
        <PageHeader back kicker="A series" title="The Latin Connection" dek="Latin American fashion, food, art and culture in California, and the threads that run back to Mexico City, Rio and beyond." />
      </div>
      <div className="mt-2">{shown.map((s) => <RowCard key={s.id} story={s} />)}</div>
      <section className="mx-5 mt-10">
        <p className="kicker text-gold">From Jet Set LatAM</p>
        <h2 className="font-display mt-1 text-[26px] font-medium">Follow the thread south</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {LATAM_CITIES.map((c) => <button key={c.path} className="chip" onClick={() => openSite(SITE_URL + c.path)}>{c.name}</button>)}
        </div>
        <p className="mt-4 text-[13px] text-stone">Planning a trip there? <Link to="/about" className="underline">Jet Set LatAM</Link> is our app for Latin America.</p>
      </section>
    </div>
  )
}
