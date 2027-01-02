import { GroupLinksFigure } from '../../figures/theory'
import { AgdlpVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const nhomQuyen: TheoryTopic = {
  id: 'nhom-quyen',
  nav: 'Nhóm và quyền',
  title: 'Phân quyền theo nhóm',
  summary: 'Phân quyền theo nhóm là cấp quyền trên tài nguyên cho nhóm. Người dùng nhận quyền khi là thành viên của nhóm.',
  related: 'agdlp',
  problem: 'Nếu cấp quyền cho từng tài khoản, mỗi khi cán bộ chuyển phòng phải sửa quyền trên từng thư mục và dễ sót quyền cũ.',
  terms: [
    { term: 'Security group', text: 'Nhóm dùng để cấp quyền trên tài nguyên.' },
    { term: 'Distribution group', text: 'Nhóm chỉ dùng làm danh sách gửi thư, không cấp quyền được.' },
    { term: 'Đặc quyền tối thiểu', text: 'Mỗi người chỉ có quyền cần cho công việc (least privilege).' },
    { term: 'AGDLP', text: 'Chuỗi Account, Global, Domain Local, Permission.' },
  ],
  principle: {
    lead: 'Mô hình AGDLP đưa tài khoản tới quyền qua hai loại nhóm.',
    steps: [
      { name: 'Account vào Global', text: 'Đưa tài khoản vào nhóm Global theo phòng hoặc chức danh.' },
      { name: 'Global vào Domain Local', text: 'Mỗi nhóm Domain Local ứng với một mức quyền trên một tài nguyên.' },
      { name: 'Cấp Permission', text: 'Cấp quyền trên tài nguyên cho nhóm Domain Local.' },
    ],
  },
  more: {
    title: 'Phạm vi của nhóm',
    head: ['Phạm vi', 'Thành viên', 'Nơi cấp quyền'],
    rows: [
      ['Global', 'Người dùng và nhóm Global cùng miền', 'Mọi miền trong forest'],
      ['Domain Local', 'Người dùng, nhóm Global và Universal của mọi miền', 'Chỉ miền chứa nhóm'],
      ['Universal', 'Người dùng, nhóm Global và Universal của mọi miền', 'Mọi miền trong forest'],
    ],
  },
  Figure: GroupLinksFigure,
  figureAt: 'van-de',
  caption: 'Bốn người cần truy cập ba thư mục. Mỗi đường nối là một mục cần cấu hình.',
  visuals: [
    { at: 'nguyen-ly', Body: AgdlpVisual, caption: 'Chuỗi AGDLP từ tài khoản tới thư mục.' },
  ],
  takeaway: 'Cấp quyền cho nhóm, không cấp cho từng người. Khi chuyển phòng, chỉ đổi nhóm Global.',
  review: {
    question: 'Khi một người chuyển phòng, có cần sửa quyền trên từng thư mục không?',
    answer: 'Không. Chỉ cần chuyển tài khoản sang nhóm Global của phòng mới. Quyền của các nhóm Domain Local giữ nguyên.',
  },
}
