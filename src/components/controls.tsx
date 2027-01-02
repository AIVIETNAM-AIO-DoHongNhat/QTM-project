import { Info, CheckCircle, XCircle } from './uiIcons'
import type { ReactNode } from 'react'

interface StepperProps {
  items: string[]
  value: number
  onChange: (i: number) => void
  /** Vẽ thành thanh các bước có thứ tự thay vì nhóm nút chọn. */
  numbered?: boolean
  label?: string
}

export function Stepper({ items, value, onChange, numbered, label = 'Chọn nội dung hình' }: StepperProps) {
  return (
    <div className={numbered ? 'btns stp' : 'btns'} role="group" aria-label={label}>
      {items.map((name, i) => (
        <button
          key={name}
          type="button"
          aria-pressed={i === value}
          className={numbered && i < value ? 'past' : undefined}
          onClick={() => onChange(i)}
        >
          {numbered && <i>{i + 1}</i>}
          {name}
        </button>
      ))}
    </div>
  )
}

export type Tone = 'info' | 'ok' | 'bad'
const marks = { info: Info, ok: CheckCircle, bad: XCircle }

export function Explain({ title, tone = 'info', children }: { title: ReactNode; tone?: Tone; children?: ReactNode }) {
  const Mark = marks[tone]
  return (
    <div className={`say ${tone}`} aria-live="polite">
      <Mark size={28} />
      <b>{title}</b>
      {children}
    </div>
  )
}

interface SelectProps<V extends string | number> {
  label: string
  value: V
  options: { value: V; label: string }[]
  onChange: (v: V) => void
}

export function Select<V extends string | number>({ label, value, options, onChange }: SelectProps<V>) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(options[e.target.selectedIndex].value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function DataTable({ head, rows, className }: { head: string[]; rows: ReactNode[][]; className?: string }) {
  return (
    <table className={className ?? (head.length === 2 ? 'two' : undefined)}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j} data-label={head[j]}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
