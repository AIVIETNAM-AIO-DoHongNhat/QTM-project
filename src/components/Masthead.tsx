import type { ReactNode } from 'react'

interface MastheadProps {
  crumb: ReactNode
  title: string
  children: ReactNode
}

/** Giữ tên thiết bị như C02-FW01 trên một dòng. */
const unbroken = (title: string) => title.split(' ').flatMap((word, i) => [i > 0 && ' ', word.includes('-') ? <span key={i}>{word}</span> : word])

/** Phần mở đầu của mọi trang nội dung. */
export function Masthead({ crumb, title, children }: MastheadProps) {
  return (
    <header className="mast">
      <p className="crumb">{crumb}</p>
      <h1>{unbroken(title)}</h1>
      <p className="def">{children}</p>
    </header>
  )
}
