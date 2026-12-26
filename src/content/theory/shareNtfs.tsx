import { PermissionFigure } from '../../figures/theory'
import { GatesVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const shareNtfs: TheoryTopic = {
  id: 'share-ntfs',
  nav: 'Share và NTFS',
  title: 'Quyền Share và quyền NTFS',
  summary: 'Truy cập thư mục qua mạng chịu sự kiểm soát của hai lớp quyền. Mỗi thao tác phải được cả Share và NTFS cho phép.',
  related: 'quyen-thu-muc',
  problem: {
    issue: 'Nhiều phòng cùng truy cập một thư mục chia sẻ, nhưng mỗi phòng cần một mức quyền khác nhau. Quyền Share chỉ có ba mức và không có tác dụng khi đăng nhập trực tiếp vào máy chủ.',
    need: 'Cần thêm một lớp quyền chi tiết, có hiệu lực với mọi cách truy cập.',
  },
  concept: (
    <>
      <p>Quyền Share đặt trên thư mục được chia sẻ và chỉ áp dụng khi truy cập qua mạng.</p>
      <p>Quyền NTFS đặt trên từng tệp và thư mục, áp dụng cả khi truy cập qua mạng và khi đăng nhập trực tiếp.</p>
    </>
  ),
  stepsTitle: 'Xác định quyền hiệu lực',
  review: {
    question: 'Share cho Read, NTFS cho Modify. Người dùng có sửa tệp qua thư mục chia sẻ được không?',
    answer: 'Không. Share chỉ cho đọc nên thao tác ghi qua mạng bị từ chối. Nếu mở trực tiếp trên máy chủ, quyền NTFS Modify cho phép sửa.',
  },
  steps: [
    { name: 'Cộng quyền các nhóm', text: 'Trong mỗi lớp, quyền của các nhóm mà người dùng tham gia được cộng dồn.' },
    { name: 'Deny được ưu tiên', text: 'Deny đặt trực tiếp trên đối tượng được ưu tiên hơn Allow.' },
    { name: 'Lấy mức chặt hơn', text: 'Khi truy cập qua mạng, quyền hiệu lực (effective permission) là mức chặt hơn giữa Share và NTFS.' },
    { name: 'Kế thừa từ thư mục cha', text: 'Thư mục con kế thừa (inheritance) quyền NTFS của thư mục cha, trừ khi tắt kế thừa.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: GatesVisual, caption: 'Các lớp quyền phải đi qua trong hai cách truy cập.' },
  ],
  Figure: PermissionFigure,
  caption: 'Độ dài thanh biểu diễn mức quyền. Quyền hiệu lực bằng thanh ngắn hơn.',
  table: {
    title: 'So sánh hai lớp quyền',
    head: ['Tiêu chí', 'Share', 'NTFS'],
    rows: [
      ['Phạm vi áp dụng', 'Truy cập qua mạng', 'Mọi cách truy cập'],
      ['Đối tượng', 'Thư mục chia sẻ', 'Từng tệp và thư mục'],
      ['Mức quyền', 'Read, Change, Full Control', 'Nhiều quyền chi tiết'],
    ],
  },
  duties: [
    'Cấp quyền Share rộng và kiểm soát chi tiết bằng NTFS.',
    'Cấp quyền cho nhóm, không cấp cho từng tài khoản.',
    'Bật ABE (Access-Based Enumeration) để ẩn thư mục mà người dùng không có quyền đọc.',
  ],
  takeaway: 'Khi truy cập qua mạng, chỉ các thao tác có trong cả hai tập quyền Share và NTFS mới được phép.',
}
