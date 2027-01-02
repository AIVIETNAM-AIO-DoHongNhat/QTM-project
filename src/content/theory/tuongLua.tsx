import { StatefulFigure } from '../../figures/theory'
import { FirewallPlaceVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const tuongLua: TheoryTopic = {
  id: 'tuong-lua',
  nav: 'Tường lửa',
  title: 'Tường lửa stateful',
  summary: 'Tường lửa stateful là thiết bị lọc lưu lượng theo kết nối, dựa trên quy tắc và trạng thái của từng kết nối.',
  related: 'tuong-lua-fw01',
  problem: 'ACL trên router xét từng gói tin riêng lẻ, nên không phân biệt được gói trả lời với gói mở kết nối mới từ bên ngoài.',
  terms: [
    { term: 'Kết nối', text: 'Xác định bằng giao thức, địa chỉ và port của hai đầu.' },
    { term: 'Bảng trạng thái (state table)', text: 'Nơi ghi các kết nối đang mở.' },
    { term: 'Quy tắc (rule)', text: 'Điều kiện cho phép hoặc chặn gói tin mở kết nối mới.' },
    { term: 'Chặn mặc định (default deny)', text: 'Không khớp quy tắc cho phép nào thì bị chặn.' },
  ],
  principle: {
    lead: 'Tường lửa xét bảng trạng thái trước, sau đó mới xét quy tắc.',
    steps: [
      { name: 'So với bảng trạng thái', text: 'Gói tin thuộc kết nối đã ghi được đi tiếp ngay.' },
      { name: 'Xét quy tắc', text: 'Gói tin mở kết nối mới được so với quy tắc.' },
      { name: 'Ghi trạng thái', text: 'Kết nối được phép được thêm vào bảng trạng thái.' },
      { name: 'Chặn', text: 'Gói tin còn lại bị chặn.' },
    ],
  },
  more: {
    title: 'So sánh với ACL trên router',
    head: ['Tiêu chí', 'ACL', 'Tường lửa stateful'],
    rows: [
      ['Đơn vị xét', 'Từng gói tin', 'Kết nối'],
      ['Gói trả lời', 'Cần dòng cho phép riêng', 'Được phép theo bảng trạng thái'],
      ['Vị trí phù hợp', 'Giữa các vùng có quy tắc đơn giản', 'Trước vùng cần bảo vệ chặt'],
    ],
  },
  Figure: StatefulFigure,
  caption: 'Ba gói tin lần lượt tới tường lửa. Bảng trạng thái quyết định gói trả lời được đi vào hay không.',
  visuals: [
    { at: 'khai-niem', Body: FirewallPlaceVisual, caption: 'Kết nối do vùng được bảo vệ mở thì đi qua, kết nối mở từ ngoài vào thì bị chặn.' },
  ],
  takeaway: 'Tường lửa stateful cho gói trả lời đi vào nhưng vẫn chặn kết nối mới mở từ bên ngoài.',
  review: {
    question: 'Máy trong vùng bảo vệ mở trang web ở ngoài. Vì sao không cần quy tắc cho gói trả lời đi vào?',
    answer: 'Gói trả lời khớp với kết nối đã ghi trong bảng trạng thái nên được chuyển tiếp ngay.',
  },
}
