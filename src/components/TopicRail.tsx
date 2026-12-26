import { useEffect, useState } from 'react'

export interface Section {
  id: string
  label: string
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Phần đang đọc: phần cuối cùng có tiêu đề đã đi qua mép trên màn hình. */
function useCurrent(sections: Section[]) {
  const [current, setCurrent] = useState(sections[0]?.id)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = sections.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < 160)
      const last = atEnd && window.scrollY > 0 ? sections[sections.length - 1] : (passed[passed.length - 1] ?? sections[0])
      setCurrent(last?.id)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sections])
  return current
}

export function TopicRail({ sections }: { sections: Section[] }) {
  const current = useCurrent(sections)
  // Phần sau dấu # của địa chỉ là đường dẫn trang, nên phải cuộn bằng nút thay vì liên kết neo.
  const go = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
    el.tabIndex = -1
    el.focus({ preventScroll: true })
  }
  return (
    <nav className="in-page" aria-label="Trong bài này">
      <b>Trong bài này</b>
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <button type="button" aria-current={s.id === current ? 'location' : undefined} onClick={() => go(s.id)}>
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
