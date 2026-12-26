import { RaidFigure } from '../../figures/theory'
import { ArraysVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const raid: TheoryTopic = {
  id: 'raid',
  nav: 'RAID',
  title: 'Lưu trữ chịu lỗi bằng RAID',
  summary: 'RAID ghép nhiều ổ đĩa thành một khối lưu trữ để tăng tốc độ hoặc duy trì dữ liệu khi có ổ hỏng.',
  related: 'c02-pool',
  problem: {
    issue: 'Khi máy chủ lưu dữ liệu trên một ổ đĩa, ổ hỏng làm mất dữ liệu và dừng dịch vụ cho đến khi thay ổ và khôi phục xong.',
    need: 'Dữ liệu cần được ghi lên nhiều ổ để hệ thống vẫn đọc được khi một ổ hỏng.',
  },
  concept: (
    <>
      <p>RAID (Redundant Array of Independent Disks) phân bố dữ liệu trên nhiều ổ vật lý. Mỗi cách phân bố gọi là một RAID level.</p>
      <p>Storage Spaces của Windows Server gom các ổ thành storage pool rồi tạo virtual disk (ổ ảo). Simple, Mirror và Parity lần lượt minh họa ba cách bố trí dữ liệu là chia dải, nhân bản và lưu thông tin chẵn lẻ.</p>
    </>
  ),
  stepsTitle: 'Cách dữ liệu được ghi lên đĩa',
  review: {
    question: 'Ba ổ 2 TB ghép RAID 5 có dung lượng lý thuyết bao nhiêu? Nếu xóa nhầm tệp thì sao?',
    answer: 'Dung lượng là (3 − 1) × 2 = 4 TB trước khi định dạng. Parity giúp phục hồi khi hỏng một ổ. Muốn lấy lại tệp đã xóa, cần phiên bản trước hoặc bản sao lưu.',
  },
  steps: [
    { name: 'Chia dải', text: 'RAID 0 chia dữ liệu thành các stripe và ghi song song lên các ổ. Một ổ hỏng làm mất toàn bộ dữ liệu.' },
    { name: 'Nhân bản', text: 'RAID 1 ghi cùng một dữ liệu lên hai ổ (mirror).' },
    { name: 'Chia dải và parity', text: 'RAID 5 ghi thêm parity (thông tin chẵn lẻ). Dữ liệu của ổ hỏng được tính lại từ các ổ còn lại.' },
    { name: 'Nhân bản rồi chia dải', text: 'RAID 10 chia dải dữ liệu trên các cặp ổ đã nhân bản. Hỏng cả hai ổ trong cùng một cặp sẽ làm mất dữ liệu.' },
  ],
  visuals: [
    { at: 'cac-buoc', Body: ArraysVisual, caption: 'Mỗi khung là một ổ. A1 và A2 là hai phần của khối A. Ô vàng P là parity.' },
  ],
  Figure: RaidFigure,
  caption: 'Bấm vào một ổ để mô phỏng hỏng ổ, bấm lại để thay ổ. Khối vàng P là parity.',
  table: {
    title: 'Dung lượng lý thuyết với n ổ cùng kích thước',
    head: ['RAID level', 'Số ổ tối thiểu', 'Dung lượng dùng được', 'Số ổ hỏng chịu được'],
    rows: [
      ['RAID 0', '2', 'n ổ', '0'],
      ['RAID 1 (hai ổ)', '2', '1 ổ', '1'],
      ['RAID 5', '3', 'n − 1 ổ', '1'],
      ['RAID 10', '4', 'n/2 ổ', 'Ít nhất 1'],
    ],
  },
  duties: [
    'Giám sát trạng thái ổ và thay ổ ngay khi có cảnh báo.',
    'Chọn RAID level theo yêu cầu về tốc độ, dung lượng và mức chịu lỗi.',
    'Kết hợp RAID với sao lưu.',
  ],
  takeaway: 'RAID có dự phòng giúp hệ thống chịu lỗi ổ đĩa. RAID 0 không có dự phòng. Lệnh xóa được ghi lên mọi ổ, nên RAID không thay thế sao lưu.',
}
