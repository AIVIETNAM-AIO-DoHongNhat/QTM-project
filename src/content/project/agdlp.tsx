import { AgdlpFigure } from '../../figures/project'
import { GroupNameVisual } from '../../figures/visuals'
import type { ProjectTopic } from '../types'

export const agdlp: ProjectTopic = {
  id: 'agdlp',
  nav: 'Chuỗi AGDLP',
  title: 'Cấp quyền theo chuỗi AGDLP',
  summary: 'Ba tài khoản dưới đây đi theo chuỗi AGDLP từ tài khoản tới thư mục trên FS01.',
  related: 'nhom-quyen',
  Figure: AgdlpFigure,
  caption: 'Chuỗi cấp quyền của ba tài khoản có vai trò khác nhau.',
  visuals: [
    { at: 'thong-so', Body: GroupNameVisual, caption: 'Cách đọc tên hai nhóm của Tổ 1, Phòng 3.' },
  ],
  facts: [
    { term: 'Quy ước đặt tên', detail: 'Tiền tố GG_S là nhóm Global. Tiền tố DL_S_FS là nhóm Domain Local trên máy chủ tệp. Hậu tố RW cho phép đọc và sửa, hậu tố RO chỉ cho phép đọc.' },
    { term: 'Bốn nhóm của mỗi phòng', detail: 'Gồm hai nhóm tổ, một nhóm lãnh đạo phòng và một nhóm phòng chứa ba nhóm trên.' },
    { term: 'Lãnh đạo Phòng 3', detail: 'Thuộc nhóm quyền của cả To1 và To2, nên đọc và sửa được dữ liệu của hai tổ.' },
  ],
  checks: [{ device: 'Máy trạm', commands: ['whoami /groups'], purpose: 'Chạy trong phiên đăng nhập của tài khoản để xem các nhóm đang có.' }],
}
