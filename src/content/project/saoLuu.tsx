import { RecoveryFigure } from '../../figures/project'
import { BackupPathVisual } from '../../figures/visuals'
import type { ProjectTopic } from '../types'

export const saoLuu: ProjectTopic = {
  id: 'khoi-phuc',
  nav: 'Sao lưu và khôi phục',
  title: 'Sao lưu và khôi phục trong C02',
  summary: 'Mỗi loại sự cố trong hệ thống C02 có một nguồn khôi phục riêng. Chọn một sự cố để xem nguồn và thao tác.',
  related: 'sao-luu',
  Figure: RecoveryFigure,
  caption: 'Quan hệ giữa sự cố, nguồn khôi phục và thao tác khôi phục.',
  visuals: [
    { at: 'thong-so', Body: BackupPathVisual, caption: 'Nơi lưu bản sao của dữ liệu và của Domain Controller.' },
  ],
  facts: [
    {
      term: 'Dữ liệu trên FS01',
      detail: (
        <>
          <code>F:\C02Data</code> và <code>G:\CaNhan</code> được sao lưu sang volume E lúc 21:00 hằng ngày.
        </>
      ),
    },
    { term: 'Hai Domain Controller', detail: 'System State của DC01 và DC02 được sao lưu ra ổ riêng.' },
    { term: 'Tài khoản chạy lịch', detail: 'svc.backup thuộc nhóm Backup Operators và không thuộc Domain Admins.' },
    { term: 'Hạn chế', detail: 'Volume E vẫn nằm trên FS01. Nếu hỏng cả máy chủ này, bản sao lưu cũng mất. Triển khai thực tế cần thêm một bản ở vị trí khác.' },
  ],
  checks: [],
}
