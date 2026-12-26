import { expect, it } from 'vitest'
import { devices, routersBetween } from '../lib/routing'
import { components, pathFromStaff } from './devices'
import { findTopic, topicsOf } from './registry'

it('mỗi bài tập lớn thuộc ít nhất một thiết bị, mọi liên kết có thật', () => {
  const linked = components.flatMap((c) => c.lessons)
  for (const id of linked) expect(findTopic('project', id), id).toBeDefined()
  for (const t of topicsOf('project')) expect(linked, t.id).toContain(t.id)
})

it('địa chỉ trong danh mục khớp với địa chỉ dùng để định tuyến', () => {
  for (const d of Object.values(devices)) {
    const c = components.find((x) => x.node === d.id)!
    expect(c.code).toBe(d.name)
    if (d.id !== 'WS2') expect(c.ips).toContain(d.ip)
  }
})

it('đường đi từ máy trạm Phòng 2 dừng đúng chỗ', () => {
  expect(pathFromStaff('FS01')).toEqual({ hops: routersBetween('WS2', 'FS01'), blocked: false })
  expect(pathFromStaff('R0')).toEqual({ hops: ['R2', 'R0'], blocked: false })
  expect(pathFromStaff('WS2')).toEqual({ hops: [], blocked: false })
  expect(pathFromStaff('WS1')).toEqual({ hops: ['R2'], blocked: true })
})
