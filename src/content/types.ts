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
  visuals?: Visual[]
}

/** Các phần của một bài lý thuyết, theo đúng thứ tự trên trang. */
export type TheoryPart = 'van-de' | 'khai-niem' | 'nguyen-ly' | 'mo-rong'

/** Hình minh họa tĩnh, đặt ngay trong phần mà nó giải thích. */
export interface Visual {
  at: TheoryPart | 'thong-so'
  Body: ComponentType
  caption: string
}

/**
 * Bài lý thuyết đi theo một mạch: vấn đề đặt ra, khái niệm, nguyên lý hoạt động, ghi nhớ.
 * `summary` là định nghĩa. Mỗi phần có tối đa một hình. Giới hạn độ dài kiểm tra trong registry.test.ts.
 */
export interface TheoryTopic extends TopicBase {
  problem: string
  /** Thuật ngữ cần nhớ, mỗi thuật ngữ giải thích trong một, hai câu ngắn. */
  terms: { term: string; text: ReactNode }[]
  principle: {
    /** Một câu nêu ý chung trước khi đi vào từng bước. */
    lead: string
    steps: { name: string; text: string }[]
  }
  /** Bảng tra cứu, chỉ khai báo khi bài cần. */
  more?: { title: string; head: string[]; rows: ReactNode[][] }
  /** Phần chứa hình tương tác. Mặc định là nguyên lý hoạt động. */
  figureAt?: TheoryPart
  takeaway: string
  review: { question: string; answer: string }
}

export type DeviceTag = 'Router' | 'DC' | 'FS01' | 'SRV01' | 'ADM01' | 'Máy trạm'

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
