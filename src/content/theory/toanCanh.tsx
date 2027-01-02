import { TcpIpFigure } from '../../figures/theory'
import type { TheoryTopic } from '../types'

export const toanCanh: TheoryTopic = {
  id: 'tong-quan',
  nav: 'Tổng quan',
  title: 'Tổng quan quản trị mạng',
  summary: 'Quản trị mạng là công việc cấu hình, giám sát và bảo vệ thiết bị mạng, máy chủ và dịch vụ, để hệ thống hoạt động ổn định và an toàn.',
  related: 'hanh-trinh',
  problem: 'Khi mỗi máy được cấu hình riêng, thông số dễ sai lệch, sự cố khó tìm nguyên nhân và không kiểm soát được ai truy cập dữ liệu nào.',
  terms: [
    { term: 'Máy chủ, máy trạm', text: 'Máy trạm gửi yêu cầu. Máy chủ cung cấp dịch vụ và trả kết quả.' },
    { term: 'Workgroup', text: 'Mỗi máy tự lưu tài khoản và dữ liệu, phù hợp với mạng vài máy.' },
    { term: 'Miền (domain)', text: 'Tài khoản và chính sách được lưu tập trung trên máy chủ.' },
    { term: 'TCP/IP', text: 'Bộ giao thức gồm bốn tầng, quy định cách hai máy trao đổi dữ liệu.' },
  ],
  principle: {
    lead: 'Máy gửi đóng gói dữ liệu từ tầng trên xuống tầng dưới. Máy nhận xử lý ngược lại.',
    steps: [
      { name: 'Application', text: 'Tạo dữ liệu theo giao thức của dịch vụ, ví dụ HTTP.' },
      { name: 'Transport', text: 'Chia thành segment, ghi port nguồn và port đích.' },
      { name: 'Internet', text: 'Đóng thành packet, ghi IP nguồn và IP đích.' },
      { name: 'Network Access', text: 'Đóng thành frame, truyền qua cáp hoặc sóng.' },
    ],
  },
  more: {
    title: 'Năm chức năng quản trị mạng (FCAPS)',
    head: ['Chức năng', 'Nội dung'],
    rows: [
      ['Fault', 'Phát hiện và khắc phục lỗi'],
      ['Configuration', 'Thiết lập và ghi lại cấu hình'],
      ['Accounting', 'Theo dõi việc sử dụng tài nguyên'],
      ['Performance', 'Giám sát tải và tốc độ'],
      ['Security', 'Phân quyền, ngăn truy cập trái phép'],
    ],
  },
  Figure: TcpIpFigure,
  caption: 'Mô hình TCP/IP gồm bốn tầng. Mỗi tầng thêm phần đầu của mình vào khối dữ liệu.',
  takeaway: 'Lỗi ở tầng dưới làm tầng trên lỗi theo, nên kiểm tra sự cố từ tầng thấp nhất.',
  review: {
    question: 'Máy trạm báo mất kết nối cáp và không mở được web. Nên bắt đầu từ đâu?',
    answer: 'Từ tầng Network Access, gồm cáp, cổng switch và card mạng. Sau đó mới kiểm tra địa chỉ IP và DNS.',
  },
}
