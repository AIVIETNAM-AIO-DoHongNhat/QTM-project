import { arc, Computer, Ground, Label, Mover, Packet, SceneCanvas, Server, Slab, Wire, type V3 } from './kit'
import { usePalette } from './palette'

const PC: V3 = [-3.6, 0, 1.6]
const KDC: V3 = [0, 0, -2.4]
const SERVER: V3 = [3.6, 0, 1.6]
const top = ([x, , z]: V3): V3 => [x, 1.3, z]

/** Đường đi và về lệch nhau để không chồng lên nhau. */
const toKdc = arc(top(PC), top(KDC), 0.5, [-0.9, 0, -0.7])
const fromKdc = arc(top(KDC), top(PC), 0.1, [0.8, 0, 0.7])
const toServer = arc(top(PC), top(SERVER), 0.7, [0, 0, 0.6])

const steps = [
  [{ path: toKdc, text: 'yêu cầu xác thực' }, { path: fromKdc, text: 'TGT' }],
  [{ path: toKdc, text: 'gửi TGT' }, { path: fromKdc, text: 'service ticket' }],
  [{ path: toServer, text: 'gửi service ticket' }],
]

export default function KerberosTickets({ step }: { step: number }) {
  const pal = usePalette()
  const moves = steps[step]
  return (
    <SceneCanvas span={[11, 8.2]} dir={[0, 0.75, 1]} target={[0, 0.8, 0]} animated>
      <Ground y={-0.18} />
      <Slab at={PC} size={[2.4, 1.9]} on={step >= 0} />
      <Slab at={KDC} size={[2.4, 1.9]} on={step < 2} />
      <Slab at={SERVER} size={[2.4, 1.9]} on={step === 2} />
      <Computer at={[PC[0], 0.1, PC[2]]} on />
      <Server at={[KDC[0], 0.1, KDC[2]]} on={step < 2} />
      <Server at={[SERVER[0], 0.1, SERVER[2]]} on={step === 2} />
      <Label at={[PC[0], 0, PC[2] + 1.4]} tone="strong">Máy trạm</Label>
      <Label at={[KDC[0], 2.1, KDC[2]]} tone="strong" sub="chạy trên DC">KDC</Label>
      <Label at={[SERVER[0], 0, SERVER[2] + 1.4]} tone="strong">Máy chủ</Label>
      {moves.map(({ path, text }, i) => (
        <group key={text}>
          <Wire points={path} color={i ? pal.gold : pal.accent} width={5} />
          <Label at={path[12]} tone={i ? 'gold' : 'accent'}>
            {text}
          </Label>
        </group>
      ))}
      <Mover points={moves.flatMap((m) => m.path)} seconds={moves.length * 1.9}>
        <Packet />
      </Mover>
    </SceneCanvas>
  )
}
