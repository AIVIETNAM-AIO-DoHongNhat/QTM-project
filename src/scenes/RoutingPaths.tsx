import { choosePath, samplePaths } from '../lib/routing'
import { Ground, Label, Mover, Packet, Router, SceneCanvas, Wire, type V3 } from './kit'
import { usePalette } from './palette'

const at: Record<string, V3> = { A: [-4.4, 0, 0], B: [0, 0, -2.4], C: [-2, 0, 2.3], E: [2, 0, 2.3], D: [4.4, 0, 0] }
const raise = (n: string, y: number): V3 => [at[n][0], y, at[n][2]]
const middle = (a: string, b: string): V3 => [(at[a][0] + at[b][0]) / 2, 0.45, (at[a][2] + at[b][2]) / 2]

export default function RoutingPaths({ protocol }: { protocol: 'rip' | 'ospf' }) {
  const pal = usePalette()
  const chosen = choosePath(samplePaths, protocol)
  return (
    <SceneCanvas span={[11.4, 7.4]} dir={[0.1, 0.95, 1]} target={[0, 0.2, 0]} animated>
      <Ground />
      {samplePaths.map((p) => {
        const on = p === chosen
        return (
          <group key={p.nodes.join()}>
            <Wire points={p.nodes.map((n) => raise(n, 0.12))} color={on ? pal.accent : undefined} width={on ? 8 : 3} />
            {p.links.map((mbps, i) => (
              <Label key={i} at={middle(p.nodes[i], p.nodes[i + 1])} sub={`${mbps} Mbps`} />
            ))}
          </group>
        )
      })}
      {Object.keys(at).map((n) => (
        <group key={n}>
          <Router at={at[n]} on={chosen.nodes.includes(n)} />
          <Label at={raise(n, 1.1)} tone={chosen.nodes.includes(n) ? 'accent' : 'strong'}>
            {n}
          </Label>
        </group>
      ))}
      <Mover points={chosen.nodes.map((n) => raise(n, 0.95))} seconds={2.8}>
        <Packet />
      </Mover>
    </SceneCanvas>
  )
}
