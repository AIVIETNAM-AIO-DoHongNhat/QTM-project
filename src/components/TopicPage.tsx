import { type CSSProperties, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { areas, findTopic, groupName, groupOf, layerOf, lessonNumber, otherArea, topicsOf, topicUrl } from '../content/registry'
import type { Area, ProjectTopic, TheoryTopic, Topic, Visual } from '../content/types'
import { useDone } from '../lib/store'
import { CommandLine } from './CommandLine'
import { DataTable } from './controls'
import { Tick } from './marks'
import { doneKey } from './Progress'
import { type Section, TopicRail } from './TopicRail'
import { ArrowRight } from './uiIcons'

const isTheory = (t: Topic): t is TheoryTopic => 'takeaway' in t

function sectionsOf(topic: Topic): Section[] {
  if (isTheory(topic))
    return [
      { id: 'tinh-huong', label: 'Tình huống' },
      { id: 'khai-niem', label: 'Khái niệm cốt lõi' },
      { id: 'hinh', label: 'Hình tương tác' },
      { id: 'cac-buoc', label: topic.stepsTitle },
      { id: 'bang', label: topic.table.title },
      { id: 'nhiem-vu', label: 'Nhiệm vụ của người quản trị' },
      { id: 'tu-kiem-tra', label: 'Tự kiểm tra' },
    ]
  return [
    { id: 'hinh', label: 'Hình tương tác' },
    { id: 'thong-so', label: 'Thông số và lý do' },
    ...(topic.checks.length ? [{ id: 'kiem-tra', label: 'Kiểm tra kết quả' }] : []),
  ]
}

function Figure({ topic, number }: { topic: Topic; number: number }) {
  return (
    <figure id="hinh">
      <div className="fig">
        <topic.Figure />
      </div>
      <figcaption>
        <b>Hình {topic.visuals ? `${number}.1` : number}.</b> {topic.caption}
      </figcaption>
    </figure>
  )
}

/** Các hình minh họa thuộc một phần của bài, đánh số tiếp sau hình tương tác. */
function Visuals({ topic, number, at }: { topic: Topic; number: number; at: Visual['at'] }) {
  return topic.visuals?.map(
    ({ at: place, Body, caption }, i) =>
      place === at && (
        <figure key={i} className="shot">
          <div className="fig">
            <div className="vis">
              <Body />
            </div>
          </div>
          <figcaption>
            <b>
              Hình {number}.{i + 2}.
            </b>{' '}
            {caption}
          </figcaption>
        </figure>
      ),
  )
}

function TheoryBody({ topic, number }: { topic: TheoryTopic; number: number }) {
  return (
    <>
      <div className="foundation txt">
        <section id="tinh-huong">
          <h2>Tình huống</h2>
          <dl className="case">
            <dt>Vấn đề</dt>
            <dd>{topic.problem.issue}</dd>
            <dt>Yêu cầu</dt>
            <dd>{topic.problem.need}</dd>
          </dl>
        </section>
        <section id="khai-niem">
          <h2>Khái niệm cốt lõi</h2>
          {topic.concept}
        </section>
      </div>
      <Figure topic={topic} number={number} />
      <section id="cac-buoc" className="txt">
        <h2>{topic.stepsTitle}</h2>
        <Visuals topic={topic} number={number} at="cac-buoc" />
        <ol className={topic.steps.length > 4 ? 'steps rows' : 'steps'} style={{ '--n': topic.steps.length > 4 ? 3 : topic.steps.length } as CSSProperties}>
          {topic.steps.map((s, i) => (
            <li key={i}>
              <b>{s.name}</b>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="bang">
        <h2>{topic.table.title}</h2>
        <Visuals topic={topic} number={number} at="bang" />
        <DataTable head={topic.table.head} rows={topic.table.rows} />
      </section>
      <div className="wrap-up">
        <section id="nhiem-vu">
          <h2>Nhiệm vụ của người quản trị</h2>
          <Visuals topic={topic} number={number} at="nhiem-vu" />
          <ul className="duties">
            {topic.duties.map((d, i) => (
              <li key={i}>
                <Tick />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </section>
        <aside className="key">
          <h2>Ghi nhớ</h2>
          <p>{topic.takeaway}</p>
        </aside>
      </div>
      <section id="tu-kiem-tra" className="review">
        <h2>Tự kiểm tra</h2>
        <p>{topic.review.question}</p>
        <details>
          <summary>Xem lời giải</summary>
          <p>{topic.review.answer}</p>
        </details>
      </section>
    </>
  )
}

function ProjectBody({ topic, number }: { topic: ProjectTopic; number: number }) {
  return (
    <>
      <Figure topic={topic} number={number} />
      <section id="thong-so">
        <h2>Thông số và lý do</h2>
        <Visuals topic={topic} number={number} at="thong-so" />
        <dl className="facts">
          {topic.facts.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.detail}</dd>
            </div>
          ))}
        </dl>
      </section>
      {topic.Extra && <topic.Extra />}
      {topic.checks.length > 0 && (
        <section id="kiem-tra">
          <h2>Kiểm tra kết quả</h2>
          <ul className="checks">
            {topic.checks.map((c, i) => (
              <li key={i}>
                <b className="device">{c.device}</b>
                <div>
                  <p>{c.purpose}</p>
                  {c.commands.map((command) => (
                    <CommandLine key={command} command={command} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export function TopicPage({ area, topic }: { area: Area; topic: Topic }) {
  const { done, toggle } = useDone()
  const key = doneKey(area, topic.id)
  const isDone = done.includes(key)
  const list = topicsOf(area)
  const number = lessonNumber(area, topic.id)
  const prev = list[number - 2]
  const next = list[number]
  const other = otherArea(area)
  const related = findTopic(other, topic.related)!
  const layer = layerOf(area, topic.id)
  const sections = useMemo(() => sectionsOf(topic), [topic])
  // Hình rộng cần cả bề ngang nên trang không có cột phải.
  const wide = !isTheory(topic) && topic.wide

  useEffect(() => {
    document.title = `${topic.nav} | ${areas[area].name} | Quản trị mạng`
  }, [area, topic])

  const actions = (
    <>
      <button type="button" className="done-btn" aria-pressed={isDone} onClick={() => toggle(key)}>
        <Tick />
        {isDone ? 'Đã học' : 'Đánh dấu đã học'}
      </button>
      <Link className="cross" to={topicUrl(other, related.id)}>
        <small>{area === 'theory' ? 'Áp dụng trên C02' : 'Lý thuyết của bài này'}</small>
        <span>
          {related.nav}
          <ArrowRight size={18} />
        </span>
      </Link>
    </>
  )

  return (
    <article className={wide ? 'topic wide' : 'topic'} data-layer={layer}>
      <header className="hd">
        <p className="crumb">
          <span className="chip">{groupName(groupOf(area, topic.id))}</span>
          <span>
            Bài {number}/{list.length}
          </span>
        </p>
        <h1>{topic.title}</h1>
        <p className="def">{topic.summary}</p>
      </header>
      <div className="body">
        {isTheory(topic) ? <TheoryBody topic={topic} number={number} /> : <ProjectBody topic={topic} number={number} />}
        <div className="after">{actions}</div>
        <nav className="pn" aria-label="Chuyển bài">
          {prev && (
            <Link to={topicUrl(area, prev.id)}>
              <ArrowRight size={20} mirrored />
              <span>
                <small>Bài trước</small>
                {prev.nav}
              </span>
            </Link>
          )}
          {next && (
            <Link className="nx" to={topicUrl(area, next.id)}>
              <span>
                <small>Bài tiếp theo</small>
                {next.nav}
              </span>
              <ArrowRight size={20} />
            </Link>
          )}
        </nav>
      </div>
      {!wide && (
        <div className="rail">
          <TopicRail sections={sections} />
          {actions}
        </div>
      )}
    </article>
  )
}
