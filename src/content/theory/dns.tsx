import { DnsNameFigure } from '../../figures/theory'
import { ResolveVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const dns: TheoryTopic = {
  id: 'dns',
  nav: 'DNS',
  title: 'Phân giải tên bằng DNS',
  summary: 'DNS (Domain Name System) là hệ thống phân giải tên miền sang địa chỉ IP và ngược lại.',
  related: 'zone-dns',
  problem: 'Người dùng nhớ tên, còn máy tính dùng địa chỉ IP. Nếu ghi tên vào tệp hosts, mỗi lần thay đổi phải sửa mọi máy.',
  terms: [
    { term: 'Zone', text: 'Phần không gian tên do một máy chủ DNS quản lý.' },
    { term: 'Bản ghi (record)', text: 'Dữ liệu gắn với một tên trong zone.' },
    { term: 'Truy vấn đệ quy', text: 'Yêu cầu máy chủ DNS trả về câu trả lời cuối cùng.' },
    { term: 'Truy vấn lặp', text: 'Hỏi lần lượt từng cấp, mỗi cấp chỉ tới cấp dưới.' },
    { term: 'TTL', text: 'Thời gian giữ kết quả trong bộ nhớ đệm (cache).' },
  ],
  principle: {
    lead: 'Máy trạm hỏi một lần, máy chủ DNS nội bộ tìm câu trả lời qua từng cấp.',
    steps: [
      { name: 'Hỏi DNS nội bộ', text: 'Khi cache và tệp hosts của máy trạm không có tên cần tìm.' },
      { name: 'Hỏi root', text: 'Được chỉ tới máy chủ của com.' },
      { name: 'Hỏi TLD', text: 'Được chỉ tới máy chủ của example.com.' },
      { name: 'Hỏi máy chủ của miền', text: 'Nhận được địa chỉ IP của www.' },
      { name: 'Trả kết quả', text: 'Lưu cache theo TTL rồi trả lời máy trạm.' },
    ],
  },
  more: {
    title: 'Các loại bản ghi',
    head: ['Loại', 'Chức năng'],
    rows: [
      ['A', 'Ánh xạ tên sang địa chỉ IPv4'],
      ['PTR', 'Ánh xạ địa chỉ IP sang tên'],
      ['CNAME', 'Khai báo bí danh cho một tên khác'],
      ['MX', 'Chỉ máy chủ nhận thư của miền'],
      ['NS', 'Chỉ máy chủ DNS quản lý zone'],
      ['SRV', 'Chỉ máy chủ cung cấp một dịch vụ, ví dụ Domain Controller'],
    ],
  },
  Figure: DnsNameFigure,
  figureAt: 'khai-niem',
  caption: 'Tên miền là cây phân cấp, đọc từ phải sang trái. Bấm từng cấp để xem nơi quản lý.',
  visuals: [
    { at: 'nguyen-ly', Body: ResolveVisual, caption: 'Phân giải www.example.com khi DNS nội bộ chưa có kết quả. Số trên hình là số của bước bên dưới.' },
  ],
  takeaway: 'Truy cập được bằng địa chỉ IP nhưng không được bằng tên thì lỗi nằm ở bước phân giải tên.',
  review: {
    question: 'Máy chủ vừa đổi IP nhưng một số máy vẫn nhận IP cũ. Nên kiểm tra gì?',
    answer: 'Kiểm tra bản ghi A trên máy chủ DNS. Nếu đã đúng, máy trạm còn giữ kết quả cũ trong cache tới khi hết TTL.',
  },
}
