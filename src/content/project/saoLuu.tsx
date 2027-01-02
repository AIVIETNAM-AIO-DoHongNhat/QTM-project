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
    { at: 'thong-so', Body: BackupPathVisual, caption: 'Nơi lưu bản sao của dữ liệu, gồm cả bản cất ngoài máy, và của Domain Controller.' },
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
    { term: 'Bản sao ngoài máy', detail: 'Ngày 28/12/2026, 94,13 MB dữ liệu được sao lưu sang ổ rời K. Sau khi khôi phục thử thành công, ổ được tháo ra và cất ở laptop khác.' },
    { term: 'Hạn chế', detail: 'Bản sao trên ổ K mới làm một lần. Việc khôi phục miền từ System State và khôi phục cấu hình router chưa được thử.' },
  ],
  checks: [],
}
