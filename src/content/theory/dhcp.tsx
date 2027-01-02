import { DoraFigure } from '../../figures/theory'
import { LeaseVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const dhcp: TheoryTopic = {
  id: 'dhcp',
  nav: 'DHCP',
  title: 'Cấp phát địa chỉ bằng DHCP',
  summary: 'DHCP (Dynamic Host Configuration Protocol) là giao thức tự động cấp địa chỉ IP, subnet mask, default gateway và máy chủ DNS cho máy trạm.',
  related: 'dhcp-relay',
  problem: 'Đặt địa chỉ thủ công dễ gây trùng địa chỉ và sai thông số. Khi đổi máy chủ DNS, phải sửa lại mọi máy.',
  terms: [
    { term: 'Scope', text: 'Dải địa chỉ dùng để cấp cho một subnet.' },
    { term: 'Exclusion', text: 'Địa chỉ trong scope nhưng không được cấp.' },
    { term: 'Reservation', text: 'Địa chỉ dành riêng cho một máy, theo địa chỉ MAC.' },
    { term: 'Lease', text: 'Thời hạn máy trạm được dùng địa chỉ.' },
    { term: 'DHCP Relay', text: 'Router chuyển yêu cầu DHCP sang subnet có máy chủ.' },
    { term: 'DHCP Failover', text: 'Hai máy chủ dùng chung scope và đồng bộ địa chỉ đã cấp.' },
  ],
  principle: {
    lead: 'Máy trạm nhận địa chỉ qua bốn gói tin, viết tắt là DORA.',
    steps: [
      { name: 'Discover', text: 'Máy trạm gửi broadcast để tìm máy chủ DHCP.' },
      { name: 'Offer', text: 'Máy chủ đề nghị một địa chỉ còn trống trong scope.' },
      { name: 'Request', text: 'Máy trạm xin nhận địa chỉ được đề nghị.' },
      { name: 'Acknowledge', text: 'Máy chủ xác nhận, máy trạm dùng địa chỉ.' },
    ],
  },
  more: {
    title: 'Gia hạn lease',
    head: ['Mốc trên hình', 'Máy trạm thực hiện'],
    rows: [
      ['1. Nhận địa chỉ', 'Bắt đầu tính lease'],
      ['2. Hết 50% lease', 'Xin gia hạn với máy chủ đã cấp'],
      ['3. Hết 87,5% lease', 'Hỏi mọi máy chủ DHCP'],
      ['4. Hết lease', 'Ngừng dùng địa chỉ và bắt đầu lại từ Discover'],
    ],
  },
  Figure: DoraFigure,
  caption: 'Bốn gói tin DORA khi máy trạm và máy chủ DHCP nằm trong cùng một subnet.',
  visuals: [
    { at: 'mo-rong', Body: LeaseVisual, caption: 'Ví dụ với lease 8 ngày. Khi gia hạn thành công, lease được tính lại từ đầu.' },
  ],
  takeaway: 'Router không chuyển broadcast, nên cần DHCP Relay khi máy chủ DHCP nằm ở subnet khác.',
  review: {
    question: 'Máy trạm ở subnet khác máy chủ DHCP. Vì sao tạo đúng scope vẫn chưa đủ?',
    answer: 'Gói Discover không đi qua được router. Cần bật DHCP Relay trên interface phía máy trạm.',
  },
}
