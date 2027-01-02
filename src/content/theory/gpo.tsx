import { LsdouFigure } from '../../figures/theory'
import { GpoPartsVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const gpo: TheoryTopic = {
  id: 'gpo',
  nav: 'GPO',
  title: 'Group Policy Object (GPO)',
  summary: 'GPO là tập thiết lập được liên kết vào site, miền hoặc OU và tự áp xuống máy tính, người dùng trong phạm vi đó.',
  related: 'gpo-c02',
  problem: 'Cấu hình thủ công từng máy tốn thời gian, không đồng nhất và có thể bị người dùng thay đổi.',
  terms: [
    { term: 'Computer Configuration', text: 'Phần áp cho máy tính, khi máy khởi động.' },
    { term: 'User Configuration', text: 'Phần áp cho người dùng, khi đăng nhập.' },
    { term: 'Policies', text: 'Thiết lập bắt buộc, người dùng không thay đổi được.' },
    { term: 'Preferences', text: 'Giá trị đặt sẵn như ổ mạng, người dùng có thể thay đổi.' },
    { term: 'Block Inheritance', text: 'OU không nhận GPO từ cấp trên.' },
    { term: 'Enforced', text: 'GPO không bị cấp dưới ghi đè và không bị Block Inheritance chặn.' },
  ],
  principle: {
    lead: 'Nhiều GPO cùng áp lên một máy theo thứ tự cố định, viết tắt là LSDOU.',
    steps: [
      { name: 'Áp theo LSDOU', text: 'Thứ tự là Local, Site, Domain, OU.' },
      { name: 'Áp sau có hiệu lực', text: 'Cùng một thiết lập, GPO áp sau ghi đè GPO áp trước.' },
      { name: 'Làm mới', text: 'Máy tự cập nhật sau khoảng 90 phút, cộng thêm ngẫu nhiên tới 30 phút.' },
    ],
  },
  Figure: LsdouFigure,
  caption: 'Chính sách được áp từ trên xuống. Thời gian tự khóa màn hình là số liệu minh họa.',
  visuals: [
    { at: 'khai-niem', Body: GpoPartsVisual, caption: 'Hai phần của một GPO áp cho hai loại đối tượng, vào hai thời điểm.' },
  ],
  takeaway: 'Cùng một thiết lập, GPO của OU gần đối tượng nhất có hiệu lực, trừ khi cấp trên đặt Enforced.',
  review: {
    question: 'Miền đặt thời gian khóa màn hình là 15 phút, OU đặt 5 phút. Giá trị nào có hiệu lực?',
    answer: 'Giá trị 5 phút, vì GPO của OU được áp sau. Nếu GPO của miền đặt Enforced thì giá trị là 15 phút.',
  },
}
