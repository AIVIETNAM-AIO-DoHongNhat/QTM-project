import { RoundedBox } from '@react-three/drei'
import type { AclRule } from '../lib/acl'
import { Cross, Ground, Label, Mover, Packet, SceneCanvas, Slab, Wire, type V3 } from './kit'
import { usePalette } from './palette'

const GATE_X = [-2.6, 0.6, 3.8]
const EXIT_Z = 2.1

interface Props {
  rules: AclRule[]
  /** Vị trí dòng khớp, -1 là implicit deny. */
  hit: number
  action: 'permit' | 'deny'
}

export default function AclGates({ rules, hit, action }: Props) {
  const pal = usePalette()
  const stop = hit < 0 ? rules.length : hit
  const x = GATE_X[stop]
  const y = 0.85
  const path: V3[] =
    action === 'deny'
      ? [[-5.6, y, 0], [x - 0.75, y, 0]]
      : [[-5.6, y, 0], [x, y, 0], [x, y, EXIT_Z], [5.6, y, EXIT_Z]]

  return (
    <SceneCanvas span={[11.6, 8.4]} dir={[-0.8, 0.75, 1]} target={[0, 0.7, 0.8]} animated>
      <Ground y={-0.18} />
      <Slab at={[-0.4, 0, 0]} size={[11, 1.3]} />
      <Slab at={[1.4, 0, EXIT_Z]} size={[9.4, 0.9]} on={action === 'permit'} />
      <Wire points={path.map(([a, , c]) => [a, 0.14, c])} color={action === 'deny' ? pal.bad : pal.accent} width={6} />
      {GATE_X.map((gx, i) => {
        const on = i === stop
        const color = on ? (action === 'deny' ? pal.bad : pal.accent) : i < stop ? pal.accentSoft : pal.body
        const rule = rules[i]
        return (
          <group key={gx} position={[gx, 0.1, 0]}>
            {[-0.72, 0.72].map((z) => (
              <RoundedBox key={z} args={[0.24, 1.7, 0.24]} radius={0.05} position={[0, 0.85, z]} castShadow>
                <meshStandardMaterial color={color} />
              </RoundedBox>
            ))}
            <RoundedBox args={[0.3, 0.3, 1.75]} radius={0.05} position={[0, 1.78, 0]} castShadow>
              <meshStandardMaterial color={color} />
            </RoundedBox>
            <Label at={[0, 2.55, 0]} tone={on ? (action === 'deny' ? 'bad' : 'accent') : 'strong'} sub={rule ? rule.action : 'deny'}>
              {rule ? `Dòng ${i + 1}` : 'Implicit deny'}
            </Label>
          </group>
        )
      })}
      <Label at={[3.4, 0.1, EXIT_Z + 1]} tone={action === 'permit' ? 'accent' : 'plain'}>
        Được chuyển tiếp
      </Label>
      <Mover points={path} once={action === 'deny'} seconds={action === 'deny' ? 1.6 : 3}>
        <Packet />
      </Mover>
      {action === 'deny' && <Cross at={[x, 0.95, 0.15]} scale={0.9} />}
    </SceneCanvas>
  )
}
