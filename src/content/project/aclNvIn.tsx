import { NvInFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const aclNvIn: ProjectTopic = {
  id: 'acl-nv-in',
  nav: 'ACL NV-IN',
  title: 'Extended ACL NV-IN trên R2',
  summary: 'Extended ACL NV-IN cho phép vùng Phòng 2 đến Phòng 6 truy cập máy chủ và chặn truy cập vùng Lãnh đạo. Chọn một yêu cầu để xem dòng nào được áp dụng.',
  related: 'acl',
  Figure: NvInFigure,
  caption: 'NV-IN được gắn theo chiều inbound trên interface Fa0/0 của R2, là interface gần nguồn nhất.',
  facts: [
    { term: 'Dòng 10', detail: 'Cho phép gói DHCP. Thiếu dòng này, máy trạm không nhận được địa chỉ IP.' },
    { term: 'Dòng 20', detail: 'Chặn truy cập vùng Lãnh đạo, Phòng 1 và ghi log.' },
    { term: 'Dòng 30', detail: 'Cho phép truy cập mọi dịch vụ trên vùng máy chủ.' },
    { term: 'Dòng 40', detail: 'Chặn lưu lượng còn lại. Dòng này được khai báo rõ để ghi log, vì implicit deny không ghi log.' },
  ],
  checks: [{ device: 'Router', commands: ['show access-lists'], purpose: 'Xem số gói khớp từng dòng.' }],
}
