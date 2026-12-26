import { RoundedBox } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Group } from 'three'
import { calm, clickable, Ground, Label, SceneCanvas } from './kit'
import { usePalette } from './palette'

const layers = [
  { n: 1, name: 'Hạ tầng mạng', to: '/ly-thuyet/subnet' },
  { n: 2, name: 'Dịch vụ mạng', to: '/ly-thuyet/dhcp' },
  { n: 3, name: 'Tài khoản và chính sách', to: '/ly-thuyet/active-directory' },
  { n: 4, name: 'Dữ liệu và ứng dụng', to: '/ly-thuyet/raid' },
]

function Layer({ index, on, onHover, onOpen }: { index: number; on: boolean; onHover: (h: boolean) => void; onOpen: () => void }) {
  const pal = usePalette()
  const ref = useRef<Group>(null)
  const invalidate = useThree((s) => s.invalidate)
  const colors = [pal.accentDark, pal.accent, pal.accentSoft, pal.body]
  const goal = on ? 0.9 : 0

  useFrame((_, delta) => {
    const g = ref.current
    if (!g) return
    const gap = goal - g.position.x
    if (Math.abs(gap) < 0.002) return
    g.position.x += calm() ? gap : gap * Math.min(1, delta * 9)
    invalidate()
  })

  const { onClick, onPointerOver, onPointerOut } = clickable(onOpen)
  return (
    <group position-y={index * 0.95}>
      <group
        ref={ref}
        onClick={onClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          onPointerOver()
          onHover(true)
        }}
        onPointerOut={() => {
          onPointerOut()
          onHover(false)
        }}
      >
        <RoundedBox args={[4.4, 0.5, 4.4]} radius={0.12} castShadow receiveShadow>
          <meshStandardMaterial color={colors[index]} roughness={0.55} />
        </RoundedBox>
        <Label at={[2.2, 0, 2.2]} tone={on ? 'accent' : 'strong'} sub={layers[index].name}>
          Lớp {layers[index].n}
        </Label>
      </group>
    </group>
  )
}

export default function LayerStack() {
  const navigate = useNavigate()
  const [hover, setHover] = useState<number | null>(null)
  return (
    <SceneCanvas span={[8.4, 7.2]} dir={[0.8, 0.6, 1]} target={[0.2, 1.3, 0]}>
      <Ground y={-0.27} />
      {layers.map((l, i) => (
        <Layer key={l.n} index={i} on={hover === i} onHover={(h) => setHover((v) => (h ? i : v === i ? null : v))} onOpen={() => navigate(l.to)} />
      ))}
    </SceneCanvas>
  )
}
