import { devices, routersBetween, type DeviceId, type RouterId } from '../lib/routing'

export type NodeId = DeviceId | RouterId

export interface Component {
  node: NodeId
  /** Tên đầy đủ trong hệ thống. */
  code: string
  ips: string[]
  role: string
  /** Laptop đang chạy thành phần này. */
  host: string
  /** id các bài tập lớn có cấu hình hoặc kiểm tra trên thiết bị này. */
  lessons: string[]
}

/** Danh mục thành phần C02. Bảng danh mục và sơ đồ ở trang chủ cùng đọc từ đây. */
export const components: Component[] = [
  { node: 'R1', code: 'R1-TRUSO', ips: ['10.2.10.1', '10.2.20.1', '172.16.12.1/30'], role: 'Default gateway của vùng máy chủ và vùng Lãnh đạo, Phòng 1. DHCP Relay.', host: 'Máy 1', lessons: ['quy-hoach-dia-chi', 'ripv2', 'dhcp-relay'] },
  { node: 'R0', code: 'R0-CORE', ips: ['172.16.12.2/30', '172.16.23.2/30'], role: 'Chuyển gói tin giữa R1 và R2.', host: 'Máy 1', lessons: ['kien-truc-c02', 'quy-hoach-dia-chi', 'ripv2'] },
  { node: 'R2', code: 'R2-NGHIEPVU', ips: ['10.2.30.1', '172.16.23.1/30'], role: 'Default gateway của vùng Phòng 2 đến Phòng 6. DHCP Relay và ACL NV-IN.', host: 'Máy 1', lessons: ['acl-nv-in', 'ripv2', 'dhcp-relay'] },
  { node: 'DC01', code: 'C02-DC01', ips: ['10.2.10.10'], role: 'Domain Controller, DNS, DHCP, giữ năm vai trò FSMO.', host: 'Máy 2', lessons: ['cay-ou', 'zone-dns', 'agdlp', 'dong-bo-gio', 'gpo-c02'] },
  { node: 'DC02', code: 'C02-DC02', ips: ['10.2.10.11'], role: 'Domain Controller, DNS, DHCP.', host: 'Máy 3', lessons: ['dhcp-relay', 'zone-dns', 'cay-ou'] },
  { node: 'SRV01', code: 'C02-SRV01', ips: ['10.2.10.20'], role: 'Web nội bộ trên IIS và thư điện tử trên MDaemon.', host: 'Máy 4', lessons: ['web-iis', 'thu-mdaemon'] },
  { node: 'FS01', code: 'C02-FS01', ips: ['10.2.10.30'], role: 'Lưu trữ tệp, Storage Spaces và sao lưu.', host: 'Máy 5', lessons: ['c02-pool', 'quyen-thu-muc', 'khoi-phuc'] },
  { node: 'WS1', code: 'C02-P1-WS01', ips: ['10.2.20.50'], role: 'Máy trạm Phòng 1, nhận địa chỉ theo reservation.', host: 'Máy 1', lessons: ['dhcp-relay', 'gpo-c02', 'acl-nv-in'] },
  { node: 'WS2', code: 'C02-P2-WS01', ips: ['DHCP, từ .21 đến .200'], role: 'Máy trạm Phòng 2.', host: 'Máy 1', lessons: ['hanh-trinh', 'dhcp-relay', 'gpo-c02'] },
]

const isRouter = (id: NodeId): id is RouterId => !(id in devices)

/** Các router mà gói tin từ máy trạm Phòng 2 đi qua để tới một thiết bị. */
export function pathFromStaff(to: NodeId): { hops: RouterId[]; blocked: boolean } {
  // ACL NV-IN đặt trên R2 nên gói tin sang vùng Lãnh đạo dừng tại đó.
  if (to === 'WS1') return { hops: ['R2'], blocked: true }
  if (!isRouter(to)) return { hops: routersBetween('WS2', to), blocked: false }
  const all = routersBetween('WS2', 'DC01')
  return { hops: all.slice(0, all.indexOf(to) + 1), blocked: false }
}
