import { HttpFigure } from '../../figures/theory'
import { WebVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const web: TheoryTopic = {
  id: 'web',
  nav: 'Web',
  title: 'Dịch vụ web',
  summary: 'Máy chủ web nhận yêu cầu của trình duyệt và trả về trang qua giao thức HTTP hoặc HTTPS.',
  related: 'web-iis',
  problem: {
    issue: 'Thông tin chung cần được nhiều người đọc mà không phải cài phần mềm riêng trên từng máy. HTTP đáp ứng yêu cầu này nhưng truyền dữ liệu ở dạng plaintext, nên người bắt gói tin đọc được nội dung và thông tin đăng nhập.',
    need: 'Trang chứa dữ liệu riêng cần thêm mã hóa và xác thực.',
  },
  concept: (
    <>
      <p>HTTP hoạt động theo cặp request và response. Phản hồi (response) có mã trạng thái, các trường tiêu đề và có thể kèm nội dung.</p>
      <p>HTTPS truyền HTTP trong kênh mã hóa TLS. Chứng chỉ số (certificate) cho phép trình duyệt xác minh danh tính máy chủ.</p>
    </>
  ),
  stepsTitle: 'Từ địa chỉ web đến phản hồi',
  review: {
    question: 'Trang chủ mở được nhưng đường dẫn tới một tài liệu trả về 404. Kiểm tra gì trước?',
    answer: 'Máy chủ đã trả lời HTTP. Hãy kiểm tra đường dẫn, tên tệp và vị trí tài nguyên trên đúng website trước khi thay đổi cấu hình mạng.',
  },
  steps: [
    { name: 'Hỏi DNS', text: 'Trình duyệt truy vấn DNS để lấy địa chỉ của máy chủ web.' },
    { name: 'Mở kết nối', text: 'Trình duyệt mở kết nối tới port 80 (HTTP) hoặc port 443 (HTTPS).' },
    { name: 'Gửi request', text: 'Trình duyệt gửi request, trong đó trường Host ghi tên trang.' },
    { name: 'Nhận response', text: 'Máy chủ kiểm tra quyền rồi trả về response.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: WebVisual, caption: 'Các lượt trao đổi khi mở một trang. Số trên mũi tên là số của bước bên dưới.' },
  ],
  Figure: HttpFigure,
  caption: 'Dữ liệu mà người bắt gói tin trên đường truyền thu được khi dùng HTTP và HTTPS.',
  table: {
    title: 'Mã trạng thái HTTP thường gặp',
    head: ['Status code', 'Ý nghĩa'],
    rows: [
      ['200 OK', 'Request thành công'],
      ['401 Unauthorized', 'Chưa xác thực'],
      ['403 Forbidden', 'Máy chủ từ chối yêu cầu'],
      ['404 Not Found', 'Không tìm thấy trang'],
      ['500 Internal Server Error', 'Lỗi xử lý phía máy chủ'],
    ],
  },
  duties: [
    'Tắt Anonymous Authentication trên trang chứa dữ liệu riêng.',
    'Dùng HTTPS cho mọi trang yêu cầu đăng nhập.',
    'Theo dõi thời hạn của chứng chỉ.',
  ],
  takeaway: 'Trang web hoạt động đúng khi DNS trả đúng địa chỉ, máy chủ chọn đúng site và người truy cập có quyền.',
}
