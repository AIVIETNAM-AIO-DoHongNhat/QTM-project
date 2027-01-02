import { FirewallFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const tuongLua: ProjectTopic = {
  id: 'tuong-lua-fw01',
  nav: 'Tường lửa FW01',
  title: 'Tường lửa C02-FW01 và vùng quản trị',
  summary: 'C02-FW01 đứng giữa R0-CORE và vùng quản trị 10.2.40.0/24. Máy quản trị mở được kết nối ra ngoài, còn kết nối từ các vùng khác vào đều bị chặn.',
  related: 'tuong-lua',
  Figure: FirewallFigure,
  caption: 'Bốn kết nối liên quan tới máy quản trị và quy tắc của FW01 được áp dụng.',
  facts: [
    {
      term: 'Vị trí',
      detail: (
        <>
          FW01 chạy OPNsense 26.7. Cổng WAN dùng <code>10.2.41.2/30</code> nối với R0, cổng LAN dùng <code>10.2.40.1/24</code> làm default gateway của ADM01.
        </>
      ),
    },
    {
      term: 'Tắt NAT',
      detail: (
        <>
          Gói tin giữ nguyên địa chỉ nguồn <code>10.2.40.10</code>, vì máy chủ và router nhận diện máy quản trị theo địa chỉ này.
        </>
      ),
    },
    { term: 'Điều khiển máy chủ', detail: 'GPO_C_QuanTriTuXa chỉ cho phép Remote Desktop vào bốn máy chủ từ 10.2.40.10.' },
    { term: 'Điều khiển router', detail: 'Ba router chỉ nhận SSHv2 từ 10.2.40.0/24, theo access-list 40 gắn trên line vty. Cổng console yêu cầu đăng nhập.' },
    { term: 'Máy quản trị ADM01', detail: 'Cài RSAT và chỉ cho hai nhóm Administrators, GG_S_QT_HoTro đăng nhập. adm.trangdt hỗ trợ tài khoản từ máy này, không làm trên SRV01 nữa.' },
    { term: 'Hạn chế', detail: 'FW01 chỉ bảo vệ vùng quản trị. Lưu lượng giữa máy trạm và máy chủ đi thẳng qua router, không qua tường lửa.' },
  ],
  checks: [
    { device: 'Máy trạm', commands: ['Test-NetConnection C02-FS01 -Port 3389'], purpose: 'Chạy trên C02-P1-WS01. Dòng TcpTestSucceeded phải là False.' },
    { device: 'FS01', commands: ['Test-NetConnection 10.2.40.10 -Port 3389'], purpose: 'Kết nối ngược từ máy chủ tới máy quản trị phải là False.' },
    { device: 'ADM01', commands: ['ping 10.2.20.50', 'Test-NetConnection C02-FS01 -Port 3389'], purpose: 'Từ máy quản trị, cả hai lệnh đều phải thành công.' },
    { device: 'Router', commands: ['show users'], purpose: 'Chạy trong phiên SSH mở từ ADM01. Cột Location phải ghi 10.2.40.10.' },
  ],
}
