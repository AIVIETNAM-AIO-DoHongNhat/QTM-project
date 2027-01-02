import { ArchitectureFigure, Inventory } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const kienTruc: ProjectTopic = {
  id: 'kien-truc-c02',
  nav: 'Kiến trúc 4 góc nhìn',
  title: 'Kiến trúc hệ thống C02',
  summary: 'Hệ thống C02 gồm 4 máy chủ, 3 router, 1 tường lửa, 1 máy quản trị và 2 máy trạm, chạy trên 5 laptop. Bốn góc nhìn dưới đây mô tả cùng một hệ thống.',
  related: 'kien-truc',
  Figure: ArchitectureFigure,
  caption: 'Kiến trúc hệ thống C02 theo bốn góc nhìn gồm vật lý, logic, dịch vụ và luồng truy cập.',
  wide: true,
  facts: [
    { term: 'Vì sao chia bốn vùng', detail: 'Dữ liệu của Lãnh đạo, Phòng 1 và máy chủ có mức nhạy cảm khác nhau. Khi mỗi vùng là một subnet, router và tường lửa kiểm soát được lưu lượng giữa các vùng.' },
    { term: 'Vì sao có vùng quản trị riêng', detail: 'Máy quản trị điều khiển được mọi máy chủ và router. Đặt máy này sau tường lửa thì máy trạm hoặc máy chủ bị chiếm quyền cũng không kết nối vào được.' },
    { term: 'Vì sao dùng hai Domain Controller', detail: 'Đăng nhập và DNS vẫn hoạt động khi một trong hai máy dừng. DHCP được dự phòng bằng DHCP Failover.' },
    { term: 'Liên hệ với mô hình ba lớp', detail: 'R0-CORE giữ vai trò Core. R1-TRUSO và R2-NGHIEPVU giữ vai trò Distribution. Bốn switch ảo trong GNS3 giữ vai trò Access.' },
    { term: 'Hạn chế', detail: 'Switch, ba router, tường lửa, SRV01 và FS01 đều không có thiết bị dự phòng. Khi máy 1 dừng, cả ba router, FW01, ADM01 và hai máy trạm cùng dừng.' },
  ],
  checks: [],
  Extra: Inventory,
}
