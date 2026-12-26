import { DnsNameFigure } from '../../figures/theory'
import { ResolveVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const dns: TheoryTopic = {
  id: 'dns',
  nav: 'DNS',
  title: 'Phân giải tên bằng DNS',
  summary: 'DNS ánh xạ tên miền sang địa chỉ IP và ngược lại.',
  related: 'zone-dns',
  problem: {
    issue: 'Máy tính liên lạc bằng địa chỉ IP, trong khi người dùng nhớ tên. Tệp hosts trên từng máy ánh xạ được tên sang địa chỉ, nhưng phải sửa thủ công trên mọi máy khi có thay đổi.',
    need: 'Cần một hệ thống tra cứu tập trung, trong đó mỗi tổ chức tự quản lý phần tên của mình.',
  },
  concept: (
    <>
      <p>DNS (Domain Name System) tổ chức tên miền theo cấp, đọc từ phải sang trái.</p>
      <p>Phần không gian tên do một máy chủ quản lý gọi là zone. Mỗi zone chứa các bản ghi (record).</p>
    </>
  ),
  stepsTitle: 'Các bước tra cứu tên miền',
  review: {
    question: 'Máy chủ vừa đổi IP nhưng một số máy vẫn nhận IP cũ. Nên kiểm tra gì?',
    answer: 'Đối chiếu bản ghi A trên máy chủ quản lý zone với kết quả ở máy trạm. Bản ghi cũ có thể còn trong bộ nhớ đệm cho đến khi TTL hết hạn.',
  },
  steps: [
    { name: 'Tìm trong máy', text: 'Máy trạm tìm trong DNS cache và tệp hosts.' },
    { name: 'Hỏi máy chủ DNS', text: 'Nếu chưa có kết quả, máy trạm gửi truy vấn tới máy chủ DNS đã cấu hình.' },
    { name: 'Lần theo từng cấp', text: 'Máy chủ có thể trả lời từ zone hoặc bộ nhớ đệm. Nếu cần, nó chuyển tiếp truy vấn hoặc lần theo các máy chủ DNS từ gốc đến máy chủ có thẩm quyền.' },
    { name: 'Lưu kết quả', text: 'Kết quả được lưu trong cache theo thời gian TTL (Time To Live).' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: ResolveVisual, caption: 'Trường hợp DNS nội bộ chưa có kết quả và tự lần theo từng cấp. Máy trạm chỉ hỏi một lần.' },
  ],
  Figure: DnsNameFigure,
  caption: 'Quá trình phân giải tên www.example.com. Ô tô màu là phần tên được xử lý ở bước đang chọn.',
  table: {
    title: 'Các loại bản ghi',
    head: ['Loại', 'Chức năng'],
    rows: [
      ['A', 'Ánh xạ tên sang địa chỉ IPv4'],
      ['CNAME', 'Khai báo alias (bí danh) cho một tên khác'],
      ['MX', 'Xác định máy chủ nhận thư của miền'],
      ['SRV', 'Xác định máy chủ cung cấp một dịch vụ'],
      ['PTR', 'Ánh xạ địa chỉ IP sang tên'],
    ],
  },
  duties: [
    'Triển khai ít nhất hai máy chủ DNS.',
    'Cấu hình máy trong miền Windows chỉ dùng máy chủ DNS nội bộ.',
    'Trỏ bản ghi MX tới tên có bản ghi A, không trỏ tới CNAME.',
  ],
  takeaway: 'Nếu truy cập được bằng IP nhưng gặp lỗi khi dùng tên, hãy so sánh kết quả phân giải tên với địa chỉ thực của máy chủ.',
}
