import { ZoneFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const dns: ProjectTopic = {
  id: 'zone-dns',
  nav: 'Zone DNS',
  title: 'Zone c02.lab.test',
  summary: 'DC01 và DC02 cùng quản lý zone c02.lab.test. Chọn một truy vấn để xem bản ghi được sử dụng.',
  related: 'dns',
  Figure: ZoneFigure,
  caption: 'Các bản ghi trong zone c02.lab.test. Dòng tô màu là bản ghi được dùng để trả lời.',
  facts: [
    { term: 'Zone tích hợp Active Directory', detail: 'Dữ liệu zone được lưu trong Active Directory nên tự nhân bản giữa DC01 và DC02.' },
    { term: 'Hai tên, một máy chủ', detail: 'www và hoso là hai bản ghi CNAME cùng trỏ tới SRV01.' },
    { term: 'Tìm Domain Controller', detail: 'Máy trạm truy vấn bản ghi SRV khi đăng nhập miền. Máy chủ DNS công cộng 8.8.8.8 không có bản ghi này.' },
  ],
  checks: [{ device: 'Máy trạm', commands: ['nslookup www.c02.lab.test', 'nslookup -type=mx c02.lab.test'], purpose: 'Xác nhận tên trang web và máy chủ nhận thư đều phân giải đúng.' }],
}
