import { AclOrderFigure } from '../../figures/theory'
import { AclPlaceVisual } from '../../figures/visuals'
import type { TheoryTopic } from '../types'

export const acl: TheoryTopic = {
  id: 'acl',
  nav: 'ACL',
  title: 'Access Control List (ACL)',
  summary: 'ACL là danh sách quy tắc điều khiển truy cập, dùng để router cho phép hoặc hủy từng gói tin.',
  related: 'acl-nv-in',
  problem: {
    issue: 'Sau khi định tuyến hoàn tất, mọi subnet liên lạc được với nhau. Bảng định tuyến chỉ xét địa chỉ đích nên không phân biệt được lưu lượng được phép và lưu lượng cần chặn.',
    need: 'Router cần thêm một bước kiểm tra theo địa chỉ nguồn, địa chỉ đích và loại dịch vụ.',
  },
  concept: (
    <>
      <p>
        ACL gồm nhiều dòng (entry). Mỗi dòng có một hành động là <code>permit</code> hoặc <code>deny</code>, kèm điều kiện so khớp.
      </p>
      <p>ACL được gắn vào một interface của router theo chiều inbound (đi vào) hoặc outbound (đi ra).</p>
    </>
  ),
  stepsTitle: 'Cách router xét từng quy tắc',
  review: {
    question: 'Nếu dòng cho phép mọi nguồn đứng trước dòng chặn một máy, máy đó có bị chặn không?',
    answer: 'Không. Gói đã khớp dòng cho phép nên router dừng xét. Đưa ngoại lệ chặn máy lên trước quy tắc cho phép chung.',
  },
  steps: [
    { name: 'So với dòng đầu', text: 'Router so gói tin với dòng đầu tiên.' },
    { name: 'Khớp thì dừng', text: 'Nếu khớp, router thực hiện hành động của dòng đó và dừng.' },
    { name: 'Không khớp thì xét tiếp', text: 'Nếu không khớp, router chuyển sang dòng tiếp theo.' },
    { name: 'Hết dòng thì hủy', text: 'Gói tin không khớp dòng nào bị hủy theo implicit deny, là dòng deny mặc định ở cuối mọi ACL.' },
  ],
  visuals: [
    { at: 'bang', Body: AclPlaceVisual, caption: 'Vị trí đặt hai loại ACL trên đường đi từ nguồn tới đích.' },
  ],
  Figure: AclOrderFigure,
  caption: 'Yêu cầu là chặn máy 192.168.1.5 và cho phép các máy khác. Hai ACL cùng nội dung nhưng khác thứ tự cho kết quả khác nhau.',
  table: {
    title: 'Hai loại ACL',
    head: ['Loại', 'Điều kiện so khớp', 'Vị trí đặt'],
    rows: [
      ['Standard ACL', 'Địa chỉ nguồn', 'Gần đích'],
      ['Extended ACL', 'Nguồn, đích, giao thức, port', 'Gần nguồn'],
    ],
  },
  duties: [
    'Đặt dòng có điều kiện cụ thể trước dòng có điều kiện tổng quát.',
    'Chỉ cho phép lưu lượng mà nghiệp vụ cần.',
    'Kiểm thử cả chiều trả lời, vì ACL là stateless, không theo dõi session và xét mọi gói tin đi qua interface.',
  ],
  takeaway: 'Thứ tự các dòng quyết định kết quả của ACL.',
}
