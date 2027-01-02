import { IisFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const web: ProjectTopic = {
  id: 'web-iis',
  nav: 'Web trên IIS',
  title: 'Hai site trên một địa chỉ IP',
  summary: 'IIS trên SRV01 phục vụ hai site trên cùng một địa chỉ IP và port 443. Chọn một tên để xem site được trả về.',
  related: 'web',
  Figure: IisFigure,
  caption: 'IIS so trường Host của request với host name trong binding để chọn site.',
  facts: [
    {
      term: 'Site C02-Portal',
      detail: (
        <>
          Host name là <code>www.c02.lab.test</code>. Site dùng Windows Authentication và có thư mục văn bản tại <code>/vanban</code>.
        </>
      ),
    },
    {
      term: 'Site C02-HoSo',
      detail: (
        <>
          Host name là <code>hoso.c02.lab.test</code>. Site tắt Anonymous Authentication, bật Windows Authentication và cấp quyền đọc cho nhóm DL_S_WEB_HoSo_RO.
        </>
      ),
    },
    { term: 'HTTPS', detail: 'Request tới port 80 được chuyển hướng sang port 443. Chứng chỉ tự ký được GPO_C_TinCayWeb đưa vào danh sách tin cậy, nên máy trạm không hiện cảnh báo.' },
    { term: 'Nền tảng', detail: 'Hai site viết bằng ASP.NET Core, chạy trên .NET 10 vì .NET 8 đã hết hỗ trợ ngày 10/11/2026.' },
    { term: 'Kết quả mong đợi', detail: 'annv xem được hồ sơ của sáu phòng. dungpv mở được trang hoso nhưng nhận status code 403 khi mở hồ sơ Phòng 3. hoatt thuộc Phòng 1 nhận 403 ngay khi vào trang.' },
  ],
  checks: [
    { device: 'Máy trạm', commands: ['Test-NetConnection www.c02.lab.test -Port 443'], purpose: 'Dòng TcpTestSucceeded phải là True.' },
    { device: 'SRV01', commands: [], purpose: 'Mở http://www.c02.lab.test và http://hoso.c02.lab.test từ máy trạm, địa chỉ phải tự đổi sang https. Thử bằng một tài khoản được phép và một tài khoản không được phép.' },
  ],
}
