import { AddressFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const diaChi: ProjectTopic = {
  id: 'quy-hoach-dia-chi',
  nav: 'Quy hoạch địa chỉ',
  title: 'Quy hoạch địa chỉ IP',
  summary: 'Hệ thống C02 dùng ba subnet /24, chia theo mức nhạy cảm của dữ liệu. Chọn hai máy để xác định đường đi của gói tin.',
  related: 'subnet',
  Figure: AddressFigure,
  caption: 'Với subnet mask /24, ba octet đầu là Network ID và octet cuối là Host ID.',
  facts: [
    {
      term: 'Ba subnet chính',
      detail: (
        <>
          Máy chủ dùng <code>10.2.10.0/24</code>. Lãnh đạo và Phòng 1 dùng <code>10.2.20.0/24</code>. Phòng 2 đến Phòng 6 dùng <code>10.2.30.0/24</code>.
        </>
      ),
    },
    {
      term: 'Default gateway',
      detail: (
        <>
          Mỗi subnet dùng địa chỉ có octet cuối là 1. Ví dụ, <code>10.2.30.1</code> là địa chỉ của R2.
        </>
      ),
    },
    {
      term: 'Kết nối giữa các router',
      detail: (
        <>
          <code>172.16.12.0/30</code> và <code>172.16.23.0/30</code>. Mỗi subnet có đúng 2 địa chỉ dùng được cho hai đầu kết nối.
        </>
      ),
    },
  ],
  checks: [{ device: 'Máy trạm', commands: ['ping 10.2.30.1', 'tracert 10.2.10.10'], purpose: 'Ping tới default gateway của vùng trước, sau đó xem gói tin đi qua những router nào để tới DC01.' }],
}
