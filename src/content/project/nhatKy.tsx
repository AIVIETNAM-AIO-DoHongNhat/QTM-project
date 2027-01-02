import { LogFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const nhatKy: ProjectTopic = {
  id: 'nhat-ky-adm01',
  nav: 'Nhật ký trên ADM01',
  title: 'Nhật ký tập trung trên C02-ADM01',
  summary: 'C02-ADM01 lấy nhật ký Security của bốn máy chủ về một chỗ. Chọn một tình huống để xem sự kiện được ghi ở đâu và có cảnh báo hay không.',
  related: 'nhat-ky',
  Figure: LogFigure,
  caption: 'ADM01 chủ động hỏi nhật ký của máy chủ, vì FW01 chặn kết nối từ máy chủ vào vùng quản trị.',
  facts: [
    { term: 'Subscription NhatKyTapTrung', detail: 'Kiểu collector initiated, lấy sự kiện từ DC01, DC02, SRV01 và FS01 về nhật ký Forwarded Events.' },
    { term: 'Chín mã sự kiện', detail: <code>1102, 4625, 4663, 4720, 4728, 4732, 4740, 4768, 4771</code> },
    { term: 'Chính sách kiểm toán', detail: 'GPO_KiemToan liên kết vào OU MayChu và Domain Controllers, ghi đăng nhập, thay đổi tài khoản, nhóm và truy cập tệp.' },
    { term: 'Quyền đọc nhật ký', detail: 'Trên mỗi máy chủ, tài khoản NETWORK SERVICE được đọc nhật ký Security để dịch vụ chuyển tiếp lấy được sự kiện.' },
    { term: 'Hai đối tượng mồi', detail: 'Một tệp chứa dữ liệu giả trong DungChung và tài khoản adm.backup không có quyền quản trị. Công việc hằng ngày không dùng tới hai đối tượng này.' },
    { term: 'Cảnh báo', detail: 'Task Scheduler chạy mã lệnh PowerShell mỗi phút, lọc sự kiện liên quan tới hai đối tượng mồi và hiện hộp thông báo.' },
    { term: 'Hạn chế', detail: 'Sự kiện 4663 xuất hiện cả khi người dùng chỉ xem thuộc tính tệp, mã quyền 0x80. Muốn giảm báo nhầm cần lọc theo quyền đọc nội dung, mã 0x1.' },
  ],
  checks: [
    { device: 'ADM01', commands: ['wecutil gr NhatKyTapTrung'], purpose: 'Cả bốn máy nguồn phải ở trạng thái Active.' },
    { device: 'ADM01', commands: ['Get-WinEvent -LogName ForwardedEvents -MaxEvents 20'], purpose: 'Xem các sự kiện mới nhất đã được chuyển về.' },
    { device: 'FS01', commands: ['auditpol /get /subcategory:"File System"'], purpose: 'Phải ghi Success and Failure thì FS01 mới tạo sự kiện 4663.' },
  ],
}
