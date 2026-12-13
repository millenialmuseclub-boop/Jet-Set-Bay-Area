import { useState } from 'react'
import { Link, useParams, Navigate, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useStories, useStorageVersion, storyById } from '@/lib/useStories'
import { getSavedIds, getTrips, getTrip, deleteTrip, removeStop, renameTrip } from '@/lib/saved'
import type { Trip } from '@/lib/planner'
import { PageHeader, RowCard, Empty, Cover } from '@/components/ui'

const SLOT_LABEL = { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', anytime: 'Any time' } as const

export function TripDays({ trip, editable = false }: { trip: Trip; editable?: boolean }) {
  return (
    <div>
      {trip.days.map((day, di) => (
        <div key={day.label} className="mt-6">
          <h3 className="kicker mx-5 text-stone">{day.label}</h3>
          <ol className="mx-5 mt-2 border-l border-gold/50 pl-5">
            {day.stops.map((stop, si) => {
              const s = storyById(stop.storyId)
              if (!s) return null
              return (
                <li key={stop.storyId} className="relative py-3">
                  <span className="absolute top-5 -left-[25px] h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                  <p className="kicker text-gold">{SLOT_LABEL[stop.slot]}{stop.nearby ? ' · Worth the drive' : ''}</p>
                  <div className="mt-1 flex gap-3">
                    <Link to={`/story/${s.id}`} className="flex min-w-0 flex-1 gap-3">
                      <Cover story={s} className="h-16 w-14 flex-none rounded-sm" />
                      <span className="font-display text-[19px] leading-tight font-medium">{s.title}</span>
                    </Link>
                    {editable && <button aria-label="Remove stop" className="flex-none text-stone" onClick={() => removeStop(trip.id, di, si)}><X size={18} /></button>}
                  </div>
                </li>
              )
            })}
            {day.stops.length === 0 && <li className="py-3 text-[14px] text-stone">Nothing planned yet.</li>}
          </ol>
        </div>
      ))}
    </div>
  )
}

export function Saved() {
  const { stories } = useStories()
  useStorageVersion()
  const [tab, setTab] = useState<'places' | 'trips'>('places')
  const saved = getSavedIds().map((id) => stories.find((s) => s.id === id)).filter((s) => s !== undefined)
  const trips = getTrips()
  return (
    <div className="pb-nav">
      <PageHeader kicker="On this phone" title="Saved" />
      <div className="mx-5 grid grid-cols-2 rounded-full bg-sage p-1" role="tablist">
        <button role="tab" aria-selected={tab === 'places'} className={`rounded-full py-2 text-[14px] ${tab === 'places' ? 'bg-paper shadow-sm' : 'text-stone'}`} onClick={() => setTab('places')}>Places & guides ({saved.length})</button>
        <button role="tab" aria-selected={tab === 'trips'} className={`rounded-full py-2 text-[14px] ${tab === 'trips' ? 'bg-paper shadow-sm' : 'text-stone'}`} onClick={() => setTab('trips')}>Trips ({trips.length})</button>
      </div>
      <div className="mt-4">
        {tab === 'places' && (saved.length ? saved.map((s) => <RowCard key={s.id} story={s} />) : <Empty>Tap the bookmark on any guide to keep it here.</Empty>)}
        {tab === 'trips' && (trips.length ? trips.map((t) => (
          <Link key={t.id} to={`/saved/trips/${t.id}`} className="rule mx-5 block py-4">
            <p className="kicker text-gold">{t.days.length > 1 ? 'Weekend' : 'Day'} · {t.days.reduce((n, d) => n + d.stops.length, 0)} stops</p>
            <p className="font-display mt-1 text-[24px] font-medium">{t.title}</p>
          </Link>
        )) : <Empty>No trips yet. <Link to="/plan" className="underline">Plan a weekend</Link>.</Empty>)}
      </div>
    </div>
  )
}

export function TripDetail() {
  const { tripId = '' } = useParams()
  const nav = useNavigate()
  useStories()
  useStorageVersion()
  const trip = getTrip(tripId)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  if (!trip) return <Navigate to="/saved" replace />
  return (
    <div className="pb-nav">
      <PageHeader back kicker="Your trip" title={trip.title} />
      <div className="mx-5 flex flex-wrap gap-2">
        <button className="chip" aria-pressed={editing} onClick={() => { setEditing(!editing); setName(trip.title); setConfirmDelete(false) }}>{editing ? 'Done' : 'Edit'}</button>
        {editing && (
          <button className="chip !border-terracotta text-terracotta" onClick={() => { if (confirmDelete) { deleteTrip(trip.id); nav('/saved') } else setConfirmDelete(true) }}>
            {confirmDelete ? 'Tap again to delete' : 'Delete trip'}
          </button>
        )}
      </div>
      {editing && (
        <form className="mx-5 mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); renameTrip(trip.id, name) }}>
          <label className="sr-only" htmlFor="trip-name">Trip name</label>
          <input id="trip-name" value={name} onChange={(e) => setName(e.target.value)} className="min-w-0 flex-1 rounded-full border border-charcoal/20 bg-paper px-4 py-2 text-[16px]" />
          <button type="submit" className="chip">Rename</button>
        </form>
      )}
      <TripDays trip={trip} editable={editing} />
      <p className="mx-5 mt-8 text-[13px] text-stone">Add more from any guide with “Add to a trip”.</p>
    </div>
  )
}
