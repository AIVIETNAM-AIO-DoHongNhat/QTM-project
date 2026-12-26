import { TierFigure } from '../../figures/theory'
import { TopologyVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const kienTruc: TheoryTopic = {
  id: 'kien-truc',
  nav: 'Kiến trúc hệ thống',
  title: 'Kiến trúc hệ thống mạng',
  summary: 'Kiến trúc hệ thống mạng mô tả các thành phần của mạng, cách kết nối giữa chúng và quy tắc truy cập giữa các vùng.',
  related: 'kien-truc-c02',
  problem: {
    issue: 'Một hệ thống có nhiều máy chủ, router và máy trạm. Nếu chỉ lập một sơ đồ, thông tin về cáp, địa chỉ IP và dịch vụ bị trộn lẫn, nên khó xác định sự cố nằm ở phần nào.',
    need: 'Cần tách kiến trúc thành nhiều góc nhìn, mỗi góc nhìn trả lời một nhóm câu hỏi riêng.',
  },
  concept: (
    <>
      <p>Physical topology (sơ đồ vật lý) cho biết thiết bị nào nối với thiết bị nào bằng cáp nào. Logical topology (sơ đồ logic) cho biết các subnet, địa chỉ IP và đường đi của gói tin.</p>
      <p>Mạng doanh nghiệp thường được tổ chức theo mô hình ba lớp gồm Core, Distribution và Access. Mạng nhỏ có thể gộp Core và Distribution vào cùng một thiết bị.</p>
    </>
  ),
  stepsTitle: 'Trình tự thiết kế',
  review: {
    question: 'Cần tìm cổng switch của một máy trạm và đường đi đến máy chủ. Dùng sơ đồ nào?',
    answer: 'Tra sơ đồ vật lý để tìm cổng và dây nối. Sau đó dùng sơ đồ logic để xác định mạng con, gateway và các router trên đường đi.',
  },
  steps: [
    { name: 'Xác định nhu cầu', text: 'Xác định số người dùng, dịch vụ cần có và mức nhạy cảm của dữ liệu.' },
    { name: 'Chia vùng', text: 'Chia mạng thành các vùng, mỗi vùng là một subnet.' },
    { name: 'Chọn thiết bị', text: 'Chọn router và switch để kết nối các vùng.' },
    { name: 'Bố trí dịch vụ', text: 'Bố trí dịch vụ lên máy chủ, dịch vụ quan trọng có ít nhất hai máy.' },
    { name: 'Kiểm soát truy cập', text: 'Quy định lưu lượng được phép giữa các vùng và kiểm soát bằng ACL.' },
  ],
  visuals: [
    { at: 'bang', Body: TopologyVisual, caption: 'Cùng một mạng nhỏ, vẽ theo hai cách.' },
  ],
  Figure: TierFigure,
  caption: 'Mô hình ba lớp. Lưu lượng từ máy trạm đi qua Access, Distribution rồi tới Core.',
  table: {
    title: 'So sánh sơ đồ vật lý và sơ đồ logic',
    head: ['Tiêu chí', 'Vật lý', 'Logic'],
    rows: [
      ['Nội dung', 'Thiết bị, cáp, port', 'Subnet, địa chỉ IP, route'],
      ['Dùng khi', 'Lắp đặt, kiểm tra cáp', 'Cấu hình, kiểm tra định tuyến'],
      ['Lỗi thường gặp', 'Lỏng cáp, hỏng port', 'Sai địa chỉ, thiếu route'],
    ],
  },
  duties: [
    'Lập đủ sơ đồ vật lý và sơ đồ logic, cập nhật ngay khi có thay đổi.',
    'Đặt tên thiết bị theo một quy ước thống nhất.',
    'Xác định single point of failure, là thiết bị mà khi hỏng sẽ làm dừng cả hệ thống.',
  ],
  takeaway: 'Sơ đồ vật lý cho biết thiết bị được nối ở đâu. Sơ đồ logic cho biết gói tin đi như thế nào.',
}
