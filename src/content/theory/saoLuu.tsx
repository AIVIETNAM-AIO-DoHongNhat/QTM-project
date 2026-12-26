import { BackupFigure } from '../../figures/theory'
import type { TheoryTopic } from '../types'

export const saoLuu: TheoryTopic = {
  id: 'sao-luu',
  nav: 'Sao lưu',
  title: 'Sao lưu và khôi phục',
  summary: 'Sao lưu tạo bản sao dữ liệu tại một thời điểm để khôi phục khi dữ liệu bị xóa, hỏng hoặc bị mã hóa.',
  related: 'khoi-phuc',
  problem: (
    <>
      <p>RAID duy trì dữ liệu khi hỏng ổ, nhưng thao tác xóa nhầm và mã độc mã hóa tác động lên mọi ổ trong RAID.</p>
      <p>Cần một bản dữ liệu tách khỏi hệ thống đang chạy và giữ được trạng thái trước sự cố.</p>
    </>
  ),
  concept: (
    <>
      <p>Shadow Copies lưu trạng thái của volume theo lịch, mặc định trên cùng volume. Người dùng tự khôi phục qua Previous Versions.</p>
      <p>Windows Server Backup chép dữ liệu sang ổ hoặc vị trí khác, nên còn khôi phục được khi volume gốc hỏng.</p>
    </>
  ),
  stepsTitle: 'Lập kế hoạch khôi phục',
  review: {
    question: 'Có bản full tối Chủ nhật và bản incremental mỗi tối từ thứ Hai đến thứ Tư. Cần gì để khôi phục tới tối thứ Tư?',
    answer: 'Khôi phục bản full, sau đó áp lần lượt các bản thứ Hai, thứ Ba và thứ Tư. Mỗi bản incremental chỉ chứa thay đổi kể từ lần sao lưu trước.',
  },
  steps: [
    'Xác định dữ liệu cần bảo vệ và RPO (Recovery Point Objective). RPO là khoảng thời gian dữ liệu tối đa chấp nhận mất, ví dụ 24 giờ.',
    'Đặt lịch sao lưu tự động ngoài giờ làm việc.',
    'Áp dụng quy tắc 3-2-1, gồm ba bản dữ liệu trên hai loại phương tiện, trong đó một bản ở vị trí khác.',
    'Khôi phục thử theo định kỳ.',
  ],
  Figure: BackupFigure,
  caption: 'Khả năng giữ dữ liệu của ba phương án trong từng sự cố.',
  table: {
    title: 'Ba kiểu sao lưu',
    head: ['Kiểu', 'Dữ liệu được chép', 'Dữ liệu cần khi khôi phục'],
    rows: [
      ['Full', 'Toàn bộ dữ liệu', 'Một bản full'],
      ['Differential', 'Thay đổi so với bản full gần nhất', 'Bản full và bản differential mới nhất'],
      ['Incremental', 'Thay đổi so với lần sao lưu gần nhất', 'Bản full và mọi bản incremental sau đó'],
    ],
  },
  duties: [
    'Kiểm tra kết quả sau mỗi lần sao lưu.',
    'Dùng tài khoản riêng, chỉ có quyền sao lưu, để chạy lịch.',
    'Bảo vệ nơi lưu bản sao như bảo vệ dữ liệu gốc.',
  ],
  takeaway: 'Bản sao lưu chỉ được coi là dùng được sau khi đã khôi phục thử thành công.',
}
