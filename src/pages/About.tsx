import { PageHeader } from '@/components/ui'
import { SITE_URL } from '@/data/taxonomy'
import { openSite } from '@/lib/links'
import { useStories } from '@/lib/useStories'

export function About() {
  const { status, snapshotDate } = useStories()
  return (
    <div className="pb-nav px-5">
      <PageHeader back kicker="About" title="Jet Set Bay Area" />
      <div className="space-y-4 px-0 text-[15px] leading-relaxed">
        <p>The Jet Set Bay Area guide to fashion, fragrance, design, dining and culture across nine Bay Area regions, from the editors of Jet Set LatAM.</p>
        <p><strong className="font-medium">Privacy.</strong> No account. Saved guides and trips stay on this phone and are never sent anywhere. The app reads our published stories from our website.</p>
        <p>Full stories open on our website, where our advertising and affiliate partners support the publication.</p>
        <button className="underline" onClick={() => openSite(SITE_URL + '/bay-area/')}>Visit Jet Set Bay Area on the web</button>
        <p className="text-[12px] text-stone">Stories: {status === 'live' ? 'up to date' : `bundled edition of ${new Date(snapshotDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`}. Version 0.1.0.</p>
      </div>
    </div>
  )
}
