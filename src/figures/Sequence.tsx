import { Glyph, RouterGlyph, type IconKind } from './icons'

export interface Arrow {
  from: number
  to: number
  text?: string
  sub?: string
}

interface Props {
  lanes: { kind: IconKind | 'router'; name: string }[]
  rows: Arrow[][]
  /** Khoảng dòng đang được giải thích. */
  current: number
}

/** Sơ đồ tuần tự: mỗi cột là một máy, mỗi dòng là một lượt trao đổi. */
export function Sequence({ lanes, rows, current }: Props) {
  const x = (i: number) => 70 + i * (420 / (lanes.length - 1))
  const height = 106 + rows.length * 76
  return (
    <svg className="seq" viewBox={`0 0 560 ${height}`} role="img" aria-label={`Trao đổi giữa ${lanes.map((l) => l.name).join(', ')}`}>
      {lanes.map((l, i) => (
        <g key={i}>
          {l.kind === 'router' ? <RouterGlyph x={x(i)} y={30} /> : <Glyph kind={l.kind} x={x(i)} y={2} />}
          <text className="h" x={x(i)} y="80" textAnchor="middle">
            {l.name}
          </text>
          <path className="lane" d={`M${x(i)} 92V${height - 4}`} />
        </g>
      ))}
      {rows.map((row, k) => {
        const y = 156 + k * 76
        return (
          <g key={k} className={k === current ? 'r cur' : k > current ? 'r next' : 'r'}>
            {row.map((m, j) => {
              const d = m.to > m.from ? 1 : -1
              const a = x(m.from) + d * 8
              const b = x(m.to) - d * 6
              return (
                <g key={j}>
                  <path d={`M${a} ${y}H${b - d * 10}`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <path d={`M${b} ${y}l${-d * 13} -7v14z`} fill="currentColor" />
                  {m.text && (
                    <text className={m.sub ? 'h' : ''} x={(a + b) / 2} y={y - (m.sub ? 34 : 12)} textAnchor="middle">
                      {m.text}
                    </text>
                  )}
                  {m.sub && (
                    <text className="n" x={(a + b) / 2} y={y - 12} textAnchor="middle">
                      {m.sub}
                    </text>
                  )}
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}
