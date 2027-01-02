import { RoundedBox } from '@react-three/drei'
import type { ReactNode } from 'react'
import { Ground, Label, SceneCanvas, useCompact, Wire, type V3 } from './kit'
import { usePalette } from './palette'

const hosts = [
  { name: 'Máy 2 (Hoàng)', ip: '192.168.100.12', runs: 'DC01', at: [-5.1, 0, -2.6] },
  { name: 'Máy 3 (Long)', ip: '192.168.100.13', runs: 'DC02', at: [-1.7, 0, -3.5] },
  { name: 'Máy 4 (Linh)', ip: '192.168.100.14', runs: 'SRV01', at: [1.7, 0, -3.5] },
  { name: 'Máy 5 (An Phú)', ip: '192.168.100.15', runs: 'FS01', at: [5.1, 0, -2.6] },
  { name: 'Máy 1 (Nhất)', ip: '192.168.100.11', runs: <>3 router, 2 máy trạm<br />FW01, ADM01</>, at: [0, 0, 3.4] },
] satisfies { name: string; ip: string; runs: ReactNode; at: V3 }[]

function Laptop({ at }: { at: V3 }) {
  const pal = usePalette()
  return (
    <group position={at}>
      <RoundedBox args={[2, 0.12, 1.3]} radius={0.05} position-y={0.06} castShadow receiveShadow>
        <meshStandardMaterial color={pal.body} />
      </RoundedBox>
      <mesh position={[0, 0.125, -0.12]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.7, 0.6]} />
        <meshStandardMaterial color={pal.bodyDark} />
      </mesh>
      <group position={[0, 0.1, -0.62]} rotation-x={-0.2}>
        <RoundedBox args={[2, 1.3, 0.09]} radius={0.04} position-y={0.65} castShadow>
          <meshStandardMaterial color={pal.accentSoft} />
        </RoundedBox>
        <mesh position={[0, 0.66, 0.05]}>
          <planeGeometry args={[1.82, 1.1]} />
          <meshBasicMaterial color={pal.accent} />
        </mesh>
      </group>
    </group>
  )
}

export default function C02Physical() {
  return (
    <SceneCanvas span={[14, 10.4]} dir={[0.1, 0.9, 1]} target={[0, 0.3, 0.2]}>
      <Hosts />
    </SceneCanvas>
  )
}

function Hosts() {
  const pal = usePalette()
  const compact = useCompact()
  return (
    <>
      <Ground />
      {hosts.map((h, i) => {
        const port = -0.72 + [0, 1, 3, 4, 2][i] * 0.36
        const front = h.at[2] > 0
        const z = front ? h.at[2] - 0.7 : h.at[2] + 0.7
        return (
          <group key={h.ip}>
            <Wire points={[[h.at[0], 0.06, z], [h.at[0], 0.06, front ? 1.2 : -0.95], [port, 0.06, front ? 1.2 : -0.95], [port, 0.06, 0]]} />
            <Laptop at={h.at} />
            <Label at={[h.at[0], 0.95, h.at[2] - 0.55]} tone="accent">
              {h.runs}
            </Label>
            <Label at={[h.at[0], 0, h.at[2] + 1.25]} sub={compact ? `.${h.ip.split('.')[3]}` : h.ip} tone="strong">
              {compact ? h.name.slice(0, 5) : h.name}
            </Label>
          </group>
        )
      })}
      <RoundedBox args={[2.5, 0.42, 0.95]} radius={0.07} position-y={0.21} castShadow>
        <meshStandardMaterial color={pal.router} />
      </RoundedBox>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[-0.72 + i * 0.36, 0.2, 0.48]}>
          <boxGeometry args={[0.24, 0.17, 0.02]} />
          <meshBasicMaterial color={pal.gold} />
        </mesh>
      ))}
      <Label at={[2.75, 0.3, 0.3]} tone="strong" sub={compact ? undefined : '5 port'}>
        {compact ? 'Switch' : 'Switch LS1005'}
      </Label>
    </>
  )
}
