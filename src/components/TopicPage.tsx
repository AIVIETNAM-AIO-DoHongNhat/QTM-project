import { type ComponentType, type ReactNode, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { areas, findTopic, groupName, groupOf, lessonNumber, otherArea, topicsOf, topicUrl } from '../content/registry'
import type { Area, ProjectTopic, TheoryPart, TheoryTopic, Topic } from '../content/types'
import { useDone } from '../lib/store'
import { CommandGroup } from './CommandLine'
import { DataTable } from './controls'
import { Tick } from './marks'
import { Masthead } from './Masthead'
import { doneKey } from './Progress'
import { type Section, TopicRail } from './TopicRail'
import { ArrowRight } from './uiIcons'

const isTheory = (t: Topic): t is TheoryTopic => 'takeaway' in t

/** Mục lục bên phải. */
const sectionsOf = (topic: Topic): Section[] =>
  isTheory(topic)
    ? [
        { id: 'van-de', label: 'Vấn đề đặt ra' },
        { id: 'khai-niem', label: 'Khái niệm' },
        { id: 'nguyen-ly', label: 'Nguyên lý hoạt động' },
        ...(topic.more ? [{ id: 'mo-rong', label: topic.more.title }] : []),
        { id: 'ghi-nho', label: 'Ghi nhớ' },
        { id: 'tu-kiem-tra', label: 'Tự kiểm tra' },
      ]
    : [
        { id: 'hinh', label: 'Hình tương tác' },
        { id: 'thong-so', label: 'Thông số và lý do' },
        ...(topic.checks.length ? [{ id: 'kiem-tra', label: 'Kiểm tra kết quả' }] : []),
      ]

function Shown({ Body, caption, label, still }: { Body: ComponentType; caption: ReactNode; label: string; still?: boolean }) {
  return (
    <figure className={still ? 'shot' : undefined}>
      <div className="fig">{still ? <div className="vis"><Body /></div> : <Body />}</div>
      <figcaption>
        <b>Hình {label}.</b> {caption}
      </figcaption>
    </figure>
  )
}

const parts: TheoryPart[] = ['van-de', 'khai-niem', 'nguyen-ly', 'mo-rong']

/** Hình của một bài lý thuyết, đánh số theo thứ tự xuất hiện trên trang. */
function theoryFigures(topic: TheoryTopic, number: number) {
  const all = [
    { at: topic.figureAt ?? 'nguyen-ly', Body: topic.Figure, caption: topic.caption, still: false },
    ...(topic.visuals ?? []).map((v) => ({ ...v, still: true })),
  ]
  const ordered = parts.flatMap((at) => all.filter((f) => f.at === at))
  return (at: TheoryPart) =>
    ordered.map((f, i) => f.at === at && <Shown key={i} Body={f.Body} caption={f.caption} still={f.still} label={ordered.length > 1 ? `${number}.${i + 1}` : `${number}`} />)
}

function TheoryBody({ topic, number }: { topic: TheoryTopic; number: number }) {
  const figure = theoryFigures(topic, number)
  const { lead, steps } = topic.principle
  return (
    <>
      <section id="van-de" className="part">
        <h2>Vấn đề đặt ra</h2>
        <p>{topic.problem}</p>
        {figure('van-de')}
      </section>
      <section id="khai-niem" className="part">
        <h2>Khái niệm</h2>
        <dl className="terms">
          {topic.terms.map((x) => (
            <div key={x.term}>
              <dt>{x.term}</dt>
              <dd>{x.text}</dd>
            </div>
          ))}
        </dl>
        {figure('khai-niem')}
      </section>
      <section id="nguyen-ly" className="part">
        <h2>Nguyên lý hoạt động</h2>
        <p className="lead">{lead}</p>
        {figure('nguyen-ly')}
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.name}>
              <div>
                <b>{s.name}</b>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      {topic.more && (
        <section id="mo-rong" className="part">
          <h2>{topic.more.title}</h2>
          {figure('mo-rong')}
          <DataTable head={topic.more.head} rows={topic.more.rows} />
        </section>
      )}
      <section id="ghi-nho" className="part">
        <h2>Ghi nhớ</h2>
        <p className="takeaway">{topic.takeaway}</p>
      </section>
    </>
  )
}

function Review({ question, answer }: TheoryTopic['review']) {
  return (
    <section id="tu-kiem-tra" className="review">
      <h2>Tự kiểm tra</h2>
      <p>{question}</p>
      <details>
        <summary>Xem lời giải</summary>
        <p>{answer}</p>
      </details>
    </section>
  )
}

function ProjectBody({ topic, number }: { topic: ProjectTopic; number: number }) {
  return (
    <>
      <div id="hinh">
        <Shown Body={topic.Figure} caption={topic.caption} label={topic.visuals ? `${number}.1` : `${number}`} />
      </div>
      <section id="thong-so">
        <h2>Thông số và lý do</h2>
        {topic.visuals?.map((v, i) => <Shown key={i} Body={v.Body} caption={v.caption} label={`${number}.${i + 2}`} still />)}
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
                  {c.commands.length > 0 && <CommandGroup commands={c.commands} />}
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
  // Hình rộng cần cả bề ngang nên trang đó không có cột phải.
  const sections = useMemo(() => (!isTheory(topic) && topic.wide ? null : sectionsOf(topic)), [topic])

  useEffect(() => {
    document.title = `${topic.nav} | ${areas[area].name} | Quản trị mạng`
  }, [area, topic])

  return (
    <article className={sections ? 'topic railed' : 'topic'}>
      <Masthead
        title={topic.title}
        crumb={
          <>
            <span>{groupName(groupOf(area, topic.id))}</span>
            <span>
              Bài {number}/{list.length}
            </span>
          </>
        }
      >
        {topic.summary}
      </Masthead>
      <div className="body">
        {isTheory(topic) ? <TheoryBody topic={topic} number={number} /> : <ProjectBody topic={topic} number={number} />}
        {/* Kết bài: câu hỏi, đánh dấu đã học và chỗ đi tiếp nằm cùng một khối. */}
        <div className="finish">
          {isTheory(topic) && <Review key={topic.id} {...topic.review} />}
          <div className="after">
            <button type="button" className="done-btn" aria-pressed={isDone} onClick={() => toggle(key)}>
              {isDone && <Tick />}
              {isDone ? 'Đã học' : 'Đánh dấu đã học'}
            </button>
            <Link className="cross" to={topicUrl(other, related.id)}>
              <span>
                <small>{area === 'theory' ? 'Áp dụng trên C02' : 'Lý thuyết của bài này'}</small>
                {related.nav}
              </span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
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
      {sections && (
        <div className="rail">
          <TopicRail sections={sections} />
        </div>
      )}
    </article>
  )
}
