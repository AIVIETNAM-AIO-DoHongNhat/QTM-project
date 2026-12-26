import { RoutingFigure } from '../../figures/theory'
import { LookupVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const dinhTuyen: TheoryTopic = {
  id: 'dinh-tuyen',
  nav: 'Định tuyến',
  title: 'Định tuyến',
  summary: 'Định tuyến (routing) là quá trình router chọn đường để chuyển gói tin giữa các subnet.',
  related: 'ripv2',
  problem: {
    issue: 'Khi chưa cấu hình thêm đường đi, router chỉ biết các subnet nối trực tiếp với nó. Gói tin gửi tới subnet ở xa bị hủy vì không có route (đường đi).',
    need: 'Nhập thủ công từng route trên từng router dễ sai, và phải sửa lại khi sơ đồ mạng thay đổi. Mạng có nhiều router cần một cơ chế tự trao đổi và cập nhật route.',
  },
  concept: (
    <>
      <p>Router lưu các route trong bảng định tuyến (routing table). Mỗi dòng cho biết mạng đích và cách chuyển tiếp, chẳng hạn qua cổng nào hoặc đến router kế tiếp (next hop).</p>
      <p>Static route do người quản trị nhập. Dynamic route do các router trao đổi với nhau bằng giao thức định tuyến như RIPv2 hoặc OSPF.</p>
    </>
  ),
  stepsTitle: 'Từ bảng định tuyến đến đường đi',
  review: {
    question: 'Cả 10.0.0.0/8 và 10.2.0.0/16 đều có trong bảng. Gói tới 10.2.3.4 đi theo dòng nào?',
    answer: 'Dòng 10.2.0.0/16 có 16 bit đầu khớp với đích, dài hơn 8 bit của dòng kia. Router chọn /16.',
  },
  steps: [
    { name: 'Lập bảng', text: 'Khi lập bảng, router Cisco ưu tiên nguồn có Administrative Distance nhỏ hơn nếu nhiều nguồn cùng đề xuất một tiền tố mạng.' },
    { name: 'Tra địa chỉ đích', text: 'Khi nhận gói, router tra địa chỉ IP đích trong bảng đã lập.' },
    { name: 'Chọn prefix dài nhất', text: 'Router chọn dòng có prefix khớp dài nhất (longest prefix match).' },
    { name: 'Dùng đường mặc định', text: 'Nếu không có mạng cụ thể nào khớp, đường mặc định 0.0.0.0/0 được chọn. Khi không có default route, router hủy gói tin.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: LookupVisual, caption: 'Ba dòng cùng khớp với địa chỉ đích. Router chọn dòng khớp nhiều bit nhất.' },
  ],
  Figure: RoutingFigure,
  caption: 'Trên cùng một sơ đồ, RIP chọn đường có ít hop, còn OSPF chọn đường có tổng cost nhỏ hơn.',
  table: {
    title: 'Thông số định tuyến mặc định trên router Cisco',
    head: ['Phương thức', 'Metric', 'Administrative Distance'],
    rows: [
      ['Static route', 'Không dùng metric', '1'],
      ['OSPF', 'Cost, tính theo băng thông', '110'],
      ['RIPv2', 'Hop count, tối đa 15', '120'],
    ],
  },
  duties: [
    'Chọn phương thức theo số lượng router và mức độ thay đổi của sơ đồ.',
    'Kiểm tra bảng định tuyến ở cả hai chiều, vì gói tin trả lời cũng cần route về.',
    'Bố trí route dự phòng cho kết nối quan trọng.',
  ],
  takeaway: 'Hai máy chỉ liên lạc được khi các router có route ở cả chiều gửi và chiều trả lời.',
}
