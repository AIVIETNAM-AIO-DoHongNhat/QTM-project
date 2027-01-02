import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { lessonNumber, topicUrl } from '../content/registry'
import type { TheoryTopic } from '../content/types'
import { CourseMap } from './CourseMap'
import { NetworkMap } from './NetworkMap'
import { Progress, useProgress } from './Progress'
import { SiteHeader } from './SiteHeader'
import { ArrowRight } from './uiIcons'

export function HomePage() {
  const theory = useProgress('theory')
  const next = theory.topics.find((t) => !theory.isDone(t.id))
  const target = (next ?? theory.topics[0]) as TheoryTopic
  const url = topicUrl('theory', target.id)
  const { Figure } = target

  useEffect(() => {
    document.title = 'Quản trị mạng'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="home">
      <SiteHeader />
      <main className="in">
        <div className="hero">
          <div className="intro">
            <h1>Quản trị mạng</h1>
            <p className="lead">Mười tám bài lý thuyết ngắn, đi từ hạ tầng mạng tới ứng dụng. Mỗi bài có phần áp dụng trên hệ thống mô phỏng C02.</p>
            <Link className="btn" to={url}>
              {!next ? 'Ôn tập từ đầu' : theory.count ? `Học tiếp: ${target.nav}` : 'Bắt đầu học'}
              <ArrowRight size={20} />
            </Link>
            <Progress area="theory" />
          </div>
          <figure className="preview">
            <div className="fig">
              <Figure key={target.id} />
            </div>
            <figcaption>
              Hình trong bài {lessonNumber('theory', target.id)}, <Link to={url}>{target.title}</Link>
            </figcaption>
          </figure>
        </div>
        <CourseMap current={target.id} />
        <section className="system" aria-labelledby="he-thong">
          <header className="block-head">
            <h2 id="he-thong">Hệ thống C02</h2>
            <p>Chọn máy gửi, sau đó bấm vào thiết bị để xem vai trò và đường đi của gói tin.</p>
          </header>
          <NetworkMap />
        </section>
        <footer className="ft">Miền c02.lab.test được dùng cho mục đích mô phỏng và học tập.</footer>
      </main>
    </div>
  )
}
