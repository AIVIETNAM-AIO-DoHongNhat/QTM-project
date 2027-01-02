import { RoutingFigure } from '../../figures/theory'
import { LookupVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const dinhTuyen: TheoryTopic = {
  id: 'dinh-tuyen',
  nav: 'Định tuyến',
  title: 'Định tuyến',
  summary: 'Định tuyến (routing) là quá trình router chọn đường để chuyển gói tin từ subnet này sang subnet khác.',
  related: 'ripv2',
  problem: 'Router chỉ biết các subnet nối trực tiếp với nó. Gói tin tới subnet ở xa bị hủy nếu không có đường đi.',
  terms: [
    { term: 'Bảng định tuyến', text: 'Danh sách các mạng đích và cách đi tới từng mạng.' },
    { term: 'Static route', text: 'Người quản trị nhập, phù hợp với mạng nhỏ.' },
    { term: 'Dynamic route', text: 'Các router tự trao đổi bằng giao thức như RIPv2, OSPF.' },
    { term: 'Metric', text: 'Thước đo để chọn đường trong một giao thức, giá trị nhỏ được chọn.' },
    { term: 'Administrative Distance', text: 'Độ ưu tiên giữa các nguồn cung cấp đường đi, giá trị nhỏ được chọn.' },
  ],
  principle: {
    lead: 'Với mỗi gói tin, router tra địa chỉ đích trong bảng định tuyến.',
    steps: [
      { name: 'Tra bảng', text: 'So địa chỉ đích với từng mạng trong bảng.' },
      { name: 'Chọn dòng khớp dài nhất', text: 'Dòng khớp nhiều bit nhất được dùng (longest prefix match).' },
      { name: 'Chuyển tiếp', text: 'Gửi gói tin tới router kế tiếp (next hop).' },
      { name: 'Không có dòng khớp', text: 'Dùng default route 0.0.0.0/0, không có thì hủy.' },
    ],
  },
  more: {
    title: 'Giá trị mặc định trên router Cisco',
    head: ['Nguồn', 'Metric', 'Administrative Distance'],
    rows: [
      ['Static route', 'Không dùng', '1'],
      ['OSPF', 'Cost, tính theo băng thông', '110'],
      ['RIPv2', 'Số hop, tối đa 15', '120'],
    ],
  },
  Figure: RoutingFigure,
  figureAt: 'khai-niem',
  caption: 'Trên cùng một sơ đồ, RIP chọn đường ít hop, còn OSPF chọn đường có tổng cost nhỏ.',
  visuals: [
    { at: 'nguyen-ly', Body: LookupVisual, caption: 'Ba dòng cùng khớp với địa chỉ đích. Router chọn dòng khớp nhiều bit nhất.' },
  ],
  takeaway: 'Hai máy chỉ liên lạc được khi các router có đường đi ở cả chiều gửi và chiều trả lời.',
  review: {
    question: 'Cả 10.0.0.0/8 và 10.2.0.0/16 đều có trong bảng. Gói tin tới 10.2.3.4 đi theo dòng nào?',
    answer: 'Đi theo dòng 10.2.0.0/16, vì dòng này khớp 16 bit, nhiều hơn 8 bit của dòng kia.',
  },
}
