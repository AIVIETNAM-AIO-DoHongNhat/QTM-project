import { MailFigure } from '../../figures/theory'
import { DeliverMailVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const thu: TheoryTopic = {
  id: 'thu-dien-tu',
  nav: 'Thư điện tử',
  title: 'Dịch vụ thư điện tử',
  summary: 'Máy chủ thư nhận, lưu và chuyển thư giữa các hộp thư.',
  related: 'thu-mdaemon',
  problem: {
    issue: 'Các phòng cần trao đổi văn bản có lưu vết, kể cả khi người nhận không trực tuyến. Thư mục chia sẻ không thông báo cho người nhận và không lưu lịch sử trao đổi.',
    need: 'Cần một máy chủ giữ thư cho đến khi người nhận đọc và chuyển được thư tới miền khác.',
  },
  concept: (
    <>
      <p>SMTP là giao thức gửi và chuyển thư. IMAP và POP3 là hai giao thức nhận thư.</p>
      <p>Máy chủ thư lưu hộp thư (mailbox) của người dùng trong miền và chuyển thư tới máy chủ của miền khác.</p>
    </>
  ),
  stepsTitle: 'Hành trình của một bức thư',
  review: {
    question: 'Ứng dụng vẫn đọc được thư cũ trên máy chủ qua IMAP nhưng không gửi được thư mới. Nên kiểm tra dịch vụ nào?',
    answer: 'Kiểm tra cấu hình gửi thư SMTP và phản hồi từ máy chủ gửi. IMAP chỉ giúp ứng dụng truy cập hộp thư, nên kết nối IMAP thành công chưa xác nhận được bước gửi.',
  },
  steps: [
    { name: 'Gửi thư lên máy chủ', text: 'Mail client gửi thư lên máy chủ bằng SMTP.' },
    { name: 'Xét miền người nhận', text: 'Máy chủ xác định miền của người nhận.' },
    { name: 'Lưu hoặc chuyển tiếp', text: 'Nếu cùng miền, máy chủ lưu thư vào hộp thư. Nếu khác miền, máy chủ truy vấn bản ghi MX rồi chuyển thư.' },
    { name: 'Đọc thư', text: 'Người nhận đọc thư bằng IMAP hoặc POP3.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: DeliverMailVisual, caption: 'Đường đi của thư trong hai trường hợp.' },
  ],
  Figure: MailFigure,
  caption: 'Đường đi của một thư giữa hai miền khác nhau, theo thứ tự từ trên xuống.',
  table: {
    title: 'Các giao thức thư',
    head: ['Giao thức', 'Port', 'Chức năng'],
    rows: [
      ['SMTP', '25', 'Chuyển thư giữa các máy chủ'],
      ['SMTP Submission', '587', 'Ứng dụng gửi thư lên máy chủ'],
      ['IMAP', '143', 'Đọc thư trên máy chủ, nhiều thiết bị có cùng trạng thái'],
      ['POP3', '110', 'Tải thư về máy, có thể giữ bản trên máy chủ tùy cấu hình'],
    ],
  },
  duties: [
    'Không cấu hình máy chủ thành open relay, là máy chủ chuyển tiếp thư cho mọi người gửi.',
    'Tạo mailing list (nhóm thư) theo phòng để gửi một thư tới nhiều người.',
    'Sao lưu hộp thư cùng với dữ liệu nghiệp vụ.',
  ],
  takeaway: 'Gửi thư và nhận thư dùng hai nhóm giao thức khác nhau. Khi có lỗi, cần xác định thư dừng ở bước gửi, bước chuyển hay bước nhận.',
}
