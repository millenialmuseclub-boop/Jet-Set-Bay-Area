import { beforeEach, describe, expect, it } from 'vitest'
import { toggleSaved, getSavedIds, saveTrip, getTrips, removeStop, addStoryToTrip, deleteTrip, renameTrip } from '@/lib/saved'
import type { Trip } from '@/lib/planner'

const trip: Trip = { id: 't1', title: 'A day in SF', createdAt: '', regions: ['san-francisco'], interests: [], days: [{ label: 'Your day', stops: [{ slot: 'morning', storyId: 1 }, { slot: 'evening', storyId: 2 }] }] }

describe('saved places and trips (on device)', () => {
  beforeEach(() => localStorage.clear())
  it('saves and unsaves a guide', () => {
    expect(toggleSaved(5)).toBe(true)
    expect(getSavedIds()).toEqual([5])
    expect(toggleSaved(5)).toBe(false)
    expect(getSavedIds()).toEqual([])
  })
  it('keeps trips across reloads in localStorage', () => {
    saveTrip(trip)
    expect(JSON.parse(localStorage.getItem('jsba.trips.v1')!)[0].id).toBe('t1')
  })
  it('edits a trip: remove a stop, add a guide once, rename, delete', () => {
    saveTrip(trip)
    removeStop('t1', 0, 0)
    addStoryToTrip('t1', 9)
    addStoryToTrip('t1', 9)
    renameTrip('t1', '  Sunday in SF ')
    expect(getTrips()[0]).toMatchObject({ title: 'Sunday in SF', days: [{ stops: [{ storyId: 2 }, { storyId: 9, slot: 'anytime' }] }] })
    deleteTrip('t1')
    expect(getTrips()).toEqual([])
  })
})
