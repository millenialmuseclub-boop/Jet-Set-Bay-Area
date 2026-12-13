import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { BottomNav } from '@/components/ui'
import { Today } from '@/pages/Today'
import { Regions, RegionDetail } from '@/pages/Regions'
import { WhatsOn } from '@/pages/WhatsOn'
import { Plan } from '@/pages/Plan'
import { Saved, TripDetail } from '@/pages/Saved'
import { Story } from '@/pages/Story'
import { Section, LatinConnection } from '@/pages/Section'
import { About } from '@/pages/About'

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export function AppRoutes() {
  return (
    <>
      <ScrollReset />
      <main className="mx-auto max-w-lg">
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/regions" element={<Regions />} />
          <Route path="/regions/:slug" element={<RegionDetail />} />
          <Route path="/whats-on" element={<WhatsOn />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/saved/trips/:tripId" element={<TripDetail />} />
          <Route path="/story/:id" element={<Story />} />
          <Route path="/section/:key" element={<Section />} />
          <Route path="/latin" element={<LatinConnection />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </>
  )
}

export default function App() {
  return <HashRouter><AppRoutes /></HashRouter>
}
