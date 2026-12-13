import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '@/App'
import { whatsOnGroups, isLatin } from '@/lib/sections'
import snapshot from '@/data/snapshot.json'
import type { Story } from '@/lib/content'

const stories = (snapshot as { stories: Story[] }).stories
const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>)

describe('screens', () => {
  beforeEach(() => { cleanup(); localStorage.clear(); window.scrollTo = () => {} })
  it('Today shows the masthead, lead story, regions and The Latin Connection', () => {
    open('/')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Jet Set Bay Area')
    expect(screen.getAllByText(stories[0].title).length).toBeGreaterThan(0)
    expect(screen.getByText('Nine regions')).toBeTruthy()
    expect(screen.getByText('The Latin Connection')).toBeTruthy()
  })
  it('a region filters by department', () => {
    open('/regions/east-bay')
    const all = stories.filter((s) => s.regions.includes('east-bay'))
    expect(screen.getByText(`All ${all.length}`)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Dining' }))
    const dining = all.filter((s) => s.depts.includes('dining'))
    expect(screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('/story/'))).toHaveLength(dining.length)
  })
  it('the planner builds a plan and saves it to Saved', () => {
    open('/plan')
    fireEvent.click(screen.getByRole('button', { name: 'Napa Valley' }))
    fireEvent.click(screen.getByRole('button', { name: 'Build my plan' }))
    expect(screen.getByText('A weekend in Napa')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Save this trip' }))
    expect(screen.getByText('Your trip')).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('jsba.trips.v1')!)).toHaveLength(1)
  })
  it('saving a story puts it under Saved', () => {
    open(`/story/${stories[3].id}`)
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[0])
    cleanup()
    open('/saved')
    expect(screen.getByText(stories[3].title)).toBeTruthy()
  })
  it('What’s On and The Latin Connection have stories', () => {
    const g = whatsOnGroups(stories)
    expect(g.now.length + g.comingUp.length + g.anyTime.length).toBeGreaterThan(5)
    open('/latin')
    expect(stories.filter(isLatin).length).toBeGreaterThan(3)
    for (const s of stories.filter(isLatin)) expect(screen.getByText(s.title)).toBeTruthy()
  })
})

describe('trip editing', () => {
  beforeEach(() => { cleanup(); localStorage.clear(); window.scrollTo = () => {} })
  it('renames a saved trip and deletes it with a second tap', () => {
    localStorage.setItem('jsba.trips.v1', JSON.stringify([{ id: 't9', title: 'Old name', createdAt: '', regions: [], interests: [], days: [{ label: 'Your day', stops: [{ slot: 'morning', storyId: stories[0].id }] }] }]))
    open('/saved/trips/t9')
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    fireEvent.change(screen.getByLabelText('Trip name'), { target: { value: 'Napa weekend' } })
    fireEvent.click(screen.getByRole('button', { name: 'Rename' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Napa weekend')
    fireEvent.click(screen.getByRole('button', { name: 'Remove stop' }))
    expect(JSON.parse(localStorage.getItem('jsba.trips.v1')!)[0].days[0].stops).toHaveLength(0)
    fireEvent.click(screen.getByRole('button', { name: 'Delete trip' }))
    fireEvent.click(screen.getByRole('button', { name: 'Tap again to delete' }))
    expect(JSON.parse(localStorage.getItem('jsba.trips.v1')!)).toHaveLength(0)
  })
})
