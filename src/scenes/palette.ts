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

const shared = { gold: '#e2a93b', bad: '#bf4231', good: '#2f8f63' }

const light: Palette = {
  ...shared,
  accent: '#2a5ca8',
  accentDark: '#1f4f99',
  accentSoft: '#8faad2',
  body: '#c9d1dd',
  bodyDark: '#98a5b8',
  router: '#2c3c5a',
  routerTop: '#5b6f94',
  slab: '#ffffff',
  slabEdge: '#c3cfe0',
  wire: '#8a9bb6',
  screen: '#17243d',
}

const dark: Palette = {
  ...shared,
  accent: '#5a88cf',
  accentDark: '#3767b3',
  accentSoft: '#9dbbea',
  body: '#4a5d80',
  bodyDark: '#33435f',
  router: '#7283a3',
  routerTop: '#a0afc8',
  slab: '#223047',
  slabEdge: '#3a4c69',
  wire: '#6d83a8',
  screen: '#0f192b',
}

export const usePalette = () => (useTheme().theme === 'dark' ? dark : light)
