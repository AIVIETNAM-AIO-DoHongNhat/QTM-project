import { LsdouFigure } from '../../figures/theory'
import type { TheoryTopic } from '../types'

export const gpo: TheoryTopic = {
  id: 'gpo',
  nav: 'GPO',
  title: 'Group Policy Object (GPO)',
  summary: 'GPO là tập thiết lập Group Policy (chính sách nhóm) được định nghĩa trên Domain Controller và tự động áp cho máy tính, người dùng trong phạm vi liên kết.',
  related: 'gpo-c02',
  problem: (
    <>
      <p>Cấu hình thủ công từng máy tốn thời gian tỉ lệ với số máy và khó giữ đồng nhất. Thiết lập trên máy cũng có thể bị thay đổi sau khi cấu hình.</p>
      <p>Thiết lập cần được định nghĩa ở một nơi, tự áp xuống các máy và được áp lại định kỳ.</p>
    </>
  ),
  concept: (
    <>
      <p>GPO được liên kết (link) vào site, miền hoặc OU. Các đối tượng trong phạm vi đó nhận thiết lập của GPO.</p>
      <p>Mỗi GPO có phần Computer Configuration áp cho máy tính và phần User Configuration áp cho người dùng.</p>
    </>
  ),
  stepsTitle: 'Thứ tự áp dụng chính sách',
  review: {
    question: 'Miền đặt thời gian khóa màn hình là 15 phút, OU đặt 5 phút. Nếu cả hai cùng áp dụng theo thứ tự mặc định thì giá trị nào thắng?',
    answer: 'Với cùng một thiết lập và không có Enforced, GPO của OU được xử lý sau nên thời gian là 5 phút.',
  },
  steps: [
    'Chính sách được áp theo thứ tự Local, Site, Domain, OU, viết tắt là LSDOU.',
    'Khi hai GPO đặt cùng một thiết lập, GPO áp sau có hiệu lực.',
    'GPO được đặt Enforced không bị GPO ở cấp dưới ghi đè.',
    'Máy tự làm mới chính sách khoảng 90 phút một lần, cộng thêm khoảng ngẫu nhiên tới 30 phút.',
  ],
  Figure: LsdouFigure,
  caption: 'Chính sách được áp từ trên xuống. Thời gian tự khóa màn hình là số liệu minh họa.',
  table: {
    title: 'Thành phần và tùy chọn của GPO',
    head: ['Thành phần', 'Nội dung'],
    rows: [
      ['Computer Configuration', 'Áp khi máy khởi động'],
      ['User Configuration', 'Áp khi người dùng đăng nhập'],
      ['Policies', 'Thiết lập bắt buộc, người dùng không thay đổi được'],
      ['Preferences', 'Giá trị đặt sẵn như ổ mạng, người dùng có thể thay đổi'],
      ['Block Inheritance', 'OU không nhận GPO từ cấp trên, trừ GPO Enforced'],
    ],
  },
  duties: [
    'Kiểm thử GPO trên miền thử hoặc một OU nhỏ trước khi áp rộng.',
    'Tạo mỗi GPO cho một mục đích và đặt tên theo mục đích đó.',
    'Sao lưu GPO trước khi chỉnh sửa.',
  ],
  takeaway: 'Các GPO có thể bổ sung thiết lập cho nhau. Khi cùng cấu hình một giá trị, hãy kiểm tra thứ tự áp dụng, phạm vi và tùy chọn Enforced.',
}
