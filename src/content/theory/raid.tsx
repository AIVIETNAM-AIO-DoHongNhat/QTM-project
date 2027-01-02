import { RaidFigure } from '../../figures/theory'
import { ArraysVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const raid: TheoryTopic = {
  id: 'raid',
  nav: 'RAID',
  title: 'Lưu trữ chịu lỗi bằng RAID',
  summary: 'RAID (Redundant Array of Independent Disks) là kỹ thuật ghép nhiều ổ đĩa thành một khối lưu trữ, để tăng tốc độ hoặc chịu được hỏng ổ.',
  related: 'c02-pool',
  problem: 'Khi máy chủ chỉ có một ổ, ổ hỏng làm mất dữ liệu và dừng dịch vụ.',
  terms: [
    { term: 'Striping (chia dải)', text: 'Chia dữ liệu, ghi song song lên nhiều ổ để tăng tốc độ.' },
    { term: 'Mirroring (nhân bản)', text: 'Ghi cùng một dữ liệu lên hai ổ.' },
    { term: 'Parity (chẵn lẻ)', text: 'Thông tin dùng để tính lại dữ liệu của ổ hỏng.' },
    { term: 'Storage Spaces', text: 'Tính năng của Windows Server, có kiểu Simple, Mirror, Parity tương ứng RAID 0, 1, 5.' },
  ],
  principle: {
    lead: 'RAID có dự phòng giữ được dữ liệu khi một ổ hỏng.',
    steps: [
      { name: 'Ghi dữ liệu', text: 'Chia dải, nhân bản hoặc ghi kèm parity.' },
      { name: 'Một ổ hỏng', text: 'Đọc từ bản nhân bản hoặc tính lại từ parity. RAID 0 mất dữ liệu.' },
      { name: 'Thay ổ', text: 'Dựng lại dữ liệu trên ổ mới (rebuild).' },
    ],
  },
  more: {
    title: 'So sánh các RAID level với n ổ',
    head: ['RAID level', 'Số ổ tối thiểu', 'Dung lượng dùng được', 'Số ổ hỏng chịu được'],
    rows: [
      ['RAID 0', '2', 'n ổ', '0'],
      ['RAID 1 (hai ổ)', '2', '1 ổ', '1'],
      ['RAID 5', '3', 'n − 1 ổ', '1'],
      ['RAID 10', '4', 'n/2 ổ', 'Ít nhất 1'],
    ],
  },
  Figure: RaidFigure,
  caption: 'Bấm vào một ổ để mô phỏng hỏng ổ, bấm lại để thay ổ. Khối vàng P là parity.',
  visuals: [
    { at: 'khai-niem', Body: ArraysVisual, caption: 'Mỗi khung là một ổ. A1 và A2 là hai phần của khối A. Ô vàng P là parity.' },
  ],
  takeaway: 'RAID chống hỏng ổ, không chống xóa nhầm, nên không thay thế sao lưu.',
  review: {
    question: 'Ba ổ 2 TB ghép RAID 5 có dung lượng bao nhiêu và chịu được mấy ổ hỏng?',
    answer: 'Dung lượng là (3 − 1) × 2 = 4 TB, chịu được một ổ hỏng.',
  },
}
