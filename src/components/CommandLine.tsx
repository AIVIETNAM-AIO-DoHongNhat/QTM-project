import { Check, CopySimple } from './uiIcons'
import { useEffect, useRef, useState } from 'react'

function CommandLine({ command }: { command: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'selected'>('ready')
  // Đếm số lần chép để bấm lại thì vệt chọn chạy lại từ đầu.
  const [copies, setCopies] = useState(0)
  const code = useRef<HTMLElement>(null)

  useEffect(() => {
    if (state === 'ready') return
    const timeout = window.setTimeout(() => setState('ready'), 2200)
    return () => window.clearTimeout(timeout)
  }, [state, copies])

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setState('copied')
      setCopies((n) => n + 1)
    } catch {
      if (!code.current) return
      const range = document.createRange()
      range.selectNodeContents(code.current)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      setState('selected')
    }
  }

  const status = state === 'selected' ? 'Hãy sao chép phần đã chọn' : state === 'copied' ? 'Đã sao chép' : ''
  return (
    <div className="command-line" data-state={state}>
      <code ref={code}>
        <span key={copies}>{command}</span>
      </code>
      <button type="button" title="Sao chép lệnh" aria-label={'Sao chép lệnh ' + command} onClick={copy}>
        <CopySimple size={18} className="copy-icon" />
        <Check size={18} weight="bold" className="done-icon" />
      </button>
      <span role="status">{status}</span>
    </div>
  )
}

/** Các lệnh chạy cùng một chỗ, gộp vào một khung. Mỗi dòng chép riêng được. */
export function CommandGroup({ commands }: { commands: string[] }) {
  return (
    <div className="command-group">
      {commands.map((c) => (
        <CommandLine key={c} command={c} />
      ))}
    </div>
  )
}
