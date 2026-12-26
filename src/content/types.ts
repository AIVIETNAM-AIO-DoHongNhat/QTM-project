import type { ComponentType, ReactNode } from 'react'

export type Area = 'theory' | 'project'

interface TopicBase {
  id: string
  /** Tên ngắn trong menu. */
  nav: string
  title: string
  summary: ReactNode
  /** id của trang tương ứng ở khu còn lại. */
  related: string
  Figure: ComponentType
  caption: ReactNode
}

export interface Table {
  title: string
  head: string[]
  rows: ReactNode[][]
}

export interface TheoryTopic extends TopicBase {
  problem: ReactNode
  concept: ReactNode
  stepsTitle: string
  review: { question: string; answer: string }
  steps: ReactNode[]
  table: Table
  duties: ReactNode[]
  takeaway: string
}

export type DeviceTag = 'Router' | 'DC' | 'FS01' | 'SRV01' | 'Máy trạm'

export interface Check {
  /** Nơi chạy lệnh hoặc nơi thao tác. */
  device: DeviceTag
  commands: string[]
  purpose: ReactNode
}

export interface ProjectTopic extends TopicBase {
  facts: { term: string; detail: ReactNode }[]
  checks: Check[]
  /** Hình rộng cả trang thay vì chia hai cột. */
  wide?: boolean
  Extra?: ComponentType
}

export type Topic = TheoryTopic | ProjectTopic

export interface Group<T extends Topic = Topic> {
  label: string
  detail: string
  topics: T[]
}
