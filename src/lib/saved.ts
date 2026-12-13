import { read, write } from './storage'
import type { Trip } from './planner'

const SAVED_KEY = 'jsba.savedStories.v1'
const TRIPS_KEY = 'jsba.trips.v1'

export const getSavedIds = (): number[] => read<number[]>(SAVED_KEY, [])
export const isSaved = (id: number) => getSavedIds().includes(id)
export function toggleSaved(id: number): boolean {
  const ids = getSavedIds()
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids]
  write(SAVED_KEY, next)
  return next.includes(id)
}

export const getTrips = (): Trip[] => read<Trip[]>(TRIPS_KEY, [])
export const getTrip = (id: string) => getTrips().find((t) => t.id === id)
export function saveTrip(trip: Trip) {
  write(TRIPS_KEY, [trip, ...getTrips().filter((t) => t.id !== trip.id)])
}
export function deleteTrip(id: string) {
  write(TRIPS_KEY, getTrips().filter((t) => t.id !== id))
}
export function removeStop(tripId: string, dayIndex: number, stopIndex: number) {
  const trip = getTrip(tripId)
  if (!trip) return
  const days = trip.days.map((d, i) => (i === dayIndex ? { ...d, stops: d.stops.filter((_, j) => j !== stopIndex) } : d))
  saveTrip({ ...trip, days })
}
export function renameTrip(tripId: string, title: string) {
  const trip = getTrip(tripId)
  if (trip && title.trim()) saveTrip({ ...trip, title: title.trim() })
}
/** Adds a story to a trip's last day as a free slot. */
export function addStoryToTrip(tripId: string, storyId: number) {
  const trip = getTrip(tripId)
  if (!trip) return
  const days = trip.days.map((d, i) => (i === trip.days.length - 1 && !d.stops.some((s) => s.storyId === storyId) ? { ...d, stops: [...d.stops, { slot: 'anytime' as const, storyId }] } : d))
  saveTrip({ ...trip, days })
}
