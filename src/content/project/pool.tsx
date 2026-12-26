import { PoolFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const pool: ProjectTopic = {
  id: 'c02-pool',
  nav: 'C02-Pool',
  title: 'Storage Spaces với C02-Pool',
  summary: 'FS01 gom 5 ổ thành C02-Pool và tạo hai virtual disk kiểu Mirror. Chọn các ổ để mô phỏng hỏng ổ.',
  related: 'raid',
  Figure: PoolFigure,
  caption: 'C02-Pool trên FS01. Volume F lưu ba bản dữ liệu, volume G lưu hai bản.',
  facts: [
    { term: 'Volume F, nhãn DULIEU', detail: 'Three-way mirror, 10 GB, lưu dữ liệu của các phòng.' },
    { term: 'Volume G, nhãn CANHAN', detail: 'Two-way mirror, 8 GB, lưu thư mục cá nhân.' },
    { term: 'Ba volume minh họa RAID', detail: 'R là Striped, S là Mirrored, U là RAID-5. Ba volume này nằm trên ba ổ riêng, tách khỏi C02-Pool.' },
  ],
  checks: [{ device: 'FS01', commands: [], purpose: 'Trên mô hình, chọn một ổ để giả lập lỗi và quan sát hai volume. Trong môi trường thực hành FS01, kiểm tra khả năng đọc tệp sau sự cố, sau đó thay ổ và chạy Repair Virtual Disk.' }],
}
