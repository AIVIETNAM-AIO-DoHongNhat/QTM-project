import { useState } from 'react'
import { Link } from 'react-router-dom'
import { components, pathFromStaff, type NodeId } from '../content/devices'
import { findTopic, topicUrl } from '../content/registry'
import { Icon, RouterGlyph } from '../figures/icons'
import { ArrowRight } from './uiIcons'

type P = [number, number]

// Tọa độ tính theo phần trăm của khung, dùng chung cho dây (SVG) và nút thiết bị (HTML).
const at: Record<NodeId, P> = {
  DC01: [14, 17],
  DC02: [38, 17],
  SRV01: [62, 17],
  FS01: [86, 17],
  R1: [22, 54],
  R0: [50, 54],
  R2: [78, 54],
  WS1: [22, 86],
  WS2: [78, 86],
}
const BUS = 37
const servers = ['DC01', 'DC02', 'SRV01', 'FS01'] as const
const order = components.map((c) => c.node)
const find = (id: NodeId) => components.find((c) => c.node === id)!

const draw = (points: P[]) => 'M' + points.map((p) => p.join(' ')).join('L')

const wires = [
  ...servers.map((id) => draw([at[id], [at[id][0], BUS]])),
  draw([[at.DC01[0], BUS], [at.FS01[0], BUS]]),
  draw([[at.R1[0], BUS], at.R1]),
  draw([at.R1, at.R0, at.R2]),
  draw([at.R1, at.WS1]),
  draw([at.R2, at.WS2]),
].join('')

/** Đường đi từ máy trạm Phòng 2 tới thiết bị đang chọn. */
function pathTo(id: NodeId): P[] {
  const { hops, blocked } = pathFromStaff(id)
  if (!hops.length) return []
  const points: P[] = [at.WS2, ...hops.map((r) => at[r])]
  if (!blocked && (servers as readonly NodeId[]).includes(id)) points.push([at.R1[0], BUS], [at[id][0], BUS], at[id])
  return points
}

function describe(id: NodeId) {
  const { hops, blocked } = pathFromStaff(id)
  if (blocked) return 'Gói tin từ máy trạm Phòng 2 bị ACL NV-IN hủy tại R2.'
  if (!hops.length) return 'Chọn thiết bị khác để xem đường đi của gói tin từ máy trạm này.'
  const via = hops.filter((r) => r !== id)
  return `Gói tin từ máy trạm Phòng 2 ${via.length ? `đi qua ${via.join(', ')} rồi ` : ''}tới ${id}.`
}

/** Sơ đồ C02 ở trang chủ: chọn thiết bị để xem vai trò và các bài liên quan. */
export function NetworkMap() {
  const [pick, setPick] = useState<NodeId>('DC01')
  const c = find(pick)
  const { hops, blocked } = pathFromStaff(pick)
  const path = pathTo(pick)
  const onPath = (id: NodeId) => id === pick || (hops as NodeId[]).includes(id) || (id === 'WS2' && hops.length > 0)

  return (
    <section className="net" aria-label="Sơ đồ hệ thống C02">
      <p className="net-hint">
        <b>Sơ đồ hệ thống C02</b> Bấm vào thiết bị để xem vai trò và đường đi của gói tin.
      </p>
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
        <div className="zone zone-c">
          <span>
            Phòng 2 đến 6 <code>10.2.30.0/24</code>
          </span>
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="wire-all" d={wires} />
          {path.length > 0 && (
            <g key={pick} className={blocked ? 'wire-on bad' : 'wire-on'}>
              <path d={draw(path)} />
              <path className="pulse" d={draw(path)} />
            </g>
          )}
          {blocked && <path className="wire-cut" d={draw([at.R2, at.R0, at.R1, at.WS1])} />}
        </svg>
        {order.map((id) => {
          const router = id === 'R1' || id === 'R0' || id === 'R2'
          const lit = onPath(id)
          return (
            <button
              key={id}
              type="button"
              className={`node${lit ? ' lit' : ''}${blocked && id === 'R2' ? ' stop' : ''}`}
              style={{ left: `${at[id][0]}%`, top: `${at[id][1]}%` }}
              aria-pressed={id === pick}
              onClick={() => setPick(id)}
            >
              {router ? (
                <svg className="icon" viewBox="0 0 74 50" aria-hidden="true">
                  <RouterGlyph x={37} y={24} on={lit} />
                </svg>
              ) : (
                <Icon kind={id.startsWith('WS') ? 'pc' : 'srv'} on={lit} />
              )}
              <b>{id === 'WS1' ? 'P1-WS01' : id === 'WS2' ? 'P2-WS01' : id}</b>
            </button>
          )
        })}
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
          <p className={blocked ? 'way bad' : 'way'}>{describe(pick)}</p>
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
