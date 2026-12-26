import { type ReactNode, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { areas, COMMANDS_ID, topicUrl } from '../content/registry'
import { Logo } from './marks'
import { SearchButton } from './SearchDialog'
import { ThemeToggle } from './ThemeToggle'
import { List, X } from './uiIcons'

const commands = topicUrl('project', COMMANDS_ID)

function SiteNav() {
  const { pathname } = useLocation()
  const at = pathname === commands ? commands : Object.values(areas).find((a) => pathname.startsWith(a.path))?.path
  const links = [
    ['/', 'Trang chủ'],
    [areas.theory.path, areas.theory.name],
    [areas.project.path, areas.project.name],
    [commands, 'Bảng lệnh'],
  ]
  return (
    <nav className="site-nav" aria-label="Khu vực">
      {links.map(([to, name]) => (
        <Link key={to} to={to} aria-current={(to === '/' ? pathname === '/' : to === at) ? 'true' : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  )
}

/** Thanh trên cùng và ngăn menu. Mục lục của khu, nếu có, nằm trong ngăn này trên màn hẹp. */
type HeaderProps = {
  toc?: ReactNode
  sidebar?: { collapsed: boolean; toggle: () => void }
}

export function SiteHeader({ toc, sidebar }: HeaderProps) {
  const sidebarLabel = sidebar?.collapsed ? 'Mở mục lục' : 'Thu gọn mục lục'
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    // Mở rộng cửa sổ thì ngăn menu không còn, nên phải trả lại cuộn trang.
    const wide = matchMedia('(min-width: 1080px)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.classList.add('locked')
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.classList.remove('locked')
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <>
      <header className="bar">
        <Link to="/" className="brand" aria-label="Quản trị mạng, trang chủ">
          <Logo />
        </Link>
        {sidebar && (
          <button
            type="button"
            className="icon-btn sidebar-toggle"
            title={sidebarLabel}
            aria-label={sidebarLabel}
            aria-expanded={!sidebar.collapsed}
            aria-controls="menu"
            onClick={sidebar.toggle}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M9 4v16" />
              <path d={sidebar.collapsed ? 'M14 9l3 3-3 3' : 'M17 9l-3 3 3 3'} />
            </svg>
          </button>
        )}
        <SiteNav />
        <SearchButton />
        <ThemeToggle />
        <button
          type="button"
          className={toc ? 'icon-btn menu-btn' : 'icon-btn menu-btn nav-only'}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <List />}
        </button>
      </header>
      <aside onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)} id="menu" className={`side${open ? ' open' : ''}${toc ? '' : ' nav-only'}`}>
        <SiteNav />
        {/* Bấm lại đúng bài đang mở thì đường dẫn không đổi, vẫn cần đóng ngăn. */}
        <div>{toc}</div>
      </aside>
    </>
  )
}
