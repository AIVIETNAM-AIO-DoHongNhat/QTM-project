import { Check, CopySimple } from './uiIcons'
import { useEffect, useRef, useState } from 'react'

export function CommandLine({ command }: { command: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'selected'>('ready')
  const code = useRef<HTMLElement>(null)

  useEffect(() => {
    if (state === 'ready') return
    const timeout = window.setTimeout(() => setState('ready'), 2200)
    return () => window.clearTimeout(timeout)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setState('copied')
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
    <div className="command-line">
      <code ref={code}>{command}</code>
      <button type="button" title="Sao chép lệnh" aria-label={'Sao chép lệnh ' + command} onClick={copy}>
        {state === 'copied' ? <Check size={16} /> : <CopySimple size={16} />}
      </button>
      <span role="status">{status}</span>
    </div>
  )
}
