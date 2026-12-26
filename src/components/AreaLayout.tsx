import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { areas, COMMANDS_ID, layerOf, lessonNumber, topicUrl } from '../content/registry'
import type { Area } from '../content/types'
import { useSidebar } from '../lib/store'
import { Tick } from './marks'
import { Progress, useProgress } from './Progress'
import { SiteHeader } from './SiteHeader'

function Toc({ area }: { area: Area }) {
  const { isDone } = useProgress(area)
  return (
    <>
      <Progress area={area} />
      <nav aria-label={`Mục lục ${areas[area].name}`} className="toc">
        {areas[area].groups.map((g) => (
          <div key={g.label}>
            <p>
              <span>
                <b>{g.label}</b> {g.detail}
              </span>
              <small aria-label={`đã học ${g.topics.filter((t) => isDone(t.id)).length} trên ${g.topics.length} bài`}>
                {g.topics.filter((t) => isDone(t.id)).length}/{g.topics.length}
              </small>
            </p>
            {g.topics.map((t) => (
              <NavLink key={t.id} to={topicUrl(area, t.id)} data-layer={layerOf(area, t.id)}>
                <small>{lessonNumber(area, t.id)}</small>
                {t.nav}
                {isDone(t.id) && <Tick label="đã học" />}
              </NavLink>
            ))}
          </div>
        ))}
        {area === 'project' && (
          <div>
            <p>
              <b>Tra cứu</b>
            </p>
            <NavLink to={topicUrl(area, COMMANDS_ID)} data-layer={0}>
              Bảng lệnh kiểm tra
            </NavLink>
          </div>
        )}
      </nav>
    </>
  )
}

export function AreaLayout({ area }: { area: Area }) {
  const { pathname } = useLocation()
  const sidebar = useSidebar()
  const main = useRef<HTMLElement>(null)
  const shown = useRef<string | null>(null)

  useEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    window.scrollTo(0, 0)
    // Đưa tiêu điểm về nội dung để bàn phím và trình đọc màn hình theo kịp.
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  useEffect(() => {
    const active = document.querySelector<HTMLElement>('.toc a.active')
    if (active && active.offsetHeight) active.scrollIntoView({ block: 'nearest' })
  }, [pathname, sidebar.collapsed])

  return (
    <div className={sidebar.collapsed ? 'shell collapsed' : 'shell'}>
      <SiteHeader toc={<Toc area={area} />} sidebar={sidebar} />
      <main ref={main} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
