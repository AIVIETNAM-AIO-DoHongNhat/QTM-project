import { useTheme } from '../lib/store'

export interface Palette {
  /** Màu nhấn, dùng cho thiết bị và đường đi đang chọn. */
  accent: string
  accentDark: string
  accentSoft: string
  /** Thân thiết bị ở trạng thái nghỉ. */
  body: string
  bodyDark: string
  router: string
  routerTop: string
  slab: string
  slabEdge: string
  wire: string
  screen: string
  gold: string
  bad: string
  good: string
}

const shared = { gold: '#f4b52e', bad: '#d8432b', good: '#2fa36b' }

const light: Palette = {
  ...shared,
  accent: '#2a5bdc',
  accentDark: '#1747c9',
  accentSoft: '#8faaf0',
  body: '#c5d0e1',
  bodyDark: '#93a4bf',
  router: '#2c3c5a',
  routerTop: '#5b6f94',
  slab: '#ffffff',
  slabEdge: '#c3cfe0',
  wire: '#8a9bb6',
  screen: '#17243d',
}

const dark: Palette = {
  ...shared,
  accent: '#5b86f5',
  accentDark: '#3a62cf',
  accentSoft: '#9db7fa',
  body: '#4a5d80',
  bodyDark: '#33435f',
  router: '#7283a3',
  routerTop: '#a0afc8',
  slab: '#22314c',
  slabEdge: '#3a4e72',
  wire: '#6d83a8',
  screen: '#0f192b',
}

export const usePalette = () => (useTheme().theme === 'dark' ? dark : light)
