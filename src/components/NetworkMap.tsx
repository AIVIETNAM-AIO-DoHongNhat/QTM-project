import { useState } from 'react'
import { Link } from 'react-router-dom'
import { components, type NodeId } from '../content/devices'
import { findTopic, topicUrl } from '../content/registry'
import { Icon, RouterGlyph } from '../figures/icons'
import { blockedAt, hopsBetween, type DeviceId } from '../lib/routing'
import { Stepper } from './controls'
import { ArrowRight } from './uiIcons'

type P = [number, number]

// Tọa độ tính theo phần trăm của khung, dùng chung cho dây (SVG) và nút thiết bị (HTML).
const at: Record<NodeId, P> = {
  DC01: [14, 14],
  DC02: [38, 14],
  SRV01: [62, 14],
  FS01: [86, 14],
  R1: [17, 45],
  R0: [50, 45],
  R2: [83, 45],
  FW01: [50, 66],
  WS1: [17, 87],
  ADM01: [50, 87],
  WS2: [83, 87],
}
const BUS = 30
const servers = ['DC01', 'DC02', 'SRV01', 'FS01'] as const
const order = components.map((c) => c.node)
const find = (id: NodeId) => components.find((c) => c.node === id)!
const isServer = (id: NodeId) => (servers as readonly NodeId[]).includes(id)

const sources: { id: DeviceId; name: string }[] = [
  { id: 'WS2', name: 'Máy Phòng 2' },
  { id: 'WS1', name: 'Máy Phòng 1' },
  { id: 'ADM01', name: 'Máy quản trị' },
]
const shortName: Partial<Record<NodeId, string>> = { WS1: 'P1-WS01', WS2: 'P2-WS01' }

const draw = (points: P[]) => 'M' + points.map((p) => p.join(' ')).join('L')

const wires = [
  ...servers.map((id) => draw([at[id], [at[id][0], BUS]])),
  draw([[at.DC01[0], BUS], [at.FS01[0], BUS]]),
  draw([[at.R1[0], BUS], at.R1]),
  draw([at.R1, at.R0, at.R2]),
  draw([at.R0, at.FW01, at.ADM01]),
  draw([at.R1, at.WS1]),
  draw([at.R2, at.WS2]),
].join('')

/** Đường từ máy gửi tới thiết bị đang chọn, tách tại nơi gói tin bị hủy. */
function route(from: DeviceId, to: NodeId) {
  if (from === to) return { lit: [] as NodeId[], on: [] as P[], cut: [] as P[] }
  const hops = hopsBetween(from, to)
  const block = blockedAt(from, to)
  const last: P[] = isServer(to) ? [[at.R1[0], BUS], [at[to][0], BUS], at[to]] : hops.at(-1) === to ? [] : [at[to]]
  const stop = block && !block.reply ? hops.indexOf(block.at) : hops.length
  return {
    lit: [from, ...hops.slice(0, stop + 1)] as NodeId[],
    on: [at[from], ...hops.slice(0, stop + 1).map((h) => at[h]), ...(stop === hops.length ? last : [])],
    cut: stop === hops.length ? [] : [...hops.slice(stop).map((h) => at[h]), ...last],
  }
}

function describe(from: DeviceId, to: NodeId) {
  if (from === to) return 'Đây là máy gửi. Chọn thiết bị khác để xem đường đi của gói tin.'
  const sender = sources.find((s) => s.id === from)!.name.toLowerCase().replace('phòng', 'Phòng')
  const block = blockedAt(from, to)
  const name = shortName[to] ?? to
  if (block?.reply) return `Gói tin từ ${sender} tới được ${name}, nhưng ACL NV-IN trên R2 hủy gói trả lời nên kết nối không thành công.`
  if (block) return `Gói tin từ ${sender} bị ${block.at === 'R2' ? 'ACL NV-IN hủy tại R2' : 'tường lửa C02-FW01 chặn'}.`
  const via = hopsBetween(from, to).filter((h) => h !== to)
  return `Gói tin từ ${sender} ${via.length ? `đi qua ${via.join(', ')} rồi ` : ''}tới ${name}.`
}

/** Sơ đồ C02 ở trang chủ: chọn máy gửi và thiết bị để xem vai trò, đường đi và các bài liên quan. */
export function NetworkMap() {
  const [source, setSource] = useState(0)
  const [pick, setPick] = useState<NodeId>('DC01')
  const from = sources[source].id
  const c = find(pick)
  const block = from === pick ? null : blockedAt(from, pick)
  const { lit, on, cut } = route(from, pick)

  return (
    <section className="net" aria-label="Sơ đồ hệ thống C02">
      <div className="net-main">
        <div className="net-from">
          <span>Gói tin đi từ</span>
          <Stepper items={sources.map((s) => s.name)} value={source} onChange={setSource} label="Chọn máy gửi" />
        </div>
        <div className="net-map">
          <div className="zone zone-a">
            <span>
              Vùng máy chủ <code>10.2.10.0/24</code>
            </span>
          </div>
          <div className="zone zone-b">
            <span>
              Lãnh đạo, Phòng 1 <code>10.2.20.0/24</code>
            </span>
          </div>
          <div className="zone zone-d">
            <span>
              Quản trị <code>10.2.40.0/24</code>
            </span>
          </div>
          <div className="zone zone-c">
            <span>
              Phòng 2 đến 6 <code>10.2.30.0/24</code>
            </span>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="wire-all" d={wires} />
            {cut.length > 1 && <path className="wire-cut" d={draw(cut)} />}
            {on.length > 1 && (
              <g key={from + pick} className={block ? 'wire-on bad' : 'wire-on'}>
                <path d={draw(on)} />
                <path className="pulse" d={draw(on)} />
              </g>
            )}
          </svg>
          {order.map((id) => {
            const on = id === pick || lit.includes(id)
            return (
              <button
                key={id}
                type="button"
                className={`node${on ? ' lit' : ''}${block?.at === id ? ' stop' : ''}`}
                style={{ left: `${at[id][0]}%`, top: `${at[id][1]}%` }}
                aria-pressed={id === pick}
                onClick={() => setPick(id)}
              >
                {id === 'R1' || id === 'R0' || id === 'R2' ? (
                  <svg className="icon" viewBox="0 0 74 50" aria-hidden="true">
                    <RouterGlyph x={37} y={24} on={on} />
                  </svg>
                ) : (
                  <Icon kind={id === 'FW01' ? 'fw' : isServer(id) ? 'srv' : 'pc'} on={on} />
                )}
                <b>{shortName[id] ?? id}</b>
              </button>
            )
          })}
        </div>
      </div>
      <div className="net-info" aria-live="polite">
        <div>
          <h2>{c.code}</h2>
          <p className="ip">
            {c.ips.map((ip) => (
              <code key={ip}>{ip}</code>
            ))}
          </p>
          <p>{c.role}</p>
          <p className={block ? 'way bad' : 'way'}>{describe(from, pick)}</p>
        </div>
        <ul aria-label={`Bài liên quan tới ${c.code}`}>
          {c.lessons.map((id) => (
            <li key={id}>
              <Link to={topicUrl('project', id)}>
                {findTopic('project', id)!.nav}
                <ArrowRight size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
