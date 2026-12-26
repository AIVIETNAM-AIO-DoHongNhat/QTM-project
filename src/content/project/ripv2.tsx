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
      term: 'Tác dụng của no auto-summary',
      detail: (
        <>
          Thiếu lệnh này, RIP gộp (summary) các subnet 10.2.x.0 thành <code>10.0.0.0/8</code> khi quảng bá, làm route bị sai.
        </>
      ),
    },
    { term: 'Chu kỳ cập nhật', detail: 'Mỗi router gửi bảng định tuyến 30 giây một lần.' },
  ],
  checks: [{ device: 'Router', commands: ['show ip route'], purpose: 'Ký hiệu C là connected (nối trực tiếp), ký hiệu R là route học qua RIP.' }],
}
