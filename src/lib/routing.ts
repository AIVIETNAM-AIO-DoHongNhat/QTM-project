export type RouterId = 'R1' | 'R0' | 'R2'
/** Thiết bị chuyển gói tin giữa các mạng, gồm ba router và tường lửa. */
export type HopId = RouterId | 'FW01'
export type DeviceId = 'DC01' | 'DC02' | 'SRV01' | 'FS01' | 'ADM01' | 'WS1' | 'WS2'
export type NodeId = DeviceId | HopId
export type ZoneId = 'servers' | 'admin' | 'leaders' | 'staff'

export interface Device {
  id: DeviceId
  name: string
  ip: string
  zone: ZoneId
}

export const devices: Record<DeviceId, Device> = {
  DC01: { id: 'DC01', name: 'C02-DC01', ip: '10.2.10.10', zone: 'servers' },
  DC02: { id: 'DC02', name: 'C02-DC02', ip: '10.2.10.11', zone: 'servers' },
  SRV01: { id: 'SRV01', name: 'C02-SRV01', ip: '10.2.10.20', zone: 'servers' },
  FS01: { id: 'FS01', name: 'C02-FS01', ip: '10.2.10.30', zone: 'servers' },
  ADM01: { id: 'ADM01', name: 'C02-ADM01', ip: '10.2.40.10', zone: 'admin' },
  WS1: { id: 'WS1', name: 'C02-P1-WS01', ip: '10.2.20.50', zone: 'leaders' },
  WS2: { id: 'WS2', name: 'C02-P2-WS01', ip: '10.2.30.21', zone: 'staff' },
}

const isDevice = (id: NodeId): id is DeviceId => id in devices
export const zoneOf = (id: DeviceId) => devices[id].zone
export const gateway: Record<ZoneId, HopId> = { servers: 'R1', admin: 'FW01', leaders: 'R1', staff: 'R2' }

/** Các chặng mà gói tin đi qua. R0 nối ba nhánh R1, R2 và FW01. Mảng rỗng nghĩa là hai máy cùng subnet. */
export function hopsBetween(from: DeviceId, to: NodeId): HopId[] {
  const a = gateway[zoneOf(from)]
  if (isDevice(to) && zoneOf(from) === zoneOf(to)) return []
  const b = isDevice(to) ? gateway[zoneOf(to)] : to
  if (a === b) return [a]
  return b === 'R0' ? [a, 'R0'] : [a, 'R0', b]
}

export interface Block {
  at: HopId
  /** Gói tin tới được đích, nhưng gói trả lời bị hủy. */
  reply?: boolean
}

/** Nơi gói tin bị hủy theo ACL NV-IN trên R2 và quy tắc của FW01. */
export function blockedAt(from: DeviceId, to: NodeId): Block | null {
  const a = zoneOf(from)
  if (!isDevice(to)) {
    // NV-IN chỉ cho phép đích thuộc vùng máy chủ. R1 có địa chỉ 10.2.10.1 trong vùng này.
    if (a === 'staff' && (to === 'R0' || to === 'FW01')) return { at: 'R2' }
    return to === 'FW01' && a !== 'admin' ? { at: 'FW01' } : null
  }
  const b = zoneOf(to)
  if (a === b) return null
  if (a === 'staff' && b !== 'servers') return { at: 'R2' }
  if (b === 'admin') return { at: 'FW01' }
  // NV-IN không theo dõi kết nối nên hủy cả gói trả lời của máy trạm Phòng 2.
  return b === 'staff' && a !== 'servers' ? { at: 'R2', reply: true } : null
}

export interface Path {
  nodes: string[]
  /** Băng thông từng link, đơn vị Mbps. */
  links: number[]
}

const REFERENCE_MBPS = 100
export const hopCount = (p: Path) => p.links.length
export const ospfCost = (p: Path) =>
  p.links.reduce((sum, mbps) => sum + Math.max(1, Math.floor(REFERENCE_MBPS / mbps)), 0)

export const choosePath = (paths: Path[], protocol: 'rip' | 'ospf') => {
  const metric = protocol === 'rip' ? hopCount : ospfCost
  return paths.reduce((best, p) => (metric(p) < metric(best) ? p : best))
}

export const samplePaths: Path[] = [
  { nodes: ['A', 'B', 'D'], links: [10, 10] },
  { nodes: ['A', 'C', 'E', 'D'], links: [100, 100, 100] },
]
