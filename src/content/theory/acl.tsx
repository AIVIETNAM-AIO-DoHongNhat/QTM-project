import { AclOrderFigure } from '../../figures/theory'
import { AclPlaceVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const acl: TheoryTopic = {
  id: 'acl',
  nav: 'ACL',
  title: 'Access Control List (ACL)',
  summary: 'ACL là danh sách quy tắc permit hoặc deny mà router dùng để cho phép hoặc hủy từng gói tin.',
  related: 'acl-nv-in',
  problem: 'Sau khi định tuyến hoàn tất, mọi subnet liên lạc được với nhau. Bảng định tuyến chỉ xét địa chỉ đích nên không chặn được lưu lượng trái phép.',
  terms: [
    { term: 'Standard ACL', text: 'Chỉ xét địa chỉ nguồn, nên đặt gần đích.' },
    { term: 'Extended ACL', text: 'Xét địa chỉ nguồn, địa chỉ đích, giao thức và port, nên đặt gần nguồn.' },
    { term: 'Wildcard mask', text: <>Bit 0 phải khớp, bit 1 được bỏ qua. <code>0.0.0.255</code> ứng với một subnet <code>/24</code>.</> },
    { term: 'Inbound, outbound', text: 'Chiều gói tin đi vào hoặc đi ra interface được gắn ACL.' },
    { term: 'Implicit deny', text: 'Dòng deny mặc định ở cuối mọi ACL.' },
  ],
  principle: {
    lead: 'Router xét lần lượt từ dòng đầu và dừng ở dòng khớp đầu tiên.',
    steps: [
      { name: 'So với dòng đầu', text: 'So gói tin với điều kiện của dòng đầu tiên.' },
      { name: 'Khớp thì dừng', text: 'Cho phép hoặc hủy theo dòng đó, không xét dòng sau.' },
      { name: 'Không khớp thì xét tiếp', text: 'Chuyển sang dòng kế tiếp.' },
      { name: 'Hết dòng thì hủy', text: 'Áp dụng implicit deny.' },
    ],
  },
  Figure: AclOrderFigure,
  caption: 'Yêu cầu là chặn máy 192.168.1.5 và cho phép các máy khác. Đổi thứ tự hai dòng thì kết quả thay đổi.',
  visuals: [
    { at: 'khai-niem', Body: AclPlaceVisual, caption: 'Vị trí đặt hai loại ACL trên đường đi từ nguồn tới đích.' },
  ],
  takeaway: 'Thứ tự các dòng quyết định kết quả. Dòng cụ thể đặt trước, dòng tổng quát đặt sau.',
  review: {
    question: 'Dòng cho phép mọi nguồn đứng trước dòng chặn một máy. Máy đó có bị chặn không?',
    answer: 'Không. Gói tin đã khớp dòng cho phép nên router dừng xét. Cần đưa dòng chặn lên trước.',
  },
}
