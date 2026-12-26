import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { areas, COMMANDS_ID, topicUrl } from '../content/registry'
import { CourseMap } from './CourseMap'
import { NetworkMap } from './NetworkMap'
import { useProgress } from './Progress'
import { SiteHeader } from './SiteHeader'
import { ArrowRight, BookOpen, HardDrives, TerminalWindow, TreeStructure } from './uiIcons'

export function HomePage() {
  const theory = useProgress('theory')
  const project = useProgress('project')
  const next = theory.topics.find((t) => !theory.isDone(t.id))
  const target = next ?? theory.topics[0]
  const network = useRef<HTMLDivElement>(null)
  const sections = [
    { ...areas.theory, icon: BookOpen, progress: theory, description: 'Từ hạ tầng mạng đến các dịch vụ ứng dụng qua sơ đồ tương tác.' },
    { ...areas.project, icon: HardDrives, progress: project, description: 'Thực hành cấu hình từng thiết bị trong hệ thống mô phỏng C02.' },
    { path: topicUrl('project', COMMANDS_ID), name: 'Bảng lệnh', icon: TerminalWindow, progress: null, description: 'Tra cứu và sao chép nhanh các lệnh kiểm tra theo thiết bị.' },
  ]

  useEffect(() => {
    document.title = 'Quản trị mạng'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="home">
      <SiteHeader />
      <main>
        <div className="banner">
          <div className="hero in">
            <div className="intro">
              <div className="eyebrow">Học liệu tương tác</div>
              <h1>Quản trị <span>mạng</span></h1>
              <p className="lead">Khám phá nguyên lý mạng qua sơ đồ tương tác và thực hành cấu hình trên hệ thống mô phỏng C02.</p>
              <div className="actions">
                <Link className="btn" to={topicUrl('theory', target.id)} title={target.title}>
                  {!next ? 'Ôn tập từ đầu' : theory.count ? 'Học tiếp' : 'Bắt đầu học'}
                  <ArrowRight size={20} weight="bold" />
                </Link>
                <button type="button" onClick={() => {
                  network.current?.focus({ preventScroll: true })
                  network.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
                }}>
                  <TreeStructure /> Sơ đồ C02
                </button>
              </div>
            </div>
            <img className="topology" src="./topology.svg" alt="" width="640" height="440" />
          </div>
        </div>
        <div className="in">
          <section className="study">
            <h2>Không gian học tập</h2>
            <div className="destinations">
              {sections.map(({ icon: Icon, progress, description, name, path }) => (
                <Link key={name} to={path} className="destination">
                  <div className="card-top">
                    <Icon size={32} />
                    <ArrowRight size={20} />
                  </div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  {progress ? (
                    <div className="meter">
                      <progress aria-label={name} value={progress.count} max={progress.topics.length} />
                      {progress.count}/{progress.topics.length} bài
                    </div>
                  ) : <div className="lookup">Tra cứu lệnh</div>}
                </Link>
              ))}
            </div>
          </section>
          <div ref={network} tabIndex={-1} className="network-section">
            <NetworkMap />
          </div>
          <CourseMap />
          <footer className="ft">Miền c02.lab.test được dùng cho mục đích mô phỏng và học tập.</footer>
        </div>
      </main>
    </div>
  )
}
