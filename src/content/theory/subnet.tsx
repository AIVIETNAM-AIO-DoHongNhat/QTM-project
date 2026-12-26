import { SubnetBitsFigure } from '../../figures/theory'
import { DeliveryVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const subnet: TheoryTopic = {
  id: 'subnet',
  nav: 'Subnet',
  title: 'Địa chỉ IP và subnet',
  summary: 'Subnet (mạng con) là tập hợp các địa chỉ IP có cùng Network ID. Các máy trong một subnet gửi dữ liệu trực tiếp cho nhau.',
  related: 'quy-hoach-dia-chi',
  problem: {
    issue: 'Khi mọi máy nằm trong một mạng, mỗi gói broadcast được gửi tới tất cả các máy. Switch chuyển frame theo địa chỉ MAC nên không lọc được lưu lượng giữa các phòng ban theo địa chỉ IP.',
    need: 'Mạng cần được chia thành nhiều subnet, và lưu lượng giữa các subnet phải đi qua router để kiểm soát được.',
  },
  concept: (
    <>
      <p>Địa chỉ IPv4 gồm 32 bit, viết thành bốn octet có giá trị từ 0 đến 255. Địa chỉ được chia thành Network ID (phần mạng) và Host ID (phần máy).</p>
      <p>
        Subnet mask xác định số bit đầu thuộc Network ID. Ký hiệu CIDR <code>/24</code> cho biết Network ID dài 24 bit, tương ứng subnet mask <code>255.255.255.0</code>.
      </p>
    </>
  ),
  stepsTitle: 'Gửi trực tiếp hay qua router?',
  review: {
    question: 'Máy 192.168.1.20/24 gửi tới 192.168.2.20. Máy sẽ tìm địa chỉ MAC của ai?',
    answer: 'Với /24, hai địa chỉ thuộc hai mạng 192.168.1.0 và 192.168.2.0. Nếu dùng đường mặc định, máy gửi tìm MAC của gateway bằng ARP. IP đích vẫn là 192.168.2.20.',
  },
  steps: [
    { name: 'So sánh Network ID', text: 'Máy gửi dùng subnet mask của mình để tìm phần mạng của cả IP nguồn và IP đích, rồi so sánh hai kết quả.' },
    { name: 'Trùng thì gửi trực tiếp', text: 'Nếu hai Network ID trùng nhau, máy gửi tìm địa chỉ MAC bằng ARP rồi gửi trực tiếp qua switch.' },
    { name: 'Khác thì gửi tới gateway', text: 'Nếu hai Network ID khác nhau, máy gửi chuyển gói tin tới default gateway. Đây là địa chỉ của router trong cùng subnet.' },
    { name: 'Router chuyển tiếp', text: 'Router chuyển gói tin tới subnet đích.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: DeliveryVisual, caption: 'Hai trường hợp với subnet mask /24. Phần tô màu là Network ID.' },
  ],
  Figure: SubnetBitsFigure,
  caption: 'Ô tô màu là bit của Network ID, ô trống là bit của Host ID. Network ID càng dài thì số địa chỉ dùng được càng ít.',
  table: {
    title: 'Địa chỉ private và APIPA',
    head: ['Dải địa chỉ', 'Phạm vi sử dụng'],
    rows: [
      [<code>10.0.0.0/8</code>, 'Private, 16,7 triệu địa chỉ'],
      [<code>172.16.0.0/12</code>, 'Private, 1 triệu địa chỉ'],
      [<code>192.168.0.0/16</code>, 'Private, 65 nghìn địa chỉ'],
      [<code>169.254.0.0/16</code>, 'APIPA, Windows tự gán khi không nhận được địa chỉ từ DHCP'],
    ],
  },
  duties: [
    'Tính số host của từng vùng rồi chọn subnet mask đủ dùng, có dự phòng cho mở rộng.',
    'Chia subnet theo chức năng hoặc mức nhạy cảm của dữ liệu.',
    'Lập bảng địa chỉ và kiểm tra để các subnet không trùng dải.',
  ],
  takeaway: 'Network ID quyết định gói tin được gửi trực tiếp hay phải đi qua default gateway.',
}
