import { expect, it } from 'vitest'
import { theoryGroups, COMMANDS_ID, findTopic, layerOf, lessonPairs, otherArea, topicsOf } from './registry'
import type { Area } from './types'

const both: Area[] = ['theory', 'project']

it('mỗi khu có 16 mục, id không trùng', () => {
  for (const a of both) {
    const ids = topicsOf(a).map((t) => t.id)
    expect(ids).toHaveLength(16)
    expect(new Set([...ids, COMMANDS_ID]).size).toBe(17)
  }
})

it('liên kết chéo trỏ tới trang có thật và đi được hai chiều', () => {
  for (const a of both)
    for (const t of topicsOf(a)) expect(findTopic(otherArea(a), t.related)?.related, t.id).toBe(t.id)
})

it('mỗi bài lý thuyết có câu hỏi, lời giải và bảng đủ cột', () => {
  for (const topic of theoryGroups.flatMap((group) => group.topics)) {
    expect(topic.review.question.trim(), topic.id).toMatch(/\?$/)
    expect(topic.review.answer.trim(), topic.id).not.toBe('')
    for (const row of topic.table.rows) expect(row, topic.id).toHaveLength(topic.table.head.length)
  }
})

it('mỗi bài lý thuyết có tình huống, bước có tên và hình minh họa kèm chú thích', () => {
  for (const topic of theoryGroups.flatMap((group) => group.topics)) {
    expect(topic.problem.issue.trim(), topic.id).not.toBe('')
    expect(topic.problem.need.trim(), topic.id).not.toBe('')
    for (const step of topic.steps) {
      expect(step.name.trim(), topic.id).not.toBe('')
      expect(step.text.trim(), topic.id).not.toBe('')
    }
    expect(topic.visuals?.length, topic.id).toBeGreaterThan(0)
    for (const visual of topic.visuals ?? []) expect(visual.caption.trim(), topic.id).not.toBe('')
  }
})

it('bản đồ môn học có đủ 16 cặp, mỗi bài thuộc một lớp', () => {
  const pairs = lessonPairs.flatMap((layer) => layer.pairs)
  expect(pairs).toHaveLength(16)
  expect(new Set(pairs.map((p) => p.project.id)).size).toBe(16)
  for (const { theory, project } of pairs) {
    expect(layerOf('theory', theory.id), theory.id).toBeGreaterThanOrEqual(0)
    expect(layerOf('project', project.id), project.id).toBe(layerOf('theory', theory.id))
  }
})
