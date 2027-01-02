import { ClockFigure } from '../../figures/project'
import { TimeVisual } from '../../figures/visuals'
import type { ProjectTopic } from '../types'

export const dongBoGio: ProjectTopic = {
  id: 'dong-bo-gio',
  nav: 'Kerberos và đồng bộ giờ',
  title: 'Đồng bộ giờ cho Kerberos',
  summary: 'Năm laptop chạy máy ảo độc lập nên đồng hồ dễ lệch nhau. Thay đổi độ lệch để xem khi nào đăng nhập bị từ chối.',
  related: 'kerberos',
  Figure: ClockFigure,
  caption: 'Khoảng cho phép mặc định là 5 phút về mỗi phía. Vùng đỏ là khoảng bị từ chối.',
  visuals: [
    { at: 'thong-so', Body: TimeVisual, caption: 'Giờ của miền bắt nguồn từ DC01.' },
  ],
  facts: [
    {
      term: 'Nguồn thời gian',
      detail: (
        <>
          DC01 giữ vai trò PDC Emulator nên là nguồn thời gian của miền. Chạy <code>w32tm /resync</code> trên máy bị lệch giờ.
        </>
      ),
    },
    { term: 'Chính sách tài khoản', detail: 'Mật khẩu có tối thiểu 10 ký tự. Tài khoản bị khóa 15 phút sau 5 lần nhập sai.' },
    {
      term: 'Protected Users',
      detail: (
        <>
          adm.tungnd và adm.trangdt thuộc nhóm này nên chỉ xác thực bằng Kerberos, TGT có hiệu lực bốn giờ. Truy cập <code>{'\\\\C02-FS01'}</code> thành công, truy cập <code>{'\\\\10.2.10.30'}</code> bị từ chối.
        </>
      ),
    },
  ],
  checks: [{ device: 'Máy trạm', commands: ['klist', 'w32tm /query /status'], purpose: 'Xem ticket đang giữ và nguồn thời gian mà máy đang theo.' }],
}
