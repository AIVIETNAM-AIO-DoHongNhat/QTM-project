import { expect, it } from 'vitest'
import { theoryGroups, COMMANDS_ID, findTopic, layerOf, lessonPairs, otherArea, topicsOf } from './registry'
import { plainText } from '../components/SearchDialog'
import type { Area } from './types'

const both: Area[] = ['theory', 'project']

it('mỗi khu có 18 mục, id không trùng', () => {
  for (const a of both) {
    const ids = topicsOf(a).map((t) => t.id)
    expect(ids).toHaveLength(18)
    expect(new Set([...ids, COMMANDS_ID]).size).toBe(19)
  }
})

it('liên kết chéo trỏ tới trang có thật và đi được hai chiều', () => {
  for (const a of both)
    for (const t of topicsOf(a)) expect(findTopic(otherArea(a), t.related)?.related, t.id).toBe(t.id)
})

const theory = theoryGroups.flatMap((group) => group.topics)
const words = (s: string) => s.trim().split(/\s+/).length

it('mỗi bài lý thuyết có câu hỏi, lời giải và bảng đủ cột', () => {
  for (const topic of theory) {
    expect(topic.review.question.trim(), topic.id).toMatch(/\?$/)
    expect(topic.review.answer.trim(), topic.id).not.toBe('')
    for (const row of topic.more?.rows ?? []) expect(row, topic.id).toHaveLength(topic.more!.head.length)
  }
})

it('mỗi bài lý thuyết đủ bốn phần và ngắn gọn', () => {
  for (const topic of theory) {
    const { lead, steps } = topic.principle
    expect(words(topic.problem), topic.id).toBeLessThanOrEqual(32)
    expect(words(topic.takeaway), topic.id).toBeLessThanOrEqual(25)
    expect(words(lead), topic.id).toBeLessThanOrEqual(20)
    expect(topic.terms.length, topic.id).toBeGreaterThanOrEqual(3)
    expect(topic.terms.length, topic.id).toBeLessThanOrEqual(6)
    expect(steps.length, topic.id).toBeGreaterThanOrEqual(3)
    expect(steps.length, topic.id).toBeLessThanOrEqual(5)
    for (const { term, text } of topic.terms) expect(words(plainText(text)), `${topic.id}: ${term}`).toBeLessThanOrEqual(18)
    for (const { name, text } of steps) expect(words(text), `${topic.id}: ${name}`).toBeLessThanOrEqual(16)
  }
})

it('mỗi phần của bài lý thuyết có tối đa một hình và hình nào cũng có chú thích', () => {
  for (const topic of theory) {
    const places = [topic.figureAt ?? 'nguyen-ly', ...(topic.visuals ?? []).map((v) => v.at)]
    expect(new Set(places).size, topic.id).toBe(places.length)
    if (places.includes('mo-rong')) expect(topic.more, topic.id).toBeDefined()
    for (const visual of topic.visuals ?? []) expect(visual.caption.trim(), topic.id).not.toBe('')
  }
})

it('bản đồ môn học có đủ 18 cặp, mỗi bài thuộc một lớp', () => {
  const pairs = lessonPairs.flatMap((layer) => layer.pairs)
  expect(pairs).toHaveLength(18)
  expect(new Set(pairs.map((p) => p.project.id)).size).toBe(18)
  for (const { theory, project } of pairs) {
    expect(layerOf('theory', theory.id), theory.id).toBeGreaterThanOrEqual(0)
    expect(layerOf('project', project.id), project.id).toBe(layerOf('theory', theory.id))
  }
})
