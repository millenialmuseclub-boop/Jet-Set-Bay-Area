import { describe, expect, it } from 'vitest'
import { planWeekend } from '@/lib/planner'
import snapshot from '@/data/snapshot.json'
import type { Story } from '@/lib/content'

const stories = (snapshot as { stories: Story[] }).stories
const at = new Date('2026-12-12T09:00:00Z')

describe('weekend planner', () => {
  it('builds a full weekend: two days, three stops each, no repeats', () => {
    const trip = planWeekend(stories, { regions: ['napa-valley'], interests: ['dining'], length: 'weekend', pace: 'full' }, at)
    expect(trip.days.map((d) => d.label)).toEqual(['Saturday', 'Sunday'])
    expect(trip.days.every((d) => d.stops.length === 3)).toBe(true)
    const ids = trip.days.flatMap((d) => d.stops.map((s) => s.storyId))
    expect(new Set(ids).size).toBe(ids.length)
    expect(trip.title).toBe('A weekend in Napa')
  })
  it('keeps stops in the chosen region when it has enough stories', () => {
    const trip = planWeekend(stories, { regions: ['east-bay'], interests: [], length: 'weekend', pace: 'full' }, at)
    for (const stop of trip.days.flatMap((d) => d.stops)) {
      expect(stories.find((s) => s.id === stop.storyId)!.regions).toContain('east-bay')
      expect(stop.nearby).toBeUndefined()
    }
  })
  it('anchors the morning with a weekend itinerary when the region has one', () => {
    const trip = planWeekend(stories, { regions: ['napa-valley'], interests: [], length: 'day', pace: 'easy' }, at)
    const first = stories.find((s) => s.id === trip.days[0].stops[0].storyId)!
    expect(first.weekend).toBe(true)
    expect(trip.days).toHaveLength(1)
    expect(trip.days[0].stops).toHaveLength(2)
  })
  it('puts dining in the evening when asked for food', () => {
    const trip = planWeekend(stories, { regions: ['san-francisco'], interests: ['dining'], length: 'day', pace: 'full' }, at)
    const evening = trip.days[0].stops.find((s) => s.slot === 'evening')!
    expect(stories.find((s) => s.id === evening.storyId)!.depts).toContain('dining')
  })
  it('is deterministic', () => {
    const input = { regions: ['marin-county' as const], interests: ['design' as const], length: 'weekend' as const, pace: 'full' as const }
    expect(planWeekend(stories, input, at)).toEqual(planWeekend(stories, input, at))
  })
  it('marks stops from outside the chosen region when the region runs short', () => {
    const trip = planWeekend(stories.filter((s) => !s.regions.includes('solano-county') || s.id % 3 === 0), { regions: ['solano-county'], interests: [], length: 'weekend', pace: 'full' }, at)
    expect(trip.days.flatMap((d) => d.stops).some((s) => s.nearby)).toBe(true)
  })
})
