import { FolderRightsFigure } from '../../figures/project'
import type { ProjectTopic } from '../types'

export const quyenThuMuc: ProjectTopic = {
  id: 'quyen-thu-muc',
  nav: 'Quyền thư mục',
  title: 'Quyền thư mục trên FS01',
  summary: 'Bốn tài khoản dưới đây có vai trò khác nhau nên nhận kết quả khác nhau trên cùng các thư mục của FS01.',
  related: 'share-ntfs',
  Figure: FolderRightsFigure,
  caption: 'Kết quả mong đợi khi đăng nhập trên máy trạm, dùng để đối chiếu trong kiểm thử.',
  facts: [
    { term: 'Quyền Share', detail: 'DungChung, PhongBan và CaNhan cấp Change cho Authenticated Users. TrucBan cấp quyền theo nhóm.' },
    { term: 'Quyền NTFS', detail: 'Quyền trên dữ liệu các phòng chỉ cấp cho nhóm DL_S_FS. Nhóm Users đã được xóa khỏi danh sách quyền.' },
    { term: 'Phòng 3', detail: 'To1 và To2 tắt kế thừa. Tài khoản khanhvq thuộc Tổ 1 chỉ truy cập được To1.' },
    { term: 'Mã hóa SMB', detail: 'Bật trên DungChung, PhongBan, TrucBan và CaNhan$. Khi bắt gói tin, Wireshark chỉ thấy Encrypted SMB3, không đọc được nội dung tệp.' },
  ],
  checks: [
    { device: 'FS01', commands: [], purpose: 'Dùng thẻ Effective Access, sau đó đăng nhập bằng từng tài khoản để đối chiếu.' },
    { device: 'FS01', commands: ['Get-SmbShare | Format-Table Name, EncryptData'], purpose: 'Bốn thư mục chia sẻ dữ liệu phải có EncryptData là True.' },
  ],
}
