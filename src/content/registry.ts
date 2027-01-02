import type { Area, Group, ProjectTopic, TheoryTopic, Topic } from './types'
import * as T from './theory'
import * as P from './project'

export const theoryGroups: Group<TheoryTopic>[] = [
  { label: 'Phần mở đầu', detail: '', topics: [T.toanCanh, T.kienTruc] },
  { label: 'Lớp 1', detail: 'Hạ tầng mạng', topics: [T.subnet, T.dinhTuyen, T.acl, T.tuongLua] },
  { label: 'Lớp 2', detail: 'Dịch vụ mạng', topics: [T.dhcp, T.dns] },
  { label: 'Lớp 3', detail: 'Tài khoản và chính sách', topics: [T.activeDirectory, T.nhomQuyen, T.kerberos, T.gpo, T.nhatKy] },
  { label: 'Lớp 4', detail: 'Dữ liệu và ứng dụng', topics: [T.raid, T.shareNtfs, T.saoLuu, T.web, T.thu] },
]

export const projectGroups: Group<ProjectTopic>[] = [
  { label: 'Hệ thống', detail: 'Toàn cảnh C02', topics: [P.hanhTrinh, P.kienTruc] },
  { label: 'Router', detail: 'R1, R0, R2', topics: [P.diaChi, P.ripv2, P.aclNvIn] },
  { label: 'DC01, DC02', detail: 'Domain Controller', topics: [P.dhcp, P.dns, P.cayOu, P.agdlp, P.dongBoGio, P.gpo] },
  { label: 'FS01', detail: 'Máy chủ tệp', topics: [P.pool, P.quyenThuMuc, P.saoLuu] },
  { label: 'SRV01', detail: 'Web và thư', topics: [P.web, P.thu] },
  { label: 'FW01, ADM01', detail: 'Vùng quản trị', topics: [P.tuongLua, P.nhatKy] },
]

export const areas = {
  theory: { path: '/ly-thuyet', name: 'Lý thuyết', groups: theoryGroups as Group[] },
  project: { path: '/bai-tap-lon', name: 'Bài tập lớn', groups: projectGroups as Group[] },
} satisfies Record<Area, { path: string; name: string; groups: Group[] }>

/** Trang tổng hợp lệnh, không phải một mục học nên không tính tiến độ. */
export const COMMANDS_ID = 'lenh-kiem-tra'

export const otherArea = (a: Area): Area => (a === 'theory' ? 'project' : 'theory')
export const topicsOf = (a: Area): Topic[] => areas[a].groups.flatMap((g) => g.topics)
export const findTopic = (a: Area, id?: string) => topicsOf(a).find((t) => t.id === id)
export const groupOf = (a: Area, id: string) => areas[a].groups.find((g) => g.topics.some((t) => t.id === id))!
export const topicUrl = (a: Area, id: string) => `${areas[a].path}/${id}`
export const groupName = (g: Group) => (g.detail ? `${g.label}. ${g.detail}` : g.label)

/** Lớp mạng của một bài, tính theo nhóm lý thuyết. Bài tập lớn lấy lớp của bài lý thuyết ghép cặp. */
export const layerOf = (a: Area, id: string) => {
  const theoryId = a === 'theory' ? id : findTopic('project', id)?.related
  return theoryGroups.findIndex((g) => g.topics.some((t) => t.id === theoryId))
}

export const layerName = (i: number) => theoryGroups[i].detail || theoryGroups[i].label

/** Bản đồ môn học: mỗi lớp gồm các cặp bài lý thuyết và phần áp dụng trên C02. */
export const lessonPairs = theoryGroups.map((g) => ({
  label: g.label,
  detail: g.detail,
  pairs: g.topics.map((theory) => ({ theory: theory as Topic, project: findTopic('project', theory.related)! })),
}))

/** Số thứ tự của bài trong khu, bắt đầu từ 1. */
export const lessonNumber = (a: Area, id: string) => topicsOf(a).findIndex((t) => t.id === id) + 1
