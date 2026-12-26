import { Component, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import type { ComponentType, CSSProperties, ReactNode } from 'react'
import { Plus, Minus, ArrowCounterClockwise } from './uiIcons'
import { SceneViewContext } from './sceneContext'

/** Tải three.js riêng, chỉ khi trang có cảnh 3D. */
export const lazyScene = <P extends object>(load: () => Promise<{ default: ComponentType<P> }>) => lazy(load)

let webgl: boolean | undefined
function hasWebgl() {
  if (webgl === undefined) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2')
      webgl = !!gl
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      webgl = false
    }
  }
  return webgl
}

const Fallback = () => (
  <p className="scene-note">
    Trình duyệt này không hiển thị được mô hình 3D. Các nút chọn và lời giải thích bên dưới vẫn dùng bình thường.
  </p>
)

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children
  }
}

interface Props {
  /** Mô tả cảnh cho trình đọc màn hình. */
  label: string
  height?: number
  /** Không vẽ nền riêng, dùng ở trang chủ. */
  bare?: boolean
  children: ReactNode
}

const MIN_ZOOM = 0.7
const MAX_ZOOM = 2.2

export function Scene3D({ label, height = 380, bare, children }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [reset, setReset] = useState(0)
  const touch = useMemo(() => matchMedia('(pointer: coarse)').matches, [])
  // Trên cảm ứng, vuốt mặc định là cuộn trang nên phải bật xoay riêng.
  const [rotating, setRotating] = useState(!touch)
  const ok = hasWebgl()

  useEffect(() => {
    if (!box.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '80px' })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])

  const view = useMemo(() => ({ visible, zoom, reset, rotatable: rotating, stage }), [visible, zoom, reset, rotating])
  const step = (k: number) => setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z * k)))

  return (
    <div
      className={`scene${bare ? ' bare' : ''}${rotating ? '' : ' locked'}`}
      ref={box}
      style={{ '--h': `${height}px` } as CSSProperties}
    >
      {ok ? (
        <>
          <SceneBoundary>
            <SceneViewContext.Provider value={view}>
              <div className="scene-stage" ref={stage} role="img" aria-label={label}>
                <Suspense fallback={<p className="scene-note">Đang tải mô hình 3D</p>}>{children}</Suspense>
              </div>
            </SceneViewContext.Provider>
          </SceneBoundary>
          <div className="scene-tools">
            {touch && (
              <button type="button" className="wide" aria-pressed={rotating} onClick={() => setRotating(!rotating)}>
                {rotating ? 'Xong' : 'Xoay mô hình'}
              </button>
            )}
            <button type="button" aria-label="Phóng to" onClick={() => step(1.25)}>
              <Plus size={18} />
            </button>
            <button type="button" aria-label="Thu nhỏ" onClick={() => step(0.8)}>
              <Minus size={18} />
            </button>
            <button
              type="button"
              className="wide"
              onClick={() => {
                setZoom(1)
                setReset((r) => r + 1)
              }}
            >
              <ArrowCounterClockwise size={17} /> Đặt lại
            </button>
          </div>
        </>
      ) : (
        <Fallback />
      )}
    </div>
  )
}
