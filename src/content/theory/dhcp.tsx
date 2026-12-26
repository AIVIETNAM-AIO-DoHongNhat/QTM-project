import { DoraFigure } from '../../figures/theory'
import { LeaseVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const dhcp: TheoryTopic = {
  id: 'dhcp',
  nav: 'DHCP',
  title: 'Cấp phát địa chỉ bằng DHCP',
  summary: 'DHCP cấp tự động địa chỉ IP và thông số mạng cho máy trạm.',
  related: 'dhcp-relay',
  problem: {
    issue: 'Đặt địa chỉ IP thủ công cho hàng chục máy trạm dễ gây trùng địa chỉ và sai thông số DNS. Khi máy chủ DNS thay đổi, người quản trị phải sửa lại từng máy.',
    need: 'Cần một dịch vụ cấp địa chỉ tập trung và thu hồi được địa chỉ không còn sử dụng.',
  },
  concept: (
    <>
      <p>DHCP (Dynamic Host Configuration Protocol) cấp địa chỉ IP kèm subnet mask, default gateway và máy chủ DNS.</p>
      <p>Máy chủ DHCP lấy địa chỉ từ một scope. Máy trạm được dùng địa chỉ trong một thời hạn gọi là lease.</p>
    </>
  ),
  stepsTitle: 'Từ nhận địa chỉ đến gia hạn',
  review: {
    question: 'Máy trạm ở mạng khác máy chủ DHCP. Vì sao cấu hình đúng dải IP vẫn chưa đủ?',
    answer: 'Gói Discover ban đầu được phát trong mạng cục bộ. Cần DHCP Relay trên đường ra của mạng đó để chuyển tiếp yêu cầu đến máy chủ DHCP.',
  },
  steps: [
    { name: 'Nhận địa chỉ', text: 'Máy trạm nhận địa chỉ qua bốn gói Discover, Offer, Request và Acknowledge, viết tắt là DORA.' },
    { name: 'Xin gia hạn', text: 'Theo mặc định, khi dùng hết 50% lease, máy trạm xin gia hạn với máy chủ đã cấp.' },
    { name: 'Hỏi mọi máy chủ', text: 'Nếu chưa được gia hạn, máy trạm gửi yêu cầu tới mọi máy chủ DHCP tại mốc mặc định 87,5% của lease.' },
    { name: 'Hết hạn', text: 'Khi lease hết hạn, máy trạm ngừng dùng địa chỉ và bắt đầu lại từ Discover.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: LeaseVisual, caption: 'Ví dụ với lease 8 ngày. Số trên thanh là số của bước bên dưới, đoạn đỏ là lúc hỏi mọi máy chủ. Khi gia hạn thành công, lease được tính lại từ đầu.' },
  ],
  Figure: DoraFigure,
  caption: 'Bốn gói DORA khi máy trạm và máy chủ DHCP nằm trong cùng một subnet.',
  table: {
    title: 'Thuật ngữ',
    head: ['Thuật ngữ', 'Nội dung'],
    rows: [
      ['Scope', 'Dải địa chỉ cấp cho một subnet'],
      ['Lease', 'Thời hạn sử dụng địa chỉ'],
      ['Exclusion', 'Địa chỉ trong scope nhưng không được cấp'],
      ['Reservation', 'Địa chỉ dành riêng cho một MAC'],
      ['Relay', 'Chức năng chuyển tiếp yêu cầu DHCP qua router'],
    ],
  },
  duties: [
    'Đặt địa chỉ tĩnh cho máy chủ và router, đồng thời loại các địa chỉ đó khỏi scope.',
    'Triển khai hai máy chủ DHCP để dịch vụ không gián đoạn khi một máy dừng.',
    'Chỉ cho phép máy chủ đã được authorize cấp phát địa chỉ.',
  ],
  takeaway: 'Máy trạm chưa có địa chỉ nên gửi Discover bằng broadcast. Router không chuyển broadcast, vì vậy cần DHCP Relay khi máy chủ nằm ở subnet khác.',
}
