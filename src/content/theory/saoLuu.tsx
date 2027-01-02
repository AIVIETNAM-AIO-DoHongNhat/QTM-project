import { BackupFigure } from '../../figures/theory'
import { BackupTypesVisual, Rule321Visual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const saoLuu: TheoryTopic = {
  id: 'sao-luu',
  nav: 'Sao lưu',
  title: 'Sao lưu và khôi phục',
  summary: 'Sao lưu (backup) là tạo bản sao dữ liệu tại một thời điểm, để khôi phục khi dữ liệu bị xóa, hỏng hoặc bị mã hóa.',
  related: 'khoi-phuc',
  problem: 'RAID giữ được dữ liệu khi hỏng ổ, nhưng xóa nhầm và mã độc mã hóa tác động lên mọi ổ.',
  terms: [
    { term: 'Shadow Copies', text: 'Lưu trạng thái volume theo lịch, mặc định trên cùng volume.' },
    { term: 'Windows Server Backup', text: 'Chép dữ liệu sang ổ hoặc vị trí khác theo lịch.' },
    { term: 'RPO', text: 'Khoảng thời gian dữ liệu tối đa chấp nhận mất.' },
    { term: 'RTO', text: 'Thời gian tối đa để khôi phục xong dịch vụ.' },
  ],
  principle: {
    lead: 'Kế hoạch sao lưu đi từ yêu cầu khôi phục tới việc khôi phục thử.',
    steps: [
      { name: 'Xác định RPO, RTO', text: 'RPO quyết định chu kỳ sao lưu, RTO quyết định cách khôi phục.' },
      { name: 'Đặt lịch', text: 'Sao lưu tự động, ngoài giờ làm việc.' },
      { name: 'Lưu nhiều bản', text: 'Ba bản dữ liệu, hai loại phương tiện, một bản ở vị trí khác.' },
      { name: 'Khôi phục thử', text: 'Thử định kỳ để biết bản sao dùng được.' },
    ],
  },
  more: {
    title: 'Ba kiểu sao lưu',
    head: ['Kiểu', 'Dữ liệu được chép', 'Cần khi khôi phục'],
    rows: [
      ['Full', 'Toàn bộ dữ liệu', 'Một bản full'],
      ['Differential', 'Thay đổi so với bản full gần nhất', 'Bản full và bản differential mới nhất'],
      ['Incremental', 'Thay đổi so với lần sao lưu gần nhất', 'Bản full và mọi bản incremental sau đó'],
    ],
  },
  Figure: BackupFigure,
  figureAt: 'khai-niem',
  caption: 'Chọn một sự cố để xem phương án nào còn giữ được dữ liệu.',
  visuals: [
    { at: 'nguyen-ly', Body: Rule321Visual, caption: 'Quy tắc 3-2-1 với một bản gốc và hai bản sao.' },
    { at: 'mo-rong', Body: BackupTypesVisual, caption: 'Chiều cao cột là lượng dữ liệu được chép mỗi tối, số liệu minh họa. Cột tô đậm là bản cần dùng để khôi phục tới tối thứ Năm.' },
  ],
  takeaway: 'Bản sao lưu chỉ được coi là dùng được sau khi đã khôi phục thử thành công.',
  review: {
    question: 'Có bản full tối Chủ nhật và bản incremental mỗi tối từ thứ Hai đến thứ Tư. Cần gì để khôi phục tới tối thứ Tư?',
    answer: 'Cần bản full và cả ba bản incremental, áp lần lượt từ thứ Hai đến thứ Tư.',
  },
}
