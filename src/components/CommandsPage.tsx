import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectGroups, topicUrl } from '../content/registry'
import type { DeviceTag } from '../content/types'
import { CommandLine } from './CommandLine'
import { Stepper } from './controls'
import { normalize, plainText } from './SearchDialog'
import { MagnifyingGlass } from './uiIcons'

const all = projectGroups.flatMap((g) =>
  g.topics.flatMap((topic) =>
    topic.checks.map((check) => ({
      topic,
      check,
      index: normalize(plainText([topic.nav, check.commands, check.purpose])),
    })),
  ),
)
const tags: DeviceTag[] = ['Router', 'DC', 'FS01', 'SRV01', 'Máy trạm']
const countOf = (tag: DeviceTag) => all.filter((r) => r.check.device === tag).length
const filters = [`Tất cả (${all.length})`, ...tags.map((t) => `${t} (${countOf(t)})`)]

export function CommandsPage() {
  const [pick, setPick] = useState(0)
  const [q, setQ] = useState('')
  const words = normalize(q).trim().split(/\s+/)
  const groups = tags
    .filter((_, i) => pick === 0 || pick === i + 1)
    .map((tag) => ({
      tag,
      rows: all.filter((r) => r.check.device === tag && words.every((w) => r.index.includes(w))),
    }))
    .filter((g) => g.rows.length)

  useEffect(() => {
    document.title = 'Bảng lệnh kiểm tra | Bài tập lớn | Quản trị mạng'
  }, [])

  return (
    <article className="topic wide" data-layer={0}>
      <header className="hd">
        <p className="crumb">
          <span className="chip">Tra cứu</span>
        </p>
        <h1>Bảng lệnh kiểm tra</h1>
        <p className="def">Các lệnh và thao tác kiểm tra hệ thống C02, xếp theo nơi thực hiện.</p>
      </header>
      <div className="body">
        <div className="filters">
          <Stepper items={filters} value={pick} onChange={setPick} label="Lọc theo thiết bị" />
          <div className="finder">
            <MagnifyingGlass size={18} />
            <input
              type="search"
              aria-label="Tìm lệnh"
              placeholder="Tìm lệnh hoặc mục đích"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </div>
        <div className="cmds" aria-live="polite">
          {groups.map(({ tag, rows }) => (
            <section key={tag}>
              <h2>{tag}</h2>
              <ul>
                {rows.map(({ topic, check }, i) => (
                  <li key={topic.id + i}>
                    <div>
                      <Link to={topicUrl('project', topic.id)}>
                        {topic.nav}
                      </Link>
                      <p>{check.purpose}</p>
                    </div>
                    <div>
                      {check.commands.length ? (
                        check.commands.map((c) => <CommandLine key={c} command={c} />)
                      ) : (
                        <p className="by-hand">Thao tác tay, không có lệnh</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!groups.length && <p className="none">Không có lệnh nào khớp. Hãy xóa từ khóa hoặc chọn thiết bị khác.</p>}
        </div>
      </div>
    </article>
  )
}
