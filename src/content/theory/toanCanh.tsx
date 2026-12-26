import { TcpIpFigure } from '../../figures/theory'
import { TroubleshootVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const toanCanh: TheoryTopic = {
  id: 'tong-quan',
  nav: 'Tổng quan',
  title: 'Tổng quan quản trị mạng',
  summary: 'Quản trị mạng gồm cấu hình, giám sát và bảo vệ thiết bị mạng, máy chủ và dịch vụ của một tổ chức.',
  related: 'hanh-trinh',
  problem: {
    issue: 'Một cơ quan có nhiều máy tính cần dùng chung dữ liệu, máy in và ứng dụng. Khi mỗi máy được cấu hình riêng, thông số giữa các máy sai lệch, sự cố khó xác định nguyên nhân và không kiểm soát được ai truy cập dữ liệu nào.',
    need: 'Hệ thống cần được cấu hình thống nhất, giám sát liên tục và phân quyền theo vai trò.',
  },
  concept: (
    <>
      <p>Mạng Windows được tổ chức theo hai mô hình là workgroup và miền (domain). Trong workgroup, mỗi máy tự lưu tài khoản và dữ liệu. Trong miền, máy chủ lưu tập trung tài khoản và chính sách, nên phù hợp với cơ quan có nhiều máy.</p>
      <p>Để hiểu cách hai máy trao đổi dữ liệu, ta dùng mô hình TCP/IP. Bốn tầng giao thức dưới đây khác với bốn nhóm chủ đề trong lộ trình học.</p>
    </>
  ),
  stepsTitle: 'Một yêu cầu web đi qua TCP/IP như thế nào?',
  review: {
    question: 'Máy trạm báo mất kết nối cáp và không mở được web. Nên bắt đầu từ đâu?',
    answer: 'Kiểm tra cáp, cổng switch và trạng thái card mạng ở tầng truy cập mạng. Khi liên kết đã hoạt động, kiểm tra địa chỉ IP rồi mới thử phân giải tên và mở web.',
  },
  steps: [
    { name: 'Tạo dữ liệu', text: 'Tầng Application (ứng dụng) tạo dữ liệu theo giao thức của dịch vụ, ví dụ HTTP.' },
    { name: 'Chia segment, ghi port', text: 'Ở tầng Transport (giao vận), TCP chia dữ liệu thành các đoạn (segment) và ghi port nguồn, port đích.' },
    { name: 'Ghi địa chỉ IP', text: 'Tầng Internet đóng segment thành packet (gói tin), ghi địa chỉ IP nguồn và IP đích.' },
    { name: 'Truyền frame', text: 'Tầng Network Access (truy cập mạng) đóng packet thành frame và truyền qua cáp hoặc sóng. Máy nhận xử lý theo thứ tự ngược lại.' },
  ],
  visuals: [
    { at: 'nhiem-vu', Body: TroubleshootVisual, caption: 'Khi có sự cố, kiểm tra theo số thứ tự, từ tầng thấp nhất lên.' },
  ],
  Figure: TcpIpFigure,
  caption: 'Mô hình TCP/IP gồm bốn tầng. Mỗi tầng chỉ sử dụng dịch vụ của tầng ngay dưới nó và thêm phần đầu của mình vào khối dữ liệu.',
  table: {
    title: 'Năm chức năng quản trị theo mô hình FCAPS',
    head: ['Chức năng', 'Nội dung', 'Ví dụ'],
    rows: [
      ['Fault (lỗi)', 'Phát hiện và khắc phục sự cố', 'Máy chủ dừng, đứt cáp'],
      ['Configuration (cấu hình)', 'Thiết lập và ghi lại thay đổi', 'Lưu cấu hình router'],
      ['Accounting (ghi nhận sử dụng)', 'Theo dõi việc dùng tài nguyên', 'Log đăng nhập'],
      ['Performance (hiệu năng)', 'Giám sát tải và tốc độ', 'Dung lượng ổ đĩa'],
      ['Security (bảo mật)', 'Phân quyền, ngăn truy cập trái phép', 'ACL, chính sách mật khẩu'],
    ],
  },
  duties: [
    'Khi có sự cố, kiểm tra từ tầng dưới lên tầng trên, bắt đầu từ cáp và địa chỉ IP.',
    'Thay đổi từng thông số, ghi lại và kiểm thử trước khi thay đổi tiếp.',
    'Bố trí máy dự phòng và bản sao lưu cho dịch vụ quan trọng.',
  ],
  takeaway: 'Lỗi ở tầng dưới kéo theo lỗi ở các tầng trên. Vì vậy, tầng thấp nhất bị lỗi cần được xử lý trước.',
}
