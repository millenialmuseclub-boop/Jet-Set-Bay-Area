import type { Story } from './content'
import { REGIONS, type DeptKey, type RegionSlug } from '@/data/taxonomy'

export type Slot = 'morning' | 'afternoon' | 'evening' | 'anytime'
export interface Stop { slot: Slot; storyId: number; nearby?: boolean }
export interface TripDay { label: string; stops: Stop[] }
export interface Trip { id: string; title: string; createdAt: string; regions: RegionSlug[]; interests: DeptKey[]; days: TripDay[] }

export interface PlanInput {
  regions: RegionSlug[]
  interests: DeptKey[]
  length: 'day' | 'weekend'
  pace: 'easy' | 'full'
}

const SLOT_FIT: Record<Exclude<Slot, 'anytime'>, DeptKey[]> = {
  morning: ['design', 'architecture', 'culture', 'fragrance', 'beauty'],
  afternoon: ['fashion', 'design', 'culture', 'escapes', 'fragrance', 'latin'],
  evening: ['dining', 'stays', 'whatson'],
}

function score(s: Story, input: PlanInput, slot: Exclude<Slot, 'anytime'>): number {
  let n = 0
  if (input.regions.length === 0 || s.regions.some((r) => input.regions.includes(r))) n += 10
  n += 3 * s.depts.filter((d) => input.interests.includes(d)).length
  n += 2 * s.depts.filter((d) => SLOT_FIT[slot].includes(d)).length
  if (s.weekend) n += 2
  if (s.blackBook) n += 1
  return n
}

/** Builds a weekend plan from the publication's stories. Deterministic: the
 *  same stories and choices always give the same plan, so it can be tested. */
export function planWeekend(stories: Story[], input: PlanInput, now = new Date()): Trip {
  const slots: Exclude<Slot, 'anytime'>[] = input.pace === 'full' ? ['morning', 'afternoon', 'evening'] : ['morning', 'evening']
  const dayLabels = input.length === 'weekend' ? ['Saturday', 'Sunday'] : ['Saturday']
  const used = new Set<number>()
  const inRegion = (s: Story) => input.regions.length === 0 || s.regions.some((r) => input.regions.includes(r))
  // Anchor each day with a weekend itinerary from the chosen regions when one exists.
  const anchors = stories.filter((s) => s.weekend && inRegion(s))
  const days: TripDay[] = dayLabels.map((label, i) => {
    const stops: Stop[] = []
    for (const slot of slots) {
      const anchor = slot === 'morning' ? anchors.find((a) => !used.has(a.id)) : undefined
      const pick = anchor ?? [...stories]
        .filter((s) => !used.has(s.id))
        .sort((a, b) => score(b, input, slot) - score(a, input, slot) || b.date.localeCompare(a.date))[0]
      if (!pick) continue
      used.add(pick.id)
      stops.push({ slot, storyId: pick.id, ...(inRegion(pick) ? {} : { nearby: true }) })
    }
    return { label: dayLabels.length > 1 ? label : (i === 0 ? 'Your day' : label), stops }
  })
  const names = input.regions.map((r) => REGIONS.find((x) => x.slug === r)?.short ?? r)
  const title = names.length ? `${input.length === 'weekend' ? 'A weekend' : 'A day'} in ${names.join(' & ')}` : `A Bay Area ${input.length === 'weekend' ? 'weekend' : 'day'}`
  return { id: 'trip-' + now.getTime().toString(36), title, createdAt: now.toISOString(), regions: input.regions, interests: input.interests, days }
}
