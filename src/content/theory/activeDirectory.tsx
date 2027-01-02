import { WorkgroupFigure } from '../../figures/theory'
import { ForestVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const activeDirectory: TheoryTopic = {
  id: 'active-directory',
  nav: 'Active Directory',
  title: 'Dịch vụ thư mục Active Directory',
  summary: 'Active Directory Domain Services (AD DS) là dịch vụ thư mục của Windows Server, lưu tập trung người dùng, nhóm, máy tính và chính sách của tổ chức.',
  related: 'cay-ou',
  problem: 'Trong workgroup, mỗi máy lưu tài khoản riêng. Mỗi lần đổi mật khẩu hoặc thêm người dùng phải thực hiện trên từng máy.',
  terms: [
    { term: 'Domain Controller (DC)', text: 'Máy chủ chạy AD DS, giữ cơ sở dữ liệu và xác thực người dùng.' },
    { term: 'Miền (domain)', text: 'Ranh giới quản trị, dùng chung một cơ sở dữ liệu AD.' },
    { term: 'Forest (rừng)', text: 'Tập hợp các miền dùng chung schema và cấu hình.' },
    { term: 'OU', text: 'Vùng chứa đối tượng, dùng để liên kết GPO và ủy quyền.' },
    { term: 'SID', text: 'Mã định danh duy nhất. Quyền gắn với SID, không gắn với tên.' },
    { term: 'FSMO', text: 'Năm vai trò, mỗi vai trò chỉ do một DC giữ.' },
  ],
  principle: {
    lead: 'Máy tính gia nhập miền một lần, sau đó mọi lần đăng nhập đều do DC xác thực.',
    steps: [
      { name: 'Gia nhập miền', text: 'Máy tính tìm DC qua bản ghi SRV trong DNS.' },
      { name: 'Đăng nhập', text: 'DC xác thực tài khoản và trả về danh sách nhóm.' },
      { name: 'Áp chính sách', text: 'Máy tính và người dùng nhận GPO của miền và OU.' },
      { name: 'Nhân bản', text: 'Thay đổi được sao chép sang các DC còn lại.' },
    ],
  },
  Figure: WorkgroupFigure,
  figureAt: 'van-de',
  caption: 'Ba người dùng chung bốn máy. Mỗi biểu tượng người là một tài khoản cần tạo.',
  visuals: [
    { at: 'khai-niem', Body: ForestVisual, caption: 'Một forest gồm hai miền. Mỗi miền có DC và cây OU riêng.' },
  ],
  takeaway: 'Miền cần ít nhất hai DC, để người dùng vẫn đăng nhập được khi một DC dừng.',
  review: {
    question: 'Xóa nhầm một tài khoản rồi tạo lại tài khoản cùng tên. Tài khoản mới có giữ quyền cũ không?',
    answer: 'Không. Tài khoản mới có SID khác, trong khi quyền gắn với SID của tài khoản cũ.',
  },
}
