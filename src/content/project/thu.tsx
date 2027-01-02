import { MailboxFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const thu: ProjectTopic = {
  id: 'thu-mdaemon',
  nav: 'Thư MDaemon',
  title: 'Thư nội bộ trên MDaemon',
  summary: 'MDaemon trên SRV01 phục vụ thư nội bộ của miền c02.lab.test. Chọn địa chỉ nhận để xem các hộp thư nhận được.',
  related: 'thu-dien-tu',
  Figure: MailboxFigure,
  caption: 'Sáu hộp thư của hệ thống. Hộp thư nhận được thư hiển thị màu đậm.',
  facts: [
    {
      term: 'Bản ghi MX',
      detail: (
        <>
          Miền c02.lab.test trỏ tới <code>mail.c02.lab.test</code>, là địa chỉ của SRV01.
        </>
      ),
    },
    { term: 'Ba mailing list', detail: 'toancuc gồm mọi hộp thư. trucban gồm Phòng 1. nghiepvu gồm các hộp thư của Phòng 2 đến Phòng 6.' },
    {
      term: 'Webmail',
      detail: (
        <>
          Mở tại <code>https://mail.c02.lab.test:3443</code>. Port 443 đã dành cho hai website trên IIS.
        </>
      ),
    },
    { term: 'Thư gửi ra ngoài', detail: 'Card NAT của SRV01 được tắt nên thư gửi ra ngoài nằm lại trong hàng đợi Remote Queue. MDaemon chưa có quy tắc chặn riêng.' },
  ],
  checks: [{ device: 'SRV01', commands: [], purpose: 'Mở Webmail bằng HTTPS, trình duyệt không được hiện cảnh báo chứng chỉ. Gửi thư giữa hai máy trạm, gửi tới toancuc và gửi thử tới một địa chỉ bên ngoài.' }],
}
