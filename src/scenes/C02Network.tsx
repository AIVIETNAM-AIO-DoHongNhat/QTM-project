import type { ReactNode } from 'react'
import { blockedAt, devices, gateway, hopsBetween, zoneOf, type DeviceId, type HopId, type NodeId, type RouterId } from '../lib/routing'
import { Computer, Cross, Firewall, Ground, Label, Mover, Packet, Router, SceneCanvas, Server, Slab, useCompact, Wire, type V3 } from './kit'
import { usePalette } from './palette'

export type NetworkMode = 'route' | 'address' | 'service' | 'flow'

interface Props {
  mode?: NetworkMode
  from?: DeviceId
  to?: NodeId
  /** Gói tin bị hủy ngay tại chặng đầu, dùng khi đích nằm ngoài sơ đồ. */
  blocked?: boolean
}

type P2 = [number, number]

const serverX: Record<string, number> = { DC01: -3.9, DC02: -1.3, SRV01: 1.3, FS01: 3.9 }
const hopAt: Record<HopId, P2> = { R1: [-3.7, 0], R0: [0, 0], R2: [3.7, 0], FW01: [0, 1.75] }
const SERVER_Z = -4.7
const BUS_Z = -3
const PC_Z = 3.9
const WIRE_Y = 0.14
const workstations = ['WS1', 'ADM01', 'WS2'] as const

const services: Record<string, ReactNode> = {
  DC01: <>AD, DNS<br />DHCP</>,
  DC02: <>AD, DNS<br />DHCP</>,
  SRV01: <>Web<br />Thư</>,
  FS01: <>Tệp<br />Sao lưu</>,
}
const routerNames: Record<RouterId, [string, string]> = {
  R1: ['R1-TRUSO', '.10.1 và .20.1'],
  R0: ['R0-CORE', ''],
  R2: ['R2-NGHIEPVU', '.30.1'],
}

const isDevice = (id: NodeId): id is DeviceId => id in devices

/** Đoạn dây từ một máy tới thiết bị làm gateway của nó, trên mặt sàn. */
function access(id: DeviceId): P2[] {
  if (zoneOf(id) === 'servers') return [[serverX[id], SERVER_Z + 0.55], [serverX[id], BUS_Z], [hopAt.R1[0], BUS_Z]]
  return [[hopAt[gateway[zoneOf(id)]][0], PC_Z - 0.4]]
}

function route(from: DeviceId, to: NodeId): P2[] {
  const hops = hopsBetween(from, to)
  const a = access(from)
  const b = isDevice(to) ? access(to).reverse() : []
  // Cùng subnet thì đi thẳng qua switch, không lên router.
  const points = hops.length ? [...a, ...hops.map((h) => hopAt[h]), ...b] : [...a.slice(0, 2), ...b.slice(-2)]
  return points.filter((p, i) => !i || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1])
}

/** Chỗ đặt dấu chặn, ngay trước thiết bị hủy gói tin. */
const stopAt = (hop: HopId): P2 => (hop === 'FW01' ? [0, 1.05] : [hopAt[hop][0], 1.15])

const lift = (p: P2[], y: number): V3[] => p.map(([x, z]) => [x, y, z])

export default function C02Network(props: Props) {
  const moving = props.mode === 'flow' || (!!props.from && props.from !== props.to)
  return (
    <SceneCanvas span={[14.4, 11.8]} dir={[0.04, 0.95, 1]} target={[0, 0.2, 0.35]} animated={moving}>
      <Network {...props} />
    </SceneCanvas>
  )
}

