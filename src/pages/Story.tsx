import { useParams, Navigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useStories, useStorageVersion } from '@/lib/useStories'
import { regionBySlug, deptByKey } from '@/data/taxonomy'
import { openSite } from '@/lib/links'
import { addStoryToTrip, getTrips } from '@/lib/saved'
import { Cover, PageHeader, RowCard, SaveButton, SectionHeader } from '@/components/ui'

export function Story() {
  const { id = '' } = useParams()
  const { stories } = useStories()
  useStorageVersion()
  const [added, setAdded] = useState<string | null>(null)
  const story = stories.find((s) => s.id === Number(id))
  if (!story) return <Navigate to="/" replace />
  const related = stories.filter((s) => s.id !== story.id && s.regions.some((r) => story.regions.includes(r))).slice(0, 4)
  const trips = getTrips()
  const date = new Date(story.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  return (
    <div className="pb-nav">
      <PageHeader back title="" />
      <div className="relative -mt-14">
        <Cover story={story} className="aspect-[4/3] w-full" />
      </div>
      <article className="px-5">
        <div className="mt-5 flex flex-wrap gap-2">
          {story.regions.map((r) => <Link key={r} to={`/regions/${r}`} className="kicker text-gold">{regionBySlug(r)?.name}</Link>)}
        </div>
        <h1 className="font-display mt-2 text-[34px] leading-[1.06] font-medium">{story.title}</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-stone">{story.dek}</p>
        <p className="mt-3 text-[12px] text-stone">{date}{story.depts.length ? ' · ' + story.depts.map((d) => deptByKey(d)?.label).join(', ') : ''}</p>
        <div className="mt-6 flex items-center gap-3">
          <button onClick={() => openSite(story.url)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-[15px] text-ivory">
            Read the full story <ArrowUpRight size={17} />
          </button>
          <SaveButton id={story.id} className="!h-12 !w-12 border border-charcoal/15" />
        </div>
        {trips.length > 0 && (
          <div className="mt-5 rounded-sm bg-sage p-4">
            <p className="kicker text-stone">Add to a trip</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {trips.map((t) => (
                <button key={t.id} className="chip flex items-center gap-1" aria-pressed={added === t.id} onClick={() => { addStoryToTrip(t.id, story.id); setAdded(t.id) }}>
                  <Plus size={13} /> {t.title}
                </button>
              ))}
            </div>
            {added && <p className="mt-2 text-[13px] text-forest">Added.</p>}
          </div>
        )}
      </article>
      {related.length > 0 && <SectionHeader title="Nearby" />}
      {related.map((s) => <RowCard key={s.id} story={s} />)}
    </div>
  )
}
