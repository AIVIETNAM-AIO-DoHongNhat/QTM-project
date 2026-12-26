import { areas, topicsOf } from '../content/registry'
import type { Area } from '../content/types'
import { useDone } from '../lib/store'

export const doneKey = (area: Area, id: string) => `${area}/${id}`

export function useProgress(area: Area) {
  const { done } = useDone()
  const topics = topicsOf(area)
  const isDone = (id: string) => done.includes(doneKey(area, id))
  return { topics, isDone, count: topics.filter((t) => isDone(t.id)).length }
}

export function Progress({ area }: { area: Area }) {
  const { topics, count } = useProgress(area)
  return (
    <div className="progress">
      <span>
        Đã học {count}/{topics.length} bài
      </span>
      <progress max={topics.length} value={count} aria-label={`Tiến độ ${areas[area].name}`} />
    </div>
  )
}