function Network({ mode = 'route', from, to, blocked }: Props) {
  const pal = usePalette()
  const compact = useCompact()
  const flow = mode === 'flow'
  const active = from && to && from !== to ? { from, to } : null
  const block = active && (blocked ? { at: gateway[zoneOf(active.from)], reply: false } : blockedAt(active.from, active.to))
  const allHops = active ? hopsBetween(active.from, active.to) : []
  // Gói tin bị hủy thì chỉ vẽ tới thiết bị hủy, gói trả lời bị hủy thì vẽ cả đường đi.
  const cut = !!block && !block.reply
  const hops = cut ? allHops.slice(0, allHops.indexOf(block.at)) : allHops
  const path: P2[] | null = !active ? null : cut ? [...access(active.from), ...hops.map((h) => hopAt[h]), stopAt(block.at)] : route(active.from, active.to)
  const lit = (id: DeviceId) => (mode === 'service' ? zoneOf(id) === 'servers' : id === from || (!cut && id === to))
  const litHop = (id: HopId) => flow || hops.includes(id)

  return (
    <>
      <Ground y={-0.17} />
      <Slab at={[0, 0, SERVER_Z]} size={[10.4, 2]} />
      <Slab at={[hopAt.R1[0], 0, PC_Z]} size={[3.3, 1.9]} />
      <Slab at={[0, 0, PC_Z]} size={[2.7, 1.9]} />
      <Slab at={[hopAt.R2[0], 0, PC_Z]} size={[3.3, 1.9]} />

      {Object.values(serverX).map((x) => (
        <Wire key={x} points={lift([[x, SERVER_Z + 0.55], [x, BUS_Z]], WIRE_Y)} />
      ))}
      <Wire points={lift([[serverX.DC01, BUS_Z], [serverX.FS01, BUS_Z]], WIRE_Y)} />
      <Wire points={lift([[hopAt.R1[0], BUS_Z], [hopAt.R1[0], PC_Z - 0.4]], WIRE_Y)} />
      <Wire points={lift([hopAt.R1, hopAt.R2, [hopAt.R2[0], PC_Z - 0.4]], WIRE_Y)} />
      <Wire points={lift([hopAt.R0, [0, PC_Z - 0.4]], WIRE_Y)} />

      {(['DC01', 'DC02', 'SRV01', 'FS01'] as const).map((id) => (
        <group key={id}>
          <Server at={[serverX[id], 0.1, SERVER_Z]} on={lit(id) || flow} />
          <Label at={[serverX[id], mode === 'service' ? 2.35 : 2.1, SERVER_Z]} tone={lit(id) ? 'accent' : 'strong'} sub={mode === 'service' ? services[id] : mode === 'address' && !compact ? devices[id].ip : mode === 'route' || mode === 'address' ? `.${devices[id].ip.split('.')[3]}` : undefined}>
            {id}
          </Label>
        </group>
      ))}
      {(['R1', 'R0', 'R2'] as const).map((id) => (
        <group key={id}>
          <Router at={[hopAt[id][0], -0.12, 0]} on={litHop(id)} />
          <Label at={[hopAt[id][0], 1.05, 0]} tone="strong" sub={mode === 'address' && !compact ? routerNames[id][1] : flow && id === 'R2' ? 'ACL NV-IN' : undefined}>
            {mode === 'route' || compact ? id : routerNames[id][0]}
          </Label>
        </group>
      ))}
      <Firewall at={[hopAt.FW01[0], -0.08, hopAt.FW01[1]]} on={litHop('FW01')} />
      <Label at={[compact ? 1.45 : 1.55, 0.35, hopAt.FW01[1]]} tone="strong" sub={mode === 'address' && !compact ? '.41.2 và .40.1' : undefined}>
        FW01
      </Label>
      {workstations.map((id) => (
        <Computer key={id} at={[hopAt[gateway[zoneOf(id)]][0], 0.1, PC_Z]} on={lit(id) || flow} />
      ))}

      {/* Góc nhìn dịch vụ trên màn hẹp đã kín chỗ phía trên máy chủ. */}
      {!(compact && mode === 'service') && (
        <Label at={compact ? [0, 4.1, SERVER_Z] : [1.6, 0.1, BUS_Z + 0.85]} sub="10.2.10.0/24">
          Vùng máy chủ
        </Label>
      )}
      <Label at={[hopAt.R1[0], 0, PC_Z + 1.3]} sub="10.2.20.0/24">{compact ? 'Lãnh đạo, P1' : 'Lãnh đạo, Phòng 1'}</Label>
      <Label at={[0, 0, PC_Z + 1.3]} sub={mode === 'service' && !compact ? 'ADM01: RSAT, nhật ký' : '10.2.40.0/24'}>{compact ? 'Quản trị' : 'Vùng quản trị'}</Label>
      <Label at={[hopAt.R2[0], 0, PC_Z + 1.3]} sub="10.2.30.0/24">Phòng 2 đến 6</Label>
      {mode === 'address' && !compact && (
        <>
          <Label at={[-1.85, 0.1, 0.55]} sub="172.16.12.0/30" />
          <Label at={[1.85, 0.1, 0.55]} sub="172.16.23.0/30" />
          <Label at={[-1.05, 0.1, 1.15]} sub="10.2.41.0/30" />
        </>
      )}

      {path && (
        <>
          <Wire points={lift(path, WIRE_Y + 0.03)} color={block ? pal.bad : pal.accent} width={7} />
          {block && <Cross at={[stopAt(block.at)[0], 0.6, stopAt(block.at)[1]]} scale={block.at === 'FW01' ? 0.7 : 1} />}
          {!cut && (
            <Mover points={lift(path, 0.85)}>
              <Packet />
            </Mover>
          )}
        </>
      )}
      {flow && (
        <>
          {workstations.map((id) => (
            <Wire key={id} points={lift(route(id, 'DC02'), WIRE_Y + 0.03)} color={pal.accent} width={7} />
          ))}
          {/* Ba vùng phía dưới không mở kết nối trực tiếp tới nhau. */}
          {[-1.7, 1.7].map((x) => (
            <group key={x}>
              <Wire points={[[x - 0.35, 0.3, PC_Z], [x + 0.35, 0.3, PC_Z]]} color={pal.bad} width={5} dashed />
              <Cross at={[x, 0.5, PC_Z]} scale={0.7} />
            </group>
          ))}
          {(['WS2', 'ADM01'] as const).map((id, i) => (
            <Mover key={id} points={lift(route(id, 'DC02'), 0.85)} seconds={3.6 + i * 0.8}>
              <Packet />
            </Mover>
          ))}
        </>
      )}
    </>
  )
}
