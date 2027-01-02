import { Link } from 'react-router-dom'
import { lessonNumber, lessonPairs, topicUrl } from '../content/registry'
import type { Area, Topic } from '../content/types'
import { Tick } from './marks'
import { useProgress } from './Progress'
import { CaretDown } from './uiIcons'

function Lesson({ area, topic, done }: { area: Area; topic: Topic; done: boolean }) {
  return (
    <Link to={topicUrl(area, topic.id)} className="cell">
      {area === 'theory' && <small>{lessonNumber(area, topic.id)}</small>}
      <span>{topic.title}</span>
      {done && <Tick label="đã học" />}
    </Link>
  )
}

/** Chương trình học: mỗi hàng ghép một bài lý thuyết với phần áp dụng trên C02. Chương có bài `current` mở sẵn. */
export function CourseMap({ current }: { current: string }) {
  const theory = useProgress('theory')
  const project = useProgress('project')
  return (
    <section className="course" aria-labelledby="chuong-trinh">
      <header className="block-head">
        <h2 id="chuong-trinh">Chương trình học</h2>
        <p>Mỗi bài lý thuyết đi cùng một bài áp dụng trên hệ thống C02.</p>
      </header>
      <div className="chapters">
        {lessonPairs.map(({ label, detail, pairs }) => {
          const done = pairs.filter((p) => theory.isDone(p.theory.id)).length + pairs.filter((p) => project.isDone(p.project.id)).length
          return (
            <details key={label} open={pairs.some((p) => p.theory.id === current)}>
              <summary>
                <h3>{detail || label}</h3>
                <span>{pairs.map((p) => p.theory.nav).join(', ')}</span>
                <small>
                  Đã học {done}/{pairs.length * 2}
                </small>
                <CaretDown size={20} />
              </summary>
              <div className="lesson-pairs">
                <p aria-hidden="true">
                  <span>Lý thuyết</span>
                  <span>Áp dụng trên C02</span>
                </p>
                <ul>
                  {pairs.map((p) => (
                    <li key={p.theory.id}>
                      <Lesson area="theory" topic={p.theory} done={theory.isDone(p.theory.id)} />
                      <Lesson area="project" topic={p.project} done={project.isDone(p.project.id)} />
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )
        })}
      </div>
    </section>
  )
}
