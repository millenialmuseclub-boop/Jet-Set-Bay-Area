import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStories } from '@/lib/useStories'
import { REGIONS, DEPARTMENTS, type DeptKey, type RegionSlug } from '@/data/taxonomy'
import { planWeekend, type PlanInput, type Trip } from '@/lib/planner'
import { saveTrip } from '@/lib/saved'
import { PageHeader } from '@/components/ui'
import { TripDays } from './Saved'

const INTERESTS = DEPARTMENTS.filter((d) => d.key !== 'whatson')
const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

export function Plan() {
  const { stories } = useStories()
  const nav = useNavigate()
  const [input, setInput] = useState<PlanInput>({ regions: [], interests: [], length: 'weekend', pace: 'full' })
  const [trip, setTrip] = useState<Trip | null>(null)
  return (
    <div className="pb-nav">
      <PageHeader kicker="The weekend planner" title="Plan a weekend" dek="Pick where and what you love. We’ll build a day-by-day plan from our guides, saved on this phone." />
      <form className="space-y-7 px-5" onSubmit={(e) => { e.preventDefault(); setTrip(planWeekend(stories, input)) }}>
        <fieldset>
          <legend className="kicker mb-3 text-gold">Where</legend>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((r) => <button type="button" key={r.slug} className="chip" aria-pressed={input.regions.includes(r.slug)} onClick={() => setInput({ ...input, regions: toggle<RegionSlug>(input.regions, r.slug) })}>{r.name}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="kicker mb-3 text-gold">What you love</legend>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((d) => <button type="button" key={d.key} className="chip" aria-pressed={input.interests.includes(d.key)} onClick={() => setInput({ ...input, interests: toggle<DeptKey>(input.interests, d.key) })}>{d.label}</button>)}
          </div>
        </fieldset>
        <fieldset className="grid grid-cols-2 gap-5">
          <div>
            <legend className="kicker mb-3 text-gold">How long</legend>
            <div className="flex gap-2">
              <button type="button" className="chip" aria-pressed={input.length === 'day'} onClick={() => setInput({ ...input, length: 'day' })}>A day</button>
              <button type="button" className="chip" aria-pressed={input.length === 'weekend'} onClick={() => setInput({ ...input, length: 'weekend' })}>Weekend</button>
            </div>
          </div>
          <div>
            <p className="kicker mb-3 text-gold">Pace</p>
            <div className="flex gap-2">
              <button type="button" className="chip" aria-pressed={input.pace === 'easy'} onClick={() => setInput({ ...input, pace: 'easy' })}>Easy</button>
              <button type="button" className="chip" aria-pressed={input.pace === 'full'} onClick={() => setInput({ ...input, pace: 'full' })}>Full</button>
            </div>
          </div>
        </fieldset>
        <button type="submit" className="w-full rounded-full bg-forest py-3.5 text-[15px] text-ivory">Build my plan</button>
      </form>
      {trip && (
        <section className="mt-10" aria-live="polite">
          <div className="rule mx-5 pt-4">
            <p className="kicker text-gold">Your plan</p>
            <h2 className="font-display mt-1 text-[30px] font-medium">{trip.title}</h2>
          </div>
          <TripDays trip={trip} />
          <div className="mx-5 mt-6 flex gap-3">
            <button className="flex-1 rounded-full bg-forest py-3.5 text-[15px] text-ivory" onClick={() => { saveTrip(trip); nav(`/saved/trips/${trip.id}`) }}>Save this trip</button>
            <button className="rounded-full border border-charcoal/20 px-5 py-3.5 text-[15px]" onClick={() => setTrip(null)}>Start over</button>
          </div>
          <p className="mx-5 mt-3 text-center text-[12px] text-stone">Saved trips stay on this phone. <Link to="/about" className="underline">Privacy</Link></p>
        </section>
      )}
    </div>
  )
}
