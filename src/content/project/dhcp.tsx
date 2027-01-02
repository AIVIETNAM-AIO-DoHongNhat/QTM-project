import { RelayFigure } from '../../figures/project'
import { ScopeVisual } from '../../figures/visuals'
import type { ProjectTopic } from '../types'

export const dhcp: ProjectTopic = {
  id: 'dhcp-relay',
  nav: 'DHCP và Relay',
  title: 'DHCP qua router với DHCP Relay',
  summary: 'Máy trạm và máy chủ DHCP của hệ thống C02 nằm ở hai subnet khác nhau, nên router thực hiện chức năng DHCP Relay.',
  related: 'dhcp',
  Figure: RelayFigure,
  caption: 'Quá trình DORA qua R2. Gói broadcast dừng tại R2, sau đó R2 gửi unicast tới DC02.',
  visuals: [
    { at: 'thong-so', Body: ScopeVisual, caption: 'Phần tô xanh là dải cấp phát, phần xám không được cấp. Vạch vàng là địa chỉ giữ riêng cho một máy trạm.' },
  ],
  facts: [
    {
      term: 'DHCP Relay',
      detail: (
        <>
          Lệnh <code>ip helper-address 10.2.10.11</code> trên interface LAN của R1 và R2. Dòng thứ hai trỏ tới <code>10.2.10.10</code> để dự phòng.
        </>
      ),
    },
    { term: 'Hai scope', detail: 'LAN-LDTM phục vụ 10.2.20.0/24. LAN-NGHIEPVU phục vụ 10.2.30.0/24. Địa chỉ được cấp từ .21 đến .200 với lease 8 ngày.' },
    { term: 'Reservation', detail: 'C02-P1-WS01 luôn nhận 10.2.20.50 theo địa chỉ MAC.' },
    { term: 'Dự phòng', detail: 'DHCP Failover giữa DC02 và DC01 ở chế độ Load balance, mỗi máy xử lý khoảng 50% yêu cầu. Cấu hình scope và reservation được sao chép sang cả hai máy.' },
    { term: 'Khi một máy chủ dừng', detail: 'Máy còn lại cấp địa chỉ với lease một giờ thay vì 8 ngày. Một giờ là giá trị MCLT, khoảng cấp tạm khi hai máy chủ mất liên lạc.' },
  ],
  checks: [{ device: 'Máy trạm', commands: ['ipconfig /all'], purpose: 'Kiểm tra địa chỉ được cấp, gateway, máy chủ DNS và dòng DHCP Server. Dòng này hiện địa chỉ router vì yêu cầu đi qua DHCP Relay, nên muốn biết DC nào đã cấp thì xem nhật ký DHCP trên hai DC.' }],
}
