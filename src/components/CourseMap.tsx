import { Link } from 'react-router-dom'
import { lessonNumber, lessonPairs, topicUrl } from '../content/registry'
import type { Area, Topic } from '../content/types'
import { Tick } from './marks'
import { useProgress } from './Progress'
import { ArrowRight } from './uiIcons'

function Lesson({ area, topic, done }: { area: Area; topic: Topic; done: boolean }) {
  return (
    <Link to={topicUrl(area, topic.id)} className={done ? 'cell done' : 'cell'}>
      {area === 'theory' ? <small>{lessonNumber(area, topic.id)}</small> : <ArrowRight size={16} className="to" />}
      <span>{topic.title}</span>
      {done && <Tick label="đã học" />}
    </Link>
  )
}

/** Bản đồ môn học: mỗi hàng ghép một bài lý thuyết với phần áp dụng trên C02. */
export function CourseMap() {
  const theory = useProgress('theory')
  const project = useProgress('project')
  return (
    <section className="course-map" aria-labelledby="ban-do">
      <header>
        <h2 id="ban-do">Bản đồ môn học</h2>
        <p>Mỗi bài lý thuyết đi cùng một bài áp dụng trên hệ thống C02. Học theo hàng để thấy nguyên lý được cấu hình ra sao.</p>
      </header>
      <div className="map-head" aria-hidden="true">
        <span />
        <span>Lý thuyết</span>
        <span>Áp dụng trên C02</span>
      </div>
      {lessonPairs.map((layer, i) => {
        const done = layer.pairs.filter((p) => theory.isDone(p.theory.id)).length + layer.pairs.filter((p) => project.isDone(p.project.id)).length
        return (
          <section key={layer.label} className="layer" data-layer={i}>
            <h3>
              {layer.detail ? (
                <>
                  <small>{layer.label}</small>
                  {layer.detail}
                </>
              ) : (
                layer.label
              )}
              <em>
                Đã học {done}/{layer.pairs.length * 2}
              </em>
            </h3>
            <ul>
              {layer.pairs.map((p) => (
                <li key={p.theory.id}>
                  <Lesson area="theory" topic={p.theory} done={theory.isDone(p.theory.id)} />
                  <Lesson area="project" topic={p.project} done={project.isDone(p.project.id)} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </section>
  )
}
