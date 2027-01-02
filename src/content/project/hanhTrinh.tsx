import { JourneyFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const hanhTrinh: ProjectTopic = {
  id: 'hanh-trinh',
  nav: 'Hành trình một cán bộ',
  title: 'Từ lúc bật máy đến lúc mở dữ liệu',
  summary: 'Hệ thống mô phỏng Cục C02 gồm 4 máy chủ, 3 router, 1 tường lửa, 1 máy quản trị và 2 máy trạm. Sáu bước dưới đây theo dõi một cán bộ Phòng 2 từ lúc bật máy đến lúc mở dữ liệu.',
  related: 'tong-quan',
  Figure: JourneyFigure,
  caption: 'Bốn vùng mạng được nối qua ba router và tường lửa FW01. Đường tô màu là đường đi của gói tin ở bước đang chọn.',
  wide: true,
  facts: [
    { term: 'Vùng máy chủ', detail: 'DC01 và DC02 quản lý tài khoản, DNS và DHCP. SRV01 chạy web và thư. FS01 lưu trữ tệp.' },
    { term: 'Vùng Lãnh đạo, Phòng 1', detail: 'Chứa dữ liệu chỉ đạo và tổng hợp nên được tách thành subnet riêng.' },
    { term: 'Vùng Phòng 2 đến Phòng 6', detail: 'Được truy cập vùng máy chủ và bị chặn khi truy cập vùng Lãnh đạo hoặc vùng quản trị.' },
    { term: 'Vùng quản trị', detail: 'Chỉ có máy quản trị ADM01, nằm sau tường lửa FW01. Cán bộ không dùng vùng này trong công việc hằng ngày.' },
    { term: 'Bốn lớp phụ thuộc nhau', detail: 'Hạ tầng mạng, dịch vụ mạng, tài khoản và dữ liệu. Bước sau chỉ chạy được khi bước trước đã xong.' },
  ],
  checks: [
    {
      device: 'Máy trạm',
      commands: ['ipconfig /all', 'nslookup c02.lab.test', 'klist', 'gpresult /r', 'net use'],
      purpose: 'Kiểm tra lần lượt địa chỉ IP, tìm Domain Controller, ticket Kerberos, chính sách và ổ mạng theo đúng thứ tự hành trình.',
    },
  ],
}
