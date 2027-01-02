import { NvInFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const aclNvIn: ProjectTopic = {
  id: 'acl-nv-in',
  nav: 'ACL NV-IN',
  title: 'Extended ACL NV-IN trên R2',
  summary: 'Extended ACL NV-IN cho phép vùng Phòng 2 đến Phòng 6 truy cập máy chủ, chặn truy cập vùng Lãnh đạo và vùng quản trị. Chọn một yêu cầu để xem dòng nào được áp dụng.',
  related: 'acl',
  Figure: NvInFigure,
  caption: 'NV-IN được gắn theo chiều inbound trên interface Fa0/0 của R2, là interface gần nguồn nhất.',
  facts: [
    { term: 'Dòng 10', detail: 'Cho phép gói DHCP. Thiếu dòng này, máy trạm không nhận được địa chỉ IP.' },
    { term: 'Dòng 20', detail: 'Chặn truy cập vùng Lãnh đạo, Phòng 1 và ghi log.' },
    { term: 'Dòng 30', detail: 'Cho phép truy cập mọi dịch vụ trên vùng máy chủ.' },
    { term: 'Dòng 40', detail: 'Chặn lưu lượng còn lại, gồm cả vùng quản trị. Dòng này được khai báo rõ để ghi log, vì implicit deny không ghi log.' },
    { term: 'Ảnh hưởng tới gói trả lời', detail: 'ACL không theo dõi kết nối, nên NV-IN hủy cả gói trả lời từ máy trạm Phòng 2 về vùng Lãnh đạo hoặc vùng quản trị.' },
  ],
  checks: [{ device: 'Router', commands: ['show access-lists'], purpose: 'Xem số gói khớp từng dòng. Sau khi ping 10.2.20.50 từ máy Phòng 2, bộ đếm của dòng 20 phải tăng.' }],
}
