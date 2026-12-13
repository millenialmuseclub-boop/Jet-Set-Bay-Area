import { useStories } from '@/lib/useStories'
import { whatsOnGroups } from '@/lib/sections'
import { PageHeader, RowCard, SectionHeader, Empty } from '@/components/ui'

export function WhatsOn() {
  const { stories } = useStories()
  const { now, comingUp, anyTime } = whatsOnGroups(stories)
  return (
    <div className="pb-nav">
      <PageHeader kicker="The calendar" title="What’s On" dek="Seasonal events, openings, exhibitions and the culture worth planning around." />
      <SectionHeader title="This season" />
      {now.length ? now.map((s) => <RowCard key={s.id} story={s} />) : <Empty>Nothing seasonal right now.</Empty>}
      <SectionHeader title="Coming up" />
      {comingUp.length ? comingUp.map((s) => <RowCard key={s.id} story={s} />) : <Empty>Nothing announced yet.</Empty>}
      <SectionHeader title="Exhibitions and culture" />
      {anyTime.map((s) => <RowCard key={s.id} story={s} />)}
    </div>
  )
}
