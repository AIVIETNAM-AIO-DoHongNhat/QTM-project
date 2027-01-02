import { TierFigure } from '../../figures/theory'
import { TopologyVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const kienTruc: TheoryTopic = {
  id: 'kien-truc',
  nav: 'Kiến trúc hệ thống',
  title: 'Kiến trúc hệ thống mạng',
  summary: 'Kiến trúc hệ thống mạng mô tả các thiết bị, cách kết nối giữa chúng và cách chia mạng thành các vùng.',
  related: 'kien-truc-c02',
  problem: 'Nếu chỉ vẽ một sơ đồ, thông tin về dây nối và địa chỉ IP bị trộn lẫn, khó xác định sự cố nằm ở đâu.',
  terms: [
    { term: 'Sơ đồ vật lý', text: 'Cho biết thiết bị nào nối với thiết bị nào, bằng cáp và cổng nào.' },
    { term: 'Sơ đồ logic', text: 'Cho biết các subnet, địa chỉ IP và đường đi của gói tin.' },
    { term: 'Switch', text: 'Nối các máy trong một subnet, chuyển frame theo địa chỉ MAC.' },
    { term: 'Router', text: 'Nối các subnet với nhau, chuyển gói tin theo địa chỉ IP.' },
  ],
  principle: {
    lead: 'Mạng doanh nghiệp thường chia thành ba lớp, mỗi lớp giữ một chức năng.',
    steps: [
      { name: 'Access', text: 'Nối máy trạm, máy in và điểm phát Wi-Fi vào mạng.' },
      { name: 'Distribution', text: 'Định tuyến giữa các subnet và kiểm soát truy cập bằng ACL.' },
      { name: 'Core', text: 'Chuyển gói tin giữa các khối Distribution với tốc độ cao.' },
    ],
  },
  Figure: TierFigure,
  caption: 'Mô hình ba lớp. Mạng nhỏ có thể gộp Core và Distribution vào cùng một thiết bị.',
  visuals: [
    { at: 'khai-niem', Body: TopologyVisual, caption: 'Cùng một mạng nhỏ, vẽ theo hai cách.' },
  ],
  takeaway: 'Sơ đồ vật lý cho biết thiết bị được nối ở đâu. Sơ đồ logic cho biết gói tin đi như thế nào.',
  review: {
    question: 'Cần tìm cổng switch của một máy trạm và đường đi tới máy chủ. Dùng sơ đồ nào?',
    answer: 'Dùng sơ đồ vật lý để tìm cổng switch. Dùng sơ đồ logic để tìm gateway và các router trên đường đi.',
  },
}
