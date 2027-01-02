import type { ReactNode } from 'react'

export type IconKind = 'srv' | 'pc' | 'web' | 'usr' | 'grp' | 'dir' | 'disk' | 'doc' | 'fw'

type Position = { x: number; y: number; on?: boolean }

/**
 * Bộ hình thiết bị nét phẳng, cùng một độ dày. Bình thường là nét viền, đang chọn thì tô đặc.
 * Ba màu --rim (viền), --face (thân), --detail (chi tiết) đặt ở figures.css.
 */
function Equipment({ x, y, on, children }: Position & { children: ReactNode }) {
  return (
    <g className={on ? 'equipment on' : 'equipment'} transform={`translate(${x} ${y})`}>
      {children}
    </g>
  )
}

function Server() {
  return (
    <>
      {[2, 19, 36].map((top) => (
        <g key={top} transform={`translate(0 ${top})`}>
          <rect x="-29" width="58" height="14" rx="3" />
          <path className="mk" d="M-20 7h.1M-13 7h.1M6 7h15" />
        </g>
      ))}
    </>
  )
}

function Computer() {
  return (
    <>
      <path d="M0 40v10M-13 50h26" />
      <rect x="-30" y="2" width="60" height="38" rx="4" />
      <path className="mk" d="m-17 14 7 7-7 7M-3 28h13" />
    </>
  )
}

function Browser() {
  return (
    <>
      <rect x="-30" y="3" width="60" height="47" rx="4" />
      <path className="mk" d="M-30 15h60M-23 9h.1M-17 9h.1" />
      <g className="mk">
        <circle cy="32" r="11" />
        <ellipse cy="32" rx="4.6" ry="11" />
        <path d="M-11 32h22" />
      </g>
    </>
  )
}

function User() {
  return (
    <>
      <circle cy="14" r="10" />
      <path d="M-20 47v-2c0-9 8-15 20-15s20 6 20 15v2z" />
    </>
  )
}

function Group() {
  return (
    <>
      <circle cx="13" cy="15" r="8" />
      <path d="M2 46v-2c0-8 5-13 13-13s15 5 15 13v2z" />
      <circle cx="-9" cy="13" r="10" />
      <path d="M-29 47v-2c0-9 8-15 20-15s20 6 20 15v2z" />
    </>
  )
}

function Disk() {
  return (
    <>
      <rect x="-26" y="10" width="52" height="34" rx="5" />
      <path className="mk" d="M-26 31h52M-16 37.5h.1M4 37.5h13" />
    </>
  )
}

function Doc() {
  return (
    <>
      <path d="M-18 6q0-4 4-4H8l11 11v33q0 4-4 4h-29q-4 0-4-4z" />
      <path className="mk" d="M8 2v11h11M-9 24H10M-9 32H10M-9 40H3" />
    </>
  )
}

function Folder() {
  return (
    <>
      <path d="M-24 6q0-4 4-4h12l6 6h22q4 0 4 4v23q0 4-4 4h-40q-4 0-4-4z" />
      <path className="mk" d="M-24 17h48" />
    </>
  )
}

function Firewall() {
  return (
    <>
      <rect x="-29" y="5" width="58" height="42" rx="4" />
      <path className="mk" d="M-29 19h58M-29 33h58M-10 5v14M10 5v14M-19 19v14M0 19v14M19 19v14M-10 33v14M10 33v14" />
    </>
  )
}

const symbols = { srv: Server, pc: Computer, web: Browser, usr: User, grp: Group, dir: Folder, disk: Disk, doc: Doc, fw: Firewall }

export function Glyph({ kind, x = 0, y = 0, on }: { kind: IconKind; x?: number; y?: number; on?: boolean }) {
  const Symbol = symbols[kind]
  return (
    <Equipment x={x} y={y} on={on}>
      <Symbol />
    </Equipment>
  )
}

export function Icon({ kind, on }: { kind: IconKind; on?: boolean }) {
  return (
    <svg className="icon" viewBox="0 0 66 56" aria-hidden="true">
      <Glyph kind={kind} x={33} y={2} on={on} />
    </svg>
  )
}

/** Ký hiệu router quen thuộc trong sơ đồ mạng: hình trụ với bốn mũi tên. */
export function RouterGlyph(props: Position) {
  return (
    <Equipment {...props}>
      <path d="M-33-8V9a33 12 0 0 0 66 0V-8" />
      <ellipse cy="-8" rx="33" ry="12" />
      <path
        className="mk"
        d="M-23-8h13m-4-3 4 3-4 3M23-8H10m4-3-4 3 4 3M0-11v-6m-3 2.5L0-17l3 2.5M0-5v6m-3-2.5L0 1l3-2.5"
      />
    </Equipment>
  )
}

export function SwitchGlyph(props: Position) {
  return (
    <Equipment {...props}>
      <rect x="-42" y="-13" width="84" height="26" rx="4" />
      <path className="mk" d="M-32 4v-7h9v7zM-16 4v-7h9v7zM0 4v-7h9v7zM16 4v-7h9v7zM33 1h.1" />
    </Equipment>
  )
}
