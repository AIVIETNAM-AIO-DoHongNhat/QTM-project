import { GpoFigure } from '../../figures/project'
import { GpoPathVisual } from '../../figures/visuals'
import type { ProjectTopic } from '../types'

export const gpo: ProjectTopic = {
  id: 'gpo-c02',
  nav: 'GPO của các phòng',
  title: 'GPO áp cho từng nhóm người dùng',
  summary: 'Kết quả áp GPO phụ thuộc vào OU của tài khoản và OU của máy trạm. Chọn một nhóm người dùng để xem các thiết lập nhận được.',
  related: 'gpo',
  Figure: GpoFigure,
  caption: 'Thiết lập và GPO tương ứng khi đăng nhập trên máy trạm. Tên có chữ U áp cho người dùng, chữ C áp cho máy tính.',
  visuals: [
    { at: 'thong-so', Body: GpoPathVisual, caption: 'Đường đi của một GPO từ lúc soạn đến lúc áp dụng.' },
  ],
  facts: [
    { term: 'Quy trình soạn', detail: 'GPO được soạn trên miền thử thu.lab.test, sao lưu, sau đó nhập vào c02.lab.test.' },
    { term: 'Chặn Paint', detail: 'Dùng AppLocker với Packaged app Rules. Dịch vụ Application Identity phải chạy thì quy tắc mới có hiệu lực.' },
    { term: 'Ổ H', detail: 'Được khai báo ở thẻ Profile của tài khoản, không qua GPO.' },
    { term: 'GPO cho máy chủ', detail: 'GPO_C_QuanTriTuXa chỉ cho phép Remote Desktop từ 10.2.40.10. GPO_KiemToan bật ghi sự kiện đăng nhập, thay đổi tài khoản và truy cập tệp. Cả hai liên kết vào OU MayChu và Domain Controllers.' },
    { term: 'Chặn Domain Admins trên máy trạm', detail: 'GPO_C_MayTram không cho tài khoản quản trị miền đăng nhập vào máy trạm, để tránh lộ thông tin đăng nhập của quản trị viên.' },
  ],
  checks: [{ device: 'Máy trạm', commands: ['gpupdate /force', 'gpresult /r'], purpose: 'Cập nhật chính sách, đăng nhập lại rồi xem các GPO đã áp.' }],
}
