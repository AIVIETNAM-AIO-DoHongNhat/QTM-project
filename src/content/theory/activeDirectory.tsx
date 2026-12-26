import { WorkgroupFigure } from '../../figures/theory'
import { ForestVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const activeDirectory: TheoryTopic = {
  id: 'active-directory',
  nav: 'Active Directory',
  title: 'Dịch vụ thư mục Active Directory',
  summary: 'Active Directory quản lý tập trung người dùng, nhóm, máy tính và chính sách của tổ chức.',
  related: 'cay-ou',
  problem: {
    issue: 'Trong workgroup, mỗi máy lưu tài khoản riêng. Ba người dùng chung bốn máy cần 12 tài khoản, và mỗi lần đổi mật khẩu phải thực hiện trên cả bốn máy. Số tài khoản tăng theo tích của số người và số máy.',
    need: 'Cần lưu tài khoản ở một nơi để mọi máy cùng sử dụng.',
  },
  concept: (
    <>
      <p>Active Directory Domain Services là dịch vụ thư mục (directory service) của Windows Server. Dịch vụ này lưu người dùng, nhóm, máy tính và chính sách trong một cơ sở dữ liệu tập trung.</p>
      <p>Máy chủ chạy dịch vụ này gọi là Domain Controller, viết tắt là DC. Các đối tượng dùng chung cơ sở dữ liệu tạo thành một miền (domain).</p>
    </>
  ),
  stepsTitle: 'Gia nhập miền và đăng nhập',
  review: {
    question: 'Ba người cần dùng bốn máy. Nếu mỗi người có tài khoản riêng trên từng máy, chuyển sang miền giảm được bao nhiêu tài khoản người dùng?',
    answer: 'Cấu hình riêng cần 3 × 4 = 12 tài khoản. Miền chỉ cần 3 tài khoản người dùng dùng chung trên cả bốn máy, giảm 9 tài khoản.',
  },
  steps: [
    { name: 'Gia nhập miền', text: 'Máy tính tìm DC qua DNS và gia nhập miền.' },
    { name: 'Đăng nhập', text: 'Người dùng đăng nhập, DC xác thực tài khoản.' },
    { name: 'Nhận nhóm và chính sách', text: 'DC cung cấp danh sách nhóm của người dùng và các chính sách cần áp dụng.' },
    { name: 'Nhân bản giữa các DC', text: 'Thay đổi trên một DC được nhân bản (replication) sang các DC còn lại.' },
  ],
  visuals: [
    { at: 'bang', Body: ForestVisual, caption: 'Một forest gồm hai miền. Mỗi miền có DC và cây OU riêng.' },
  ],
  Figure: WorkgroupFigure,
  caption: 'Ví dụ ba người dùng chung bốn máy. Mỗi biểu tượng người là một tài khoản cần tạo.',
  table: {
    title: 'Thuật ngữ',
    head: ['Thuật ngữ', 'Nội dung'],
    rows: [
      ['Forest (rừng)', 'Tập các miền dùng chung schema và cấu hình'],
      ['Miền (domain)', 'Ranh giới quản trị và nhân bản'],
      ['OU', 'Container để liên kết GPO và ủy quyền quản trị'],
      ['SID', 'Mã định danh duy nhất của tài khoản, dùng khi cấp quyền'],
      ['FSMO', 'Năm vai trò, mỗi vai trò chỉ do một DC đảm nhận'],
    ],
  },
  duties: [
    'Triển khai ít nhất hai DC cho mỗi miền.',
    'Thiết kế OU theo nhu cầu áp chính sách và ủy quyền.',
    'Ủy quyền đúng phạm vi công việc, hạn chế thành viên của Domain Admins.',
  ],
  takeaway: 'Tài khoản được quản lý tập trung trong miền. Cần tính đến thời gian nhân bản giữa các DC khi kiểm tra một thay đổi.',
}
