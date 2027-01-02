import { KerberosFigure } from '../../figures/theory'
import { TicketVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const kerberos: TheoryTopic = {
  id: 'kerberos',
  nav: 'Kerberos',
  title: 'Xác thực bằng Kerberos',
  summary: 'Kerberos là giao thức xác thực mặc định của miền Active Directory, dùng vé (ticket) có thời hạn thay cho mật khẩu.',
  related: 'dong-bo-gio',
  problem: 'Nếu dịch vụ nào cũng hỏi mật khẩu, mật khẩu được gửi nhiều lần trên mạng và mỗi máy chủ phải tự kiểm tra.',
  terms: [
    { term: 'KDC', text: 'Key Distribution Center, dịch vụ cấp vé, chạy trên mọi DC.' },
    { term: 'TGT', text: 'Ticket Granting Ticket, vé nhận khi đăng nhập.' },
    { term: 'Service ticket', text: 'Vé chỉ dùng được với một dịch vụ.' },
    { term: 'Xác thực', text: 'Xác định người dùng là ai, do Kerberos thực hiện.' },
    { term: 'Phân quyền', text: 'Xác định người dùng được làm gì, do máy chủ kiểm tra.' },
  ],
  principle: {
    lead: 'Người dùng nhập mật khẩu một lần, sau đó máy trạm dùng vé để truy cập các dịch vụ.',
    steps: [
      { name: 'Nhận TGT', text: 'Máy trạm xác thực với KDC khi đăng nhập.' },
      { name: 'Xin service ticket', text: 'Máy trạm gửi TGT tới KDC khi cần một dịch vụ.' },
      { name: 'Truy cập', text: 'Máy trạm trình service ticket cho máy chủ.' },
    ],
  },
  more: {
    title: 'So sánh Kerberos và NTLM',
    head: ['Tiêu chí', 'Kerberos', 'NTLM'],
    rows: [
      ['Căn cứ xác thực', 'Vé có thời hạn', 'Hỏi và đáp (challenge/response)'],
      ['Xác thực hai chiều', 'Có', 'Không'],
      ['Truy cập bằng địa chỉ IP', 'Mặc định không hỗ trợ', 'Có'],
    ],
  },
  Figure: KerberosFigure,
  caption: 'Các lượt trao đổi từ lúc đăng nhập tới lúc truy cập dịch vụ.',
  visuals: [
    { at: 'khai-niem', Body: TicketVisual, caption: 'Hai loại vé khác nhau ở nơi trình vé.' },
  ],
  takeaway: 'Kerberos kiểm tra thời điểm, nên đồng hồ máy trạm và DC không được lệch quá 5 phút theo mặc định.',
  review: {
    question: 'Đã có TGT, máy trạm có trình trực tiếp vé đó cho máy chủ tệp được không?',
    answer: 'Không. TGT chỉ dùng để xin service ticket từ KDC. Máy trạm phải trình service ticket cho máy chủ tệp.',
  },
}
