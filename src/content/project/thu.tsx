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
    { term: 'Ba mailing list', detail: 'toancuc gồm mọi hộp thư. trucban gồm Phòng 1. nghiepvu gồm Phòng 2 đến Phòng 6.' },
    { term: 'Cô lập thư ra ngoài', detail: 'Card NAT của SRV01 được tắt và MDaemon không chuyển tiếp thư ra ngoài miền.' },
  ],
  checks: [{ device: 'SRV01', commands: [], purpose: 'Gửi thư giữa hai máy trạm, gửi tới toancuc và gửi thử tới một địa chỉ bên ngoài.' }],
}
