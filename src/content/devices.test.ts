import { expect, it } from 'vitest'
import { devices } from '../lib/routing'
import { components } from './devices'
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
