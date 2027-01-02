import { PermissionFigure } from '../../figures/theory'
import { GatesVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const shareNtfs: TheoryTopic = {
  id: 'share-ntfs',
  nav: 'Share và NTFS',
  title: 'Quyền Share và quyền NTFS',
  summary: 'Quyền Share và quyền NTFS là hai lớp quyền trên thư mục dùng chung. Khi truy cập qua mạng, thao tác phải được cả hai lớp cho phép.',
  related: 'quyen-thu-muc',
  problem: 'Nhiều phòng dùng chung máy chủ tệp nhưng cần mức quyền khác nhau, trong khi quyền Share chỉ có ba mức.',
  terms: [
    { term: 'Quyền Share', text: 'Đặt trên thư mục chia sẻ, chỉ áp khi truy cập qua mạng.' },
    { term: 'Quyền NTFS', text: 'Đặt trên từng tệp và thư mục, áp với mọi cách truy cập.' },
    { term: 'Quyền hiệu lực', text: 'Quyền thực tế sau khi xét cả hai lớp.' },
    { term: 'Kế thừa (inheritance)', text: 'Thư mục con nhận quyền NTFS của thư mục cha.' },
    { term: 'ABE', text: 'Access-Based Enumeration, ẩn thư mục mà người dùng không có quyền đọc.' },
  ],
  principle: {
    lead: 'Windows tính quyền trong từng lớp trước, sau đó mới so hai lớp với nhau.',
    steps: [
      { name: 'Cộng quyền các nhóm', text: 'Cộng quyền của mọi nhóm chứa người dùng, trong từng lớp.' },
      { name: 'Xét Deny', text: 'Deny đặt trực tiếp trên đối tượng được ưu tiên hơn Allow.' },
      { name: 'Lấy mức chặt hơn', text: 'Qua mạng, lấy mức chặt hơn giữa Share và NTFS.' },
    ],
  },
  Figure: PermissionFigure,
  caption: 'Đổi hai mức quyền để xem quyền hiệu lực. Quyền hiệu lực bằng thanh ngắn hơn.',
  visuals: [
    { at: 'khai-niem', Body: GatesVisual, caption: 'Các lớp quyền phải đi qua trong hai cách truy cập.' },
  ],
  takeaway: 'Cấp quyền Share rộng, kiểm soát chi tiết bằng quyền NTFS.',
  review: {
    question: 'Share cho Read, NTFS cho Modify. Người dùng có sửa tệp qua mạng được không?',
    answer: 'Không. Mức chặt hơn là Read nên chỉ đọc được. Khi đăng nhập trực tiếp vào máy chủ thì sửa được.',
  },
}
