import { RipFigure } from '../../figures/project'
import { SummaryVisual } from '../../figures/visuals'
import type { ProjectTopic } from '../types'

export const ripv2: ProjectTopic = {
  id: 'ripv2',
  nav: 'Định tuyến RIPv2',
  title: 'Định tuyến bằng RIPv2',
  summary: 'Ba router của C02 dùng RIPv2 để trao đổi thông tin mạng đích kèm subnet mask. Ba trạng thái dưới đây cho thấy các router học route.',
  related: 'dinh-tuyen',
  Figure: RipFigure,
  caption: 'Bảng định tuyến của R1-TRUSO, R0-CORE và R2-NGHIEPVU. Ô tô màu là route vừa học được.',
  visuals: [
    { at: 'thong-so', Body: SummaryVisual, caption: 'Thông tin mà R0 nhận được từ R1 và R2 trong hai trường hợp.' },
  ],
  facts: [
    {
      term: 'Cấu hình trên cả ba router',
      detail: <pre>{`router rip
 version 2
 no auto-summary
 network 10.0.0.0
 network 172.16.0.0`}</pre>,
    },
    {
      term: 'Đường tới vùng quản trị',
      detail: (
        <>
          FW01 không chạy RIP. R0 có static route <code>ip route 10.2.40.0 255.255.255.0 10.2.41.2</code> và quảng bá route này bằng lệnh <code>redistribute static metric 1</code>.
        </>
      ),
    },
    { term: 'Xác thực bản tin RIP', detail: 'Ba router dùng chung một khóa và xác thực bằng MD5 trên các cổng Serial, nên thiết bị lạ không chèn được route giả. Các cổng LAN đặt passive-interface để không gửi bản tin RIP về phía máy trạm.' },
    {
      term: 'Tác dụng của no auto-summary',
      detail: (
        <>
          Thiếu lệnh này, RIP gộp (summary) các subnet 10.2.x.0 thành <code>10.0.0.0/8</code> khi quảng bá, làm route bị sai.
        </>
      ),
    },
    { term: 'Chu kỳ cập nhật', detail: 'Mỗi router gửi bảng định tuyến 30 giây một lần.' },
  ],
  checks: [{ device: 'Router', commands: ['show ip route', 'show ip protocols'], purpose: 'Trong bảng định tuyến, C là connected, S là static, R là route học qua RIP. Lệnh thứ hai cho biết cổng nào dùng khóa KC-RIP.' }],
}
