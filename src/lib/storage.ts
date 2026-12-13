// Local-first persistence: saved places/guides and trips stay on the device.
// No account, nothing sent anywhere. Falls back to memory when localStorage
// is unavailable (private mode, sandboxed preview).

const memory = new Map<string, string>()

export function read<T>(key: string, fallback: T): T {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : memory.get(key) ?? null
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    const raw = memory.get(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  }
}

export function write<T>(key: string, value: T) {
  const raw = JSON.stringify(value)
  memory.set(key, raw)
  try { localStorage.setItem(key, raw) } catch { /* memory copy is enough */ }
  listeners.forEach((fn) => fn())
}

const listeners = new Set<() => void>()
export function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}
