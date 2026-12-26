import { KerberosFigure } from '../../figures/theory'
import { TicketVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const kerberos: TheoryTopic = {
  id: 'kerberos',
  nav: 'Kerberos',
  title: 'Xác thực bằng Kerberos',
  summary: 'Kerberos xác thực người dùng bằng ticket (vé) có thời hạn, thay cho việc gửi mật khẩu tới từng dịch vụ.',
  related: 'dong-bo-gio',
  problem: {
    issue: 'Một người dùng truy cập nhiều dịch vụ trong ngày. Nếu mỗi dịch vụ đều yêu cầu mật khẩu, mật khẩu được truyền nhiều lần trên mạng và mỗi máy chủ phải tự kiểm tra.',
    need: 'Người dùng cần xác thực một lần với một bên tin cậy, sau đó truy cập các dịch vụ mà không gửi lại mật khẩu.',
  },
  concept: (
    <>
      <p>Kerberos là giao thức xác thực mặc định của miền Active Directory. Thành phần cấp ticket là KDC (Key Distribution Center), chạy trên mọi DC.</p>
      <p>Kerberos thực hiện xác thực để xác định danh tính người dùng. Việc cho phép đọc hoặc sửa dữ liệu thuộc về phân quyền.</p>
    </>
  ),
  stepsTitle: 'Hai loại vé trong một lần truy cập',
  review: {
    question: 'Đã có TGT, máy trạm có thể trình vé đó trực tiếp cho máy chủ tệp không?',
    answer: 'TGT dùng để yêu cầu KDC cấp vé dịch vụ. Máy trạm trình vé dịch vụ cho máy chủ tệp. Máy chủ còn kiểm tra quyền trên tài nguyên.',
  },
  steps: [
    { name: 'Nhận TGT', text: 'Khi đăng nhập, máy trạm xác thực với KDC và nhận TGT (Ticket Granting Ticket).' },
    { name: 'Xin service ticket', text: 'Khi cần một dịch vụ, máy trạm gửi TGT tới KDC để nhận service ticket.' },
    { name: 'Truy cập dịch vụ', text: 'Máy trạm gửi service ticket tới máy chủ. Máy chủ kiểm tra ticket mà không cần mật khẩu của người dùng.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: TicketVisual, caption: 'Hai loại vé khác nhau ở nơi trình vé.' },
  ],
  Figure: KerberosFigure,
  caption: 'Các lượt trao đổi từ lúc đăng nhập đến lúc truy cập dịch vụ.',
  table: {
    title: 'So sánh Kerberos và NTLM',
    head: ['Tiêu chí', 'Kerberos', 'NTLM'],
    rows: [
      ['Căn cứ xác thực', 'Ticket có thời hạn', 'Challenge/response'],
      ['Mutual authentication (xác thực hai chiều)', 'Có', 'Không'],
      ['Lệch giờ tối đa mặc định', '5 phút', 'Không kiểm tra ở mức này'],
      ['Truy cập bằng địa chỉ IP', 'Mặc định không hỗ trợ', 'Có'],
    ],
  },
  duties: [
    'Đồng bộ thời gian của mọi máy theo một nguồn.',
    'Bảo đảm DNS phân giải đúng, vì service ticket được cấp theo tên máy.',
    'Đặt Account Lockout Policy để hạn chế dò mật khẩu (brute force).',
  ],
  takeaway: 'Kerberos kiểm tra dấu thời gian khi xác thực. Trong miền Windows, ngưỡng lệch đồng hồ mặc định là 5 phút và có thể điều chỉnh bằng chính sách.',
}
