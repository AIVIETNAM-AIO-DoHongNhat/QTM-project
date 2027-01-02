import { MailFigure } from '../../figures/theory'
import { DeliverMailVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const thu: TheoryTopic = {
  id: 'thu-dien-tu',
  nav: 'Thư điện tử',
  title: 'Dịch vụ thư điện tử',
  summary: 'Thư điện tử là dịch vụ gửi, chuyển và lưu thư giữa các hộp thư, kể cả khi người nhận không trực tuyến.',
  related: 'thu-mdaemon',
  problem: 'Các phòng cần trao đổi văn bản có lưu lịch sử. Thư mục chia sẻ không báo cho người nhận và không lưu lịch sử trao đổi.',
  terms: [
    { term: 'MUA (Mail User Agent)', text: 'Chương trình soạn và đọc thư, ví dụ Webmail, Outlook.' },
    { term: 'MTA (Mail Transfer Agent)', text: 'Thành phần chuyển thư giữa các máy chủ.' },
    { term: 'MDA (Mail Delivery Agent)', text: 'Thành phần đặt thư vào đúng hộp thư.' },
    { term: 'Hộp thư (mailbox)', text: 'Nơi máy chủ lưu thư của một người dùng.' },
    { term: 'Bản ghi MX', text: 'Cho biết máy chủ nhận thư của một miền.' },
  ],
  principle: {
    lead: 'Thư đi qua máy chủ của người gửi rồi tới máy chủ của người nhận.',
    steps: [
      { name: 'Gửi lên máy chủ', text: 'MUA gửi thư bằng SMTP.' },
      { name: 'Xét miền người nhận', text: 'Cùng miền thì lưu vào hộp thư, khác miền thì tra bản ghi MX.' },
      { name: 'Chuyển thư', text: 'Chuyển tới máy chủ của miền nhận bằng SMTP.' },
      { name: 'Nhận thư', text: 'Đọc thư bằng IMAP, POP3 hoặc Webmail.' },
    ],
  },
  more: {
    title: 'Các giao thức thư',
    head: ['Giao thức', 'Port', 'Chức năng'],
    rows: [
      ['SMTP', '25', 'Chuyển thư giữa các máy chủ'],
      ['SMTP Submission', '587', 'Gửi thư từ MUA lên máy chủ'],
      ['IMAP', '143', 'Đọc thư ngay trên máy chủ'],
      ['POP3', '110', 'Tải thư về máy, thường xóa bản trên máy chủ'],
    ],
  },
  Figure: MailFigure,
  caption: 'Đường đi của một thư giữa hai miền khác nhau, theo thứ tự từ trên xuống.',
  visuals: [
    { at: 'mo-rong', Body: DeliverMailVisual, caption: 'Giao thức và port dùng trên từng chặng, trong hai trường hợp.' },
  ],
  takeaway: 'Gửi và chuyển thư dùng SMTP, đọc thư dùng IMAP hoặc POP3.',
  review: {
    question: 'Vẫn đọc được thư cũ qua IMAP nhưng không gửi được thư mới. Nên kiểm tra dịch vụ nào?',
    answer: 'Kiểm tra SMTP, vì gửi thư dùng SMTP. IMAP chỉ dùng để đọc thư trên máy chủ.',
  },
}
