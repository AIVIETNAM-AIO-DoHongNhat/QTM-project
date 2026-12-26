import { Sun, MoonStars } from './uiIcons'
import { useTheme } from '../lib/store'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={(e) => toggle(e.currentTarget)}
      aria-label={dark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
    >
      {dark ? <Sun /> : <MoonStars />}
    </button>
  )
}
