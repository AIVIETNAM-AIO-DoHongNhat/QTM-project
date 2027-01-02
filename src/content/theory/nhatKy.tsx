import { CollectFigure } from '../../figures/theory'
import { LogPathVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const nhatKy: TheoryTopic = {
  id: 'nhat-ky',
  nav: 'Nhật ký tập trung',
  title: 'Kiểm toán và nhật ký tập trung',
  summary: 'Kiểm toán (audit) là ghi lại sự kiện bảo mật trên từng máy. Nhật ký tập trung chuyển các sự kiện đó về một máy để tra cứu và cảnh báo.',
  related: 'nhat-ky-adm01',
  problem: 'Nhật ký nằm trên từng máy chủ. Khi có sự cố phải mở từng máy để tìm, và người chiếm được máy có thể xóa nhật ký.',
  terms: [
    { term: 'Audit policy', text: 'Chọn loại sự kiện được ghi vào nhật ký Security.' },
    { term: 'Event ID', text: 'Mã của loại sự kiện.' },
    { term: 'SACL', text: 'Chọn thao tác trên tệp, thư mục được ghi lại.' },
    { term: 'WEF', text: 'Windows Event Forwarding, chuyển sự kiện về máy thu thập.' },
    { term: 'Subscription', text: 'Danh sách máy nguồn và sự kiện cần lấy, khai báo trên máy thu thập.' },
  ],
  principle: {
    lead: 'Máy nguồn ghi sự kiện, máy thu thập gom về một nơi rồi cảnh báo.',
    steps: [
      { name: 'Bật kiểm toán', text: 'GPO chọn loại sự kiện cần ghi.' },
      { name: 'Ghi sự kiện', text: 'Máy nguồn ghi sự kiện vào nhật ký Security.' },
      { name: 'Thu thập', text: 'Sự kiện được chuyển về nhật ký Forwarded Events.' },
      { name: 'Cảnh báo', text: 'Lọc sự kiện cần chú ý và báo cho quản trị viên.' },
    ],
  },
  more: {
    title: 'Một số Event ID thường dùng',
    head: ['Event ID', 'Ý nghĩa'],
    rows: [
      ['4625', 'Đăng nhập thất bại'],
      ['4740', 'Tài khoản bị khóa'],
      ['4771', 'Xác thực Kerberos thất bại, thường do sai mật khẩu'],
      ['4663', 'Có thao tác trên tệp hoặc thư mục đang được theo dõi'],
      ['4728, 4732', 'Thêm thành viên vào nhóm Global, nhóm cục bộ'],
      ['1102', 'Nhật ký Security bị xóa'],
    ],
  },
  Figure: CollectFigure,
  figureAt: 'khai-niem',
  caption: 'Hai kiểu thu thập của WEF khác nhau ở máy mở kết nối.',
  visuals: [
    { at: 'nguyen-ly', Body: LogPathVisual, caption: 'Đường đi của một sự kiện từ máy nguồn tới cảnh báo.' },
  ],
  takeaway: 'Nhật ký chỉ có ích khi ghi đúng loại sự kiện, được chuyển sang máy khác và có người xem.',
  review: {
    question: 'Tường lửa chặn mọi kết nối mở vào máy thu thập. Nên dùng kiểu thu thập nào?',
    answer: 'Dùng collector initiated. Máy thu thập tự mở kết nối tới máy nguồn, nên tường lửa không cần mở chiều vào.',
  },
}
