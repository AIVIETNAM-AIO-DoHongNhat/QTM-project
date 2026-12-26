import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import { AreaLayout } from './components/AreaLayout'
import { CommandsPage } from './components/CommandsPage'
import { HomePage } from './components/HomePage'
import { TopicPage } from './components/TopicPage'
import { areas, COMMANDS_ID, findTopic, topicsOf, topicUrl } from './content/registry'
import type { Area } from './content/types'

function TopicRoute({ area }: { area: Area }) {
  const { id } = useParams()
  const topic = findTopic(area, id)
  // key đổi theo mục để hình tương tác luôn bắt đầu từ bước đầu tiên.
  return topic ? (
    <TopicPage key={topic.id} area={area} topic={topic} />
  ) : (
    <Navigate to={topicUrl(area, topicsOf(area)[0].id)} replace />
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path={areas.theory.path} element={<AreaLayout key="theory" area="theory" />}>
        <Route index element={<TopicRoute area="theory" />} />
        <Route path=":id" element={<TopicRoute area="theory" />} />
      </Route>
      <Route path={areas.project.path} element={<AreaLayout key="project" area="project" />}>
        <Route index element={<TopicRoute area="project" />} />
        <Route path={COMMANDS_ID} element={<CommandsPage />} />
        <Route path=":id" element={<TopicRoute area="project" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
