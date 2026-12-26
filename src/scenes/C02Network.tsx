import type { ReactNode } from 'react'
import { devices, routersBetween, type DeviceId, type RouterId } from '../lib/routing'
import { Computer, Cross, Ground, Label, Mover, Packet, Router, SceneCanvas, Server, Slab, useCompact, Wire, type V3 } from './kit'
import { usePalette } from './palette'

export type NetworkMode = 'route' | 'address' | 'service' | 'flow'

interface Props {
  mode?: NetworkMode
  from?: DeviceId
  to?: DeviceId
  /** Gói tin bị hủy tại R2. */
  blocked?: boolean
}

const serverX: Record<string, number> = { DC01: -3.9, DC02: -1.3, SRV01: 1.3, FS01: 3.9 }
const routerX: Record<RouterId, number> = { R1: -3.2, R0: 0, R2: 3.2 }
const SERVER_Z = -4.7
const BUS_Z = -3
const PC_Z = 3.8
const WIRE_Y = 0.14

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

type P2 = [number, number]

/** Đường từ một máy tới router làm gateway của nó, trên mặt sàn. */
function access(id: DeviceId): P2[] {
  if (id === 'WS1') return [[routerX.R1, PC_Z - 0.4], [routerX.R1, 0]]
  if (id === 'WS2') return [[routerX.R2, PC_Z - 0.4], [routerX.R2, 0]]
  return [[serverX[id], SERVER_Z + 0.55], [serverX[id], BUS_Z], [routerX.R1, BUS_Z], [routerX.R1, 0]]
}

function route(from: DeviceId, to: DeviceId): P2[] {
  const hops = routersBetween(from, to)
  const a = access(from)
  const b = access(to).reverse()
  // Cùng subnet thì đi thẳng qua switch, không lên router.
  const points = hops.length ? [...a, ...b] : [...a.slice(0, 2), ...b.slice(-2)]
  return points.filter((p, i) => !i || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1])
}

const lift = (p: P2[], y: number): V3[] => p.map(([x, z]) => [x, y, z])

export default function C02Network(props: Props) {
  const moving = props.mode === 'flow' || (!!props.from && props.from !== props.to)
  return (
    <SceneCanvas span={[14, 10.8]} dir={[0.12, 0.95, 1]} target={[0, 0.2, 0]} animated={moving}>
      <Network {...props} />
    </SceneCanvas>
  )
}

function Network({ mode = 'route', from, to, blocked }: Props) {
  const pal = usePalette()
  const path = from && to && from !== to ? (blocked ? ([[routerX.R2, PC_Z - 0.4], [routerX.R2, 1.15]] as P2[]) : route(from, to)) : null
  const hops = path && !blocked ? routersBetween(from!, to!) : []
  const lit = (id: DeviceId) => mode === 'service' ? devices[id].zone === 'servers' : id === from || (!blocked && id === to)
  const flow = mode === 'flow'
  const compact = useCompact()

  return (
    <>
      <Ground y={-0.17} />
      <Slab at={[0, 0, SERVER_Z]} size={[10.4, 2]} />
      <Slab at={[routerX.R1, 0, PC_Z]} size={[3.8, 1.9]} />
      <Slab at={[routerX.R2, 0, PC_Z]} size={[3.8, 1.9]} />

      {Object.values(serverX).map((x) => (
        <Wire key={x} points={lift([[x, SERVER_Z + 0.55], [x, BUS_Z]], WIRE_Y)} />
      ))}
      <Wire points={lift([[serverX.DC01, BUS_Z], [serverX.FS01, BUS_Z]], WIRE_Y)} />
      <Wire points={lift([[routerX.R1, BUS_Z], [routerX.R1, PC_Z - 0.4]], WIRE_Y)} />
      <Wire points={lift([[routerX.R1, 0], [routerX.R2, 0], [routerX.R2, PC_Z - 0.4]], WIRE_Y)} />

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
          <Router at={[routerX[id], -0.12, 0]} on={hops.includes(id) || flow} />
          <Label at={[routerX[id], 1.05, 0]} tone="strong" sub={mode === 'address' && !compact ? routerNames[id][1] : flow && id === 'R2' ? 'ACL NV-IN' : undefined}>
            {mode === 'route' || compact ? id : routerNames[id][0]}
          </Label>
        </group>
      ))}
      <Computer at={[routerX.R1, 0.1, PC_Z]} on={lit('WS1') || flow} />
      <Computer at={[routerX.R2, 0.1, PC_Z]} on={lit('WS2') || flow} />

      {/* Góc nhìn dịch vụ trên màn hẹp đã kín chỗ phía trên máy chủ. */}
      {!(compact && mode === 'service') && (
        <Label at={compact ? [0, 4.1, SERVER_Z] : [1.6, 0.1, BUS_Z + 0.85]} sub="10.2.10.0/24">
          Vùng máy chủ
        </Label>
      )}
      <Label at={[routerX.R1, 0, PC_Z + 1.3]} sub="10.2.20.0/24">Lãnh đạo, Phòng 1</Label>
      <Label at={[routerX.R2, 0, PC_Z + 1.3]} sub="10.2.30.0/24">Phòng 2 đến 6</Label>
      {mode === 'address' && !compact && (
        <>
          <Label at={[-1.6, 0.1, 0.55]} sub="172.16.12.0/30" />
          <Label at={[1.6, 0.1, 0.55]} sub="172.16.23.0/30" />
        </>
      )}

      {path && (
        <>
          <Wire points={lift(path, WIRE_Y + 0.03)} color={blocked ? pal.bad : pal.accent} width={7} />
          {blocked ? (
            <Cross at={[routerX.R2, 0.6, 1.15]} />
          ) : (
            <Mover points={lift(path, 0.85)}>
              <Packet />
            </Mover>
          )}
        </>
      )}
      {flow && (
        <>
          <Wire points={lift(route('WS2', 'DC02'), WIRE_Y + 0.03)} color={pal.accent} width={7} />
          <Wire points={lift(route('WS1', 'DC02'), WIRE_Y + 0.03)} color={pal.accent} width={7} />
          <Wire points={[[routerX.R1 + 1.95, 0.3, PC_Z], [routerX.R2 - 1.95, 0.3, PC_Z]]} color={pal.bad} width={5} dashed />
          <Cross at={[0, 0.5, PC_Z]} />
          <Mover points={lift(route('WS2', 'DC02'), 0.85)} seconds={3.6}>
            <Packet />
          </Mover>
        </>
      )}
    </>
  )
}
