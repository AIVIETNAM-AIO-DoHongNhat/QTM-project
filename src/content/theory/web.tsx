import { HttpFigure } from '../../figures/theory'
import { WebVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const web: TheoryTopic = {
  id: 'web',
  nav: 'Web',
  title: 'Dịch vụ web',
  summary: 'Dịch vụ web hoạt động theo mô hình client/server. Trình duyệt gửi yêu cầu, máy chủ web trả về trang qua giao thức HTTP hoặc HTTPS.',
  related: 'web-iis',
  problem: 'Nhiều người cần đọc cùng một thông tin mà không phải cài phần mềm riêng trên từng máy.',
  terms: [
    { term: 'HTTP', text: 'Giao thức truyền trang web, dùng port 80, không mã hóa.' },
    { term: 'HTTPS', text: 'HTTP truyền trong kênh mã hóa TLS, dùng port 443.' },
    { term: 'Chứng chỉ số', text: 'Xác nhận danh tính máy chủ, do tổ chức cấp chứng chỉ (CA) ký.' },
    { term: 'Binding', text: 'Giao thức, địa chỉ IP, port và host name mà một website nhận yêu cầu.' },
  ],
  principle: {
    lead: 'Trình duyệt phải biết địa chỉ của máy chủ trước khi gửi yêu cầu.',
    steps: [
      { name: 'Hỏi DNS', text: 'Lấy địa chỉ IP của máy chủ web.' },
      { name: 'Mở kết nối', text: 'Kết nối tới port 80 hoặc port 443.' },
      { name: 'Gửi request', text: 'Trường Host ghi tên trang cần mở.' },
      { name: 'Nhận response', text: 'Máy chủ chọn website, kiểm tra quyền rồi trả về trang.' },
    ],
  },
  more: {
    title: 'Mã trạng thái HTTP thường gặp',
    head: ['Mã', 'Ý nghĩa'],
    rows: [
      ['200 OK', 'Yêu cầu thành công'],
      ['401 Unauthorized', 'Chưa xác thực'],
      ['403 Forbidden', 'Không đủ quyền'],
      ['404 Not Found', 'Không tìm thấy tài nguyên'],
      ['500 Internal Server Error', 'Lỗi xử lý phía máy chủ'],
    ],
  },
  Figure: HttpFigure,
  figureAt: 'khai-niem',
  caption: 'Dữ liệu mà người bắt gói tin thu được khi trang dùng HTTP và HTTPS.',
  visuals: [
    { at: 'nguyen-ly', Body: WebVisual, caption: 'Số trên mũi tên là số của bước bên dưới.' },
  ],
  takeaway: 'Trang mở được khi DNS trả đúng địa chỉ, máy chủ chọn đúng website và người truy cập có quyền.',
  review: {
    question: 'Trang chủ mở được nhưng một tài liệu trả về 404. Kiểm tra gì trước?',
    answer: 'Kiểm tra đường dẫn và tên tệp trên máy chủ. Trang chủ mở được chứng tỏ mạng và DNS đã hoạt động.',
  },
}
