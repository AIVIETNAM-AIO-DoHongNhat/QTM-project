import { IisFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const web: ProjectTopic = {
  id: 'web-iis',
  nav: 'Web trên IIS',
  title: 'Hai site trên một địa chỉ IP',
  summary: 'IIS trên SRV01 phục vụ hai site trên cùng một địa chỉ IP và port 80. Chọn một tên để xem site được trả về.',
  related: 'web',
  Figure: IisFigure,
  caption: 'IIS so trường Host của request với host name trong binding để chọn site.',
  facts: [
    {
      term: 'Site C02-Portal',
      detail: (
        <>
          Host name là <code>www.c02.lab.test</code>. Site có virtual directory <code>/vanban</code>.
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
    { term: 'Kết quả mong đợi', detail: 'annv và dungpv mở được trang hoso. hoatt thuộc Phòng 1 nhận status code 401 hoặc 403.' },
  ],
  checks: [{ device: 'SRV01', commands: [], purpose: 'Mở hai trang từ máy trạm bằng một tài khoản được phép và một tài khoản không được phép.' }],
}
