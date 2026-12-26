import { isValidElement, type ReactNode, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { areas, COMMANDS_ID, layerName, layerOf, topicsOf, topicUrl } from '../content/registry'
import { MagnifyingGlass, X } from './uiIcons'

export const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')

export function plainText(node: ReactNode): string {
  if (Array.isArray(node)) return node.map(plainText).join(' ')
  if (isValidElement<{ children?: ReactNode }>(node)) return plainText(node.props.children)
  return typeof node === 'string' || typeof node === 'number' ? String(node) : ''
}

const entries = (['theory', 'project'] as const)
  .flatMap((a) =>
    topicsOf(a).map((t) => ({
      url: topicUrl(a, t.id),
      title: t.title,
      where: `${areas[a].name}, ${layerName(layerOf(a, t.id))}`,
      index: normalize(
        plainText([
          t.nav,
          t.title,
          t.summary,
          t.caption,
          t.visuals?.map((v) => v.caption),
          'checks' in t
            ? [t.checks.map((c) => [c.device, c.commands, c.purpose]), t.facts.map((f) => [f.term, f.detail])]
            : [
                [t.problem.issue, t.problem.need],
                t.concept,
                t.stepsTitle,
                t.steps.map((s) => [s.name, s.text]),
                t.table.title,
                t.table.rows,
                t.duties,
                t.takeaway,
                t.review.question,
                t.review.answer,
              ],
        ]),
      ),
    })),
  )
  .concat({
    url: topicUrl('project', COMMANDS_ID),
    title: 'Bảng lệnh kiểm tra',
    where: 'Tra cứu',
    index: 'bang lenh kiem tra',
  })

export function SearchButton() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [q, setQ] = useState('')
  const query = normalize(q).trim()
  const words = query.split(/\s+/)
  const hits = entries
    .filter((t) => words.every((w) => t.index.includes(w)))
    .sort((a, b) => Number(normalize(b.title).includes(query)) - Number(normalize(a.title).includes(query)))

  const show = () => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        show()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <button type="button" className="search-btn" aria-label="Tìm bài học" onClick={show}>
        <MagnifyingGlass size={18} />
        <span>Tìm bài học, lệnh</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="search"
        onClose={() => setQ('')}
        onClick={(e) => {
          // Bấm ra vùng nền ngoài hộp thoại thì đóng.
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        aria-label="Tìm bài học"
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
          const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input, .hits a'))
          const current = items.indexOf(document.activeElement as HTMLElement)
          if (current < 0) return
          event.preventDefault()
          const step = event.key === 'ArrowDown' ? 1 : -1
          items[(current + step + items.length) % items.length].focus()
        }}
      >
        <div className="search-in">
          <div className="finder">
            <MagnifyingGlass />
            <input
              autoFocus
              aria-label="Từ khóa"
              placeholder="Ví dụ: subnet, nslookup, sao lưu"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing)
                  dialog.current?.querySelector<HTMLElement>('.hits a')?.click()
              }}
            />
            <button type="button" className="icon-btn" aria-label="Đóng" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <div className="hits">
            {hits.map((t) => (
              <Link key={t.url} to={t.url} onClick={() => dialog.current?.close()}>
                <b>{t.title}</b>
                <small>{t.where}</small>
              </Link>
            ))}
            {!hits.length && <p>Không có bài nào khớp. Hãy thử từ khóa ngắn hơn.</p>}
          </div>
          <div className="shortcuts">
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> di chuyển
            </span>
            <span>
              <kbd>Enter</kbd> mở
            </span>
            <span>
              <kbd>Esc</kbd> đóng
            </span>
          </div>
        </div>
      </dialog>
    </>
  )
}
