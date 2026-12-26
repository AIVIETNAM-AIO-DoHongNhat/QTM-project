export type RouterId = 'R1' | 'R0' | 'R2'
export type DeviceId = 'DC01' | 'DC02' | 'SRV01' | 'FS01' | 'WS1' | 'WS2'
export type ZoneId = 'servers' | 'leaders' | 'staff'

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
  WS1: { id: 'WS1', name: 'C02-P1-WS01', ip: '10.2.20.50', zone: 'leaders' },
  WS2: { id: 'WS2', name: 'C02-P2-WS01', ip: '10.2.30.21', zone: 'staff' },
}

const chain: RouterId[] = ['R1', 'R0', 'R2']
export const gatewayRouter: Record<ZoneId, RouterId> = { servers: 'R1', leaders: 'R1', staff: 'R2' }

/** Các router mà gói tin đi qua. Mảng rỗng nghĩa là hai máy cùng subnet. */
export function routersBetween(from: DeviceId, to: DeviceId): RouterId[] {
  const a = devices[from].zone
  const b = devices[to].zone
  if (a === b) return []
  const i = chain.indexOf(gatewayRouter[a])
  const j = chain.indexOf(gatewayRouter[b])
  return i <= j ? chain.slice(i, j + 1) : chain.slice(j, i + 1).reverse()
}

/** Hai vùng máy trạm bị ACL NV-IN chặn liên lạc với nhau. */
export function crossesWorkstationZones(from: DeviceId, to: DeviceId) {
  const zones = [devices[from].zone, devices[to].zone]
  return zones.includes('leaders') && zones.includes('staff')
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
