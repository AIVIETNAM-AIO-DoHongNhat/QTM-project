import { RoundedBox } from '@react-three/drei'
import { clickable, Cross, Ground, Label, SceneCanvas, Slab } from './kit'
import { usePalette } from './palette'

interface Props {
  /** Nội dung từng ổ từ trên xuống, P là parity. */
  disks: string[][]
  failed: boolean[]
  onToggle: (i: number) => void
}

export default function DiskArray({ disks, failed, onToggle }: Props) {
  const pal = usePalette()
  const rows = disks[0].length
  const gap = 2
  // Dãy dài nhìn nghiêng lấn ra mép phải nên cần chừa lề rộng hơn.
  const margin = disks.length > 3 ? 5 : 1.4
  return (
    <SceneCanvas span={[Math.max(7, disks.length * gap + margin), rows * 0.72 + 3.2]} dir={[0.35, 0.42, 1]} target={[0, rows * 0.36 + 0.3, 0]}>
      <Ground y={-0.18} />
      <Slab at={[0, 0, 0]} size={[disks.length * gap + 0.6, 2.2]} />
      {disks.map((blocks, i) => {
        const bad = failed[i]
        const height = rows * 0.72
        return (
          <group key={i} position={[(i - (disks.length - 1) / 2) * gap, 0.1, 0]} {...clickable(() => onToggle(i))}>
            {blocks.map((b, j) => {
              const y = (rows - 1 - j) * 0.72 + 0.38
              return (
                <group key={j} position-y={y}>
                  <RoundedBox args={[1.5, 0.62, 1.5]} radius={0.09} castShadow receiveShadow>
                    <meshStandardMaterial color={bad ? pal.body : b === 'P' ? pal.gold : pal.accent} transparent={bad} opacity={bad ? 0.45 : 1} roughness={0.5} />
                  </RoundedBox>
                  <Label at={[0, 0, 0.8]} tone={bad ? 'plain' : b === 'P' ? 'gold' : 'accent'}>
                    {b}
                  </Label>
                </group>
              )
            })}
            <mesh position={[0.55, height + 0.14, 0.55]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshBasicMaterial color={bad ? pal.bad : pal.good} />
            </mesh>
            {bad && <Cross at={[0, height / 2, 0.95]} scale={1.25} />}
            <Label at={[0, height + 0.5, 0]} tone={bad ? 'bad' : 'strong'}>
              Ổ {i + 1}
            </Label>
          </group>
        )
      })}
    </SceneCanvas>
  )
}
