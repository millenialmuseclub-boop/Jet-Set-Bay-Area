import { useEffect, useSyncExternalStore } from 'react'
import snapshot from '@/data/snapshot.json'
import { fetchLive, mergeStories, readCachedLive, type Story } from './content'
import { subscribe } from './storage'

const bundled = (snapshot as { stories: Story[] }).stories
let current: Story[] = mergeStories(bundled, readCachedLive())
let status: 'bundled' | 'live' | 'offline' = 'bundled'
const listeners = new Set<() => void>()
let started = false

function startRefresh() {
  if (started || import.meta.env.VITE_PREVIEW) return
  started = true
  fetchLive()
    .then((live) => { current = mergeStories(bundled, live); status = 'live' })
    .catch(() => { status = 'offline' })
    .finally(() => listeners.forEach((fn) => fn()))
}

export function useStories() {
  useEffect(startRefresh, [])
  const stories = useSyncExternalStore((fn) => { listeners.add(fn); return () => listeners.delete(fn) }, () => current)
  return { stories, status, snapshotDate: (snapshot as { generatedAt: string }).generatedAt }
}

export const storyById = (id: number) => current.find((s) => s.id === id)

/** Re-renders when saved items or trips change. */
let version = 0
subscribe(() => { version++ })
export function useStorageVersion() {
  return useSyncExternalStore((fn) => subscribe(fn), () => version)
}
