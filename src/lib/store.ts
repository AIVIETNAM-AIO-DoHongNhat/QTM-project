import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

/** Giá trị nhỏ lưu trong localStorage, mọi component đọc chung. */
function persisted<T>(key: string, parse: (raw: string | null) => T, format: (v: T) => string) {
  const read = () => {
    try {
      return parse(localStorage.getItem(key))
    } catch {
      return parse(null)
    }
  }
  let value = read()
  const listeners = new Set<() => void>()
  return {
    get: () => value,
    set(next: T) {
      value = next
      try {
        localStorage.setItem(key, format(next))
      } catch {
        // Trình duyệt chặn lưu trữ thì giá trị chỉ sống trong phiên này.
      }
      listeners.forEach((l) => l())
    },
    subscribe(l: () => void) {
      listeners.add(l)
      return () => void listeners.delete(l)
    },
  }
}

const sidebarStore = persisted('qtm-sidebar-collapsed', (raw) => raw === 'true', String)

export function useSidebar() {
  const collapsed = useSyncExternalStore(sidebarStore.subscribe, sidebarStore.get)
  return { collapsed, toggle: () => sidebarStore.set(!collapsed) }
}

export type Theme = 'light' | 'dark'
const themeStore = persisted<Theme>('qtm-theme', (r) => (r === 'dark' ? 'dark' : 'light'), (v) => v)

/** Đổi nền, nền mới lan ra từ nút bấm. Trình duyệt không hỗ trợ hoặc người dùng giảm chuyển động thì đổi ngay. */
function switchTheme(next: Theme, from?: Element) {
  const root = document.documentElement
  const apply = () => {
    root.dataset.theme = next
    flushSync(() => themeStore.set(next))
  }
  if (!from || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
  const box = from.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  root.style.setProperty('--x', `${x}px`)
  root.style.setProperty('--y', `${y}px`)
  root.style.setProperty('--reach', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
  document.startViewTransition(apply)
}

export function useTheme() {
  const theme = useSyncExternalStore(themeStore.subscribe, themeStore.get)
  const toggle = (from?: Element) => switchTheme(theme === 'dark' ? 'light' : 'dark', from)
  return { theme, toggle }
}

const doneStore = persisted<string[]>(
  'qtm-done',
  (r) => {
    const v: unknown = r ? JSON.parse(r) : []
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  },
  JSON.stringify,
)

export function useDone() {
  const done = useSyncExternalStore(doneStore.subscribe, doneStore.get)
  const toggle = (key: string) =>
    doneStore.set(done.includes(key) ? done.filter((k) => k !== key) : [...done, key])
  return { done, toggle }
}
