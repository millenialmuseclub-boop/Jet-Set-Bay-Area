import type { Story } from './content'

const EVENT_WORDS = /\b(events?|holiday|festival|first look|opening|art week|stroll|december|january|february|season|exhibition|concert)\b/i
const SOON_WORDS = /\b(january|february|2027|opening|spring)\b/i

export const isWhatsOn = (s: Story) => s.depts.includes('whatson') || s.depts.includes('culture') || EVENT_WORDS.test(s.title)
export const isLatin = (s: Story) => s.depts.includes('latin')

/** What's On, grouped: happening now, coming up, and exhibitions and culture any time. */
export function whatsOnGroups(stories: Story[]) {
  const on = stories.filter(isWhatsOn)
  const comingUp = on.filter((s) => SOON_WORDS.test(s.title))
  const now = on.filter((s) => !comingUp.includes(s) && EVENT_WORDS.test(s.title))
  const anyTime = on.filter((s) => !comingUp.includes(s) && !now.includes(s))
  return { now, comingUp, anyTime }
}
