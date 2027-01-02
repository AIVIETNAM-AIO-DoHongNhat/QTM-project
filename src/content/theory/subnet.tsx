import { SubnetBitsFigure } from '../../figures/theory'
import { DeliveryVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const subnet: TheoryTopic = {
  id: 'subnet',
  nav: 'Subnet',
  title: 'Địa chỉ IP và subnet',
  summary: 'Subnet (mạng con) là tập hợp các địa chỉ IP có cùng Network ID. Các máy cùng subnet gửi dữ liệu trực tiếp cho nhau.',
  related: 'quy-hoach-dia-chi',
  problem: 'Khi mọi máy nằm trong một mạng, gói broadcast tới tất cả các máy và không kiểm soát được lưu lượng giữa các phòng ban.',
  terms: [
    { term: 'Địa chỉ IPv4', text: 'Dãy 32 bit, viết thành bốn số từ 0 đến 255.' },
    { term: 'Network ID', text: 'Phần đầu của địa chỉ, giống nhau ở mọi máy trong subnet.' },
    { term: 'Host ID', text: 'Phần còn lại của địa chỉ, khác nhau ở từng máy.' },
    { term: 'Subnet mask', text: <>Cho biết số bit thuộc Network ID. Ký hiệu <code>/24</code> ứng với <code>255.255.255.0</code>.</> },
    { term: 'Default gateway', text: 'Địa chỉ của router trong subnet, nhận gói tin gửi ra ngoài.' },
  ],
  principle: {
    lead: 'Máy gửi so sánh Network ID của mình với Network ID của máy nhận.',
    steps: [
      { name: 'So sánh', text: 'Dùng subnet mask để tách Network ID của hai địa chỉ.' },
      { name: 'Trùng nhau', text: 'Tìm MAC của máy nhận bằng ARP rồi gửi trực tiếp.' },
      { name: 'Khác nhau', text: 'Gửi tới default gateway để router chuyển tiếp.' },
    ],
  },
  more: {
    title: 'Dải địa chỉ dùng trong mạng nội bộ',
    head: ['Dải địa chỉ', 'Loại'],
    rows: [
      [<code>10.0.0.0/8</code>, 'Private'],
      [<code>172.16.0.0/12</code>, 'Private'],
      [<code>192.168.0.0/16</code>, 'Private'],
      [<code>169.254.0.0/16</code>, 'APIPA, Windows tự gán khi không có DHCP'],
    ],
  },
  Figure: SubnetBitsFigure,
  figureAt: 'khai-niem',
  caption: 'Ô tô màu là bit của Network ID, ô trống là bit của Host ID.',
  visuals: [
    { at: 'nguyen-ly', Body: DeliveryVisual, caption: 'Hai trường hợp với subnet mask /24. Phần tô màu là Network ID.' },
  ],
  takeaway: 'Network ID quyết định gói tin được gửi trực tiếp hay phải đi qua default gateway.',
  review: {
    question: 'Máy 192.168.1.20/24 gửi tới 192.168.2.20. Máy sẽ tìm địa chỉ MAC của ai?',
    answer: 'Hai địa chỉ khác Network ID nên máy tìm MAC của default gateway. IP đích trong gói tin vẫn là 192.168.2.20.',
  },
}
