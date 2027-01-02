import { OuTreeFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const cayOu: ProjectTopic = {
  id: 'cay-ou',
  nav: 'Miền và cây OU',
  title: 'Miền c02.lab.test và cây OU',
  summary: 'Hệ thống C02 có một forest gồm một miền c02.lab.test. Chọn từng thành phần của cây để xem nội dung.',
  related: 'active-directory',
  Figure: OuTreeFigure,
  caption: 'Cây OU của miền c02.lab.test gồm 18 OU, tính cả các OU con. Domain Controllers là OU có sẵn và không tính vào số này.',
  facts: [
    { term: 'Hai Domain Controller', detail: 'DC01 (10.2.10.10) giữ cả năm vai trò FSMO. DC02 (10.2.10.11) giữ bản sao cơ sở dữ liệu và tiếp tục xác thực khi DC01 dừng.' },
    { term: 'Ba cấp quản trị', detail: 'adm.tungnd quản trị toàn miền. adm.trangdt đặt lại mật khẩu và mở khóa tài khoản cho các phòng, làm việc trên ADM01. Lãnh đạo phòng thay đổi thành viên các nhóm tổ của phòng mình.' },
    { term: 'Tổ trong phòng', detail: 'Các tổ dùng chung chính sách của phòng nên được tổ chức thành nhóm, không tạo OU riêng.' },
  ],
  checks: [{ device: 'DC', commands: ['repadmin /replsummary', 'netdom query fsmo'], purpose: 'Xem nhân bản giữa hai DC có lỗi không và DC nào giữ năm vai trò FSMO.' }],
}
