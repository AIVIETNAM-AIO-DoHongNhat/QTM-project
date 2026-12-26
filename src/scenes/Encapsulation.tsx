import { RoundedBox } from '@react-three/drei'
import { Ground, Label, SceneCanvas, Slab, Wire } from './kit'
import { usePalette } from './palette'

/** Mỗi tầng thêm phần đầu của mình vào khối dữ liệu nhận từ tầng trên. */
const levels = [
  { unit: 'Dữ liệu', parts: ['HTTP'] },
  { unit: 'Segment', parts: ['Port', 'HTTP'] },
  { unit: 'Packet', parts: ['IP', 'Port', 'HTTP'] },
  { unit: 'Frame', parts: ['MAC', 'IP', 'Port', 'HTTP'] },
]
const width = (part: string) => (part === 'HTTP' ? 1.9 : 1.05)
const RIGHT = 2.9

export default function Encapsulation({ active }: { active: number }) {
  const pal = usePalette()
  return (
    <SceneCanvas span={[10, 8.4]} dir={[0.1, 0.75, 1]} target={[0, 0.9, 0]}>
      <Ground y={-0.2} />
      {levels.map((l, i) => {
        const on = i === active
        const y = (3 - i) * 0.85
        const z = (i - 1.5) * 1.75
        let right = RIGHT
        const blocks = [...l.parts].reverse().map((part) => {
          const w = width(part)
          const x = right - w / 2
          right -= w + 0.06
          return { part, w, x }
        })
        return (
          <group key={l.unit} position={[0, y, z]}>
            <Slab at={[0, 0, 0]} size={[7.6, 1.35]} on={on} />
            {blocks.map(({ part, w, x }, k) => {
              const added = i > 0 && k === blocks.length - 1
              const color = on ? (added ? pal.accent : part === 'HTTP' ? pal.gold : pal.accentSoft) : pal.body
              return (
                <group key={part}>
                  <RoundedBox args={[w, 0.6, 0.85]} radius={0.06} position={[x, 0.42, 0]} castShadow>
                    <meshStandardMaterial color={color} roughness={0.55} />
                  </RoundedBox>
                  {on && (
                    <Label at={[x, 1.05, 0]} tone={added ? 'accent' : 'strong'}>
                      {part}
                    </Label>
                  )}
                </group>
              )
            })}
            <Label at={[-3.05, 0.35, 0.3]} tone={on ? 'accent' : 'plain'}>
              {l.unit}
            </Label>
            {i < 3 && <Wire points={[[RIGHT - 0.95, 0.1, 0.68], [RIGHT - 0.95, -0.75, 1.1]]} color={i < active ? pal.accent : undefined} width={4} />}
          </group>
        )
      })}
    </SceneCanvas>
  )
}
