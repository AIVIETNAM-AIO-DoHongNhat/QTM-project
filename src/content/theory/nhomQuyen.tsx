import { GroupLinksFigure } from '../../figures/theory'
import { AgdlpVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const nhomQuyen: TheoryTopic = {
  id: 'nhom-quyen',
  nav: 'Nhóm và quyền',
  title: 'Phân quyền theo nhóm',
  summary: 'Quyền được cấp cho nhóm. Người dùng nhận quyền thông qua tư cách thành viên của nhóm.',
  related: 'agdlp',
  problem: {
    issue: 'Cấp quyền trực tiếp cho từng tài khoản tạo ra số mục quyền bằng số người nhân với số thư mục. Khi một cán bộ chuyển phòng, người quản trị phải sửa quyền trên từng thư mục và dễ để sót quyền cũ.',
    need: 'Cần một lớp trung gian gom người dùng theo vai trò.',
  },
  concept: (
    <>
      <p>Security group (nhóm bảo mật) gom các tài khoản có cùng vai trò để cấp quyền một lần. Cách này hỗ trợ nguyên tắc least privilege (đặc quyền tối thiểu), trong đó mỗi người chỉ có quyền cần cho công việc.</p>
      <p>Microsoft khuyến nghị mô hình AGDLP, gồm Account, Global, Domain Local và Permission.</p>
    </>
  ),
  stepsTitle: 'Cấp quyền theo mô hình AGDLP',
  review: {
    question: 'Khi một người chuyển phòng, cần sửa quyền trên từng thư mục không?',
    answer: 'Với AGDLP, hãy gỡ tài khoản khỏi nhóm Global của phòng cũ và thêm vào nhóm mới. Các nhóm Domain Local vẫn giữ quyền trên thư mục tương ứng.',
  },
  steps: [
    { name: 'Tài khoản vào nhóm Global', text: 'Tài khoản được đưa vào nhóm Global theo phòng hoặc chức danh.' },
    { name: 'Global vào Domain Local', text: 'Nhóm Global được đưa vào nhóm Domain Local. Mỗi nhóm Domain Local ứng với một mức quyền trên một tài nguyên.' },
    { name: 'Cấp quyền', text: 'Nhóm Domain Local được cấp quyền trên tài nguyên đó.' },
    { name: 'Khi chuyển phòng', text: 'Khi cán bộ chuyển phòng, chỉ thay đổi nhóm Global của tài khoản.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: AgdlpVisual, caption: 'Chuỗi AGDLP từ tài khoản tới thư mục. Khi chuyển phòng, chỉ mũi tên đầu tiên thay đổi.' },
  ],
  Figure: GroupLinksFigure,
  caption: 'Bốn người cần truy cập ba thư mục. Mỗi đường nối là một mục cần cấu hình.',
  table: {
    title: 'Phạm vi của nhóm',
    head: ['Phạm vi', 'Thành viên', 'Nơi cấp quyền'],
    rows: [
      ['Global', 'Người dùng và nhóm Global cùng miền', 'Mọi miền trong forest'],
      ['Domain Local', 'Người dùng và nhóm của mọi miền', 'Miền chứa nhóm'],
      ['Universal', 'Người dùng và nhóm của mọi miền', 'Mọi miền trong forest'],
    ],
  },
  duties: [
    'Đặt tên nhóm theo quy ước thể hiện được phạm vi, tài nguyên và mức quyền.',
    'Không cấp quyền trực tiếp cho tài khoản.',
    'Rà soát thành viên của các nhóm theo định kỳ.',
  ],
  takeaway: 'Quyền gắn với nhóm. Khi vai trò của người dùng thay đổi, chỉ cần cập nhật thành viên nhóm.',
}
