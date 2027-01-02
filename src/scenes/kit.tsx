import { Html, Line, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { CatmullRomCurve3, Vector3, type Group } from 'three'
import { useSceneView } from '../components/sceneContext'
import { usePalette } from './palette'

export type V3 = [number, number, number]

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- khung vẽ và camera ---------- */

const FOV = 28

interface CanvasProps {
  children: ReactNode
  /** Hướng nhìn, tính từ tâm cảnh ra camera. */
  dir?: V3
  target?: V3
  /** Bề rộng và chiều cao cần lọt khung, đo trên mặt phẳng nhìn. */
  span: [number, number]
  /** Cảnh có chuyển động liên tục không. Cảnh tĩnh chỉ vẽ khi có thay đổi. */
  animated?: boolean
}

function CameraRig({ dir, target, span }: Required<Pick<CanvasProps, 'dir' | 'target' | 'span'>>) {
  const { zoom, reset, rotatable } = useSceneView()
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const invalidate = useThree((s) => s.invalidate)
  const applied = useRef(-1)
  const [w, h] = span
  const [dx, dy, dz] = dir
  const [tx, ty, tz] = target

  useEffect(() => {
    const centre = new Vector3(tx, ty, tz)
    const tan = Math.tan((FOV * Math.PI) / 360)
    const distance = Math.max(h / 2 / tan, w / 2 / (tan * (size.width / size.height))) / zoom
    // Phóng to giữ nguyên góc đang xoay, chỉ đặt lại mới về hướng ban đầu.
    const direction = applied.current === reset ? camera.position.clone().sub(centre) : new Vector3(dx, dy, dz)
    applied.current = reset
    camera.position.copy(centre).addScaledVector(direction.normalize(), distance)
    camera.lookAt(centre)
    invalidate()
  }, [camera, size, zoom, reset, invalidate, w, h, dx, dy, dz, tx, ty, tz])

  return rotatable ? (
    <OrbitControls target={target} enableZoom={false} enablePan={false} enableDamping={false} minPolarAngle={0.25} maxPolarAngle={1.45} />
  ) : null
}

/** Vẽ lại một lần khi đổi màu hoặc khi cảnh trở lại màn hình. */
function Refresh({ on }: { on: unknown }) {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => invalidate(), [on, invalidate])
  return null
}

export function SceneCanvas({ children, dir = [0.55, 0.75, 1], target = [0, 0, 0], span, animated }: CanvasProps) {
  const { visible } = useSceneView()
  const pal = usePalette()
  return (
    <Canvas flat dpr={[1, 1.75]} shadows="percentage" camera={{ fov: FOV, near: 0.1, far: 200 }} frameloop={!visible ? 'never' : animated && !calm() ? 'always' : 'demand'}>
      <ambientLight intensity={1.5} />
      <directionalLight
        position={[6, 12, 7]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      <directionalLight position={[-7, 5, -4]} intensity={0.5} />
      <CameraRig dir={dir} target={target} span={span} />
      <Refresh on={`${visible}${pal.accent}`} />
      {children}
    </Canvas>
  )
}

/** Mặt sàn trong suốt chỉ nhận bóng. */
export function Ground({ y = 0 }: { y?: number }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={y} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <shadowMaterial opacity={0.13} />
    </mesh>
  )
}

/* ---------- nhãn ---------- */

/** Khung vẽ hẹp như điện thoại, chỉ đủ chỗ cho nhãn ngắn. */
export const useCompact = () => useThree((s) => s.size.width < 480)

export type LabelTone = 'plain' | 'strong' | 'accent' | 'bad' | 'gold'

export function Label({ at, children, sub, tone = 'plain' }: { at: V3; children?: ReactNode; sub?: ReactNode; tone?: LabelTone }) {
  const { stage } = useSceneView()
  return (
    <Html position={at} center portal={stage as RefObject<HTMLElement>} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
      <div className={`lbl ${tone}`} aria-hidden="true">
        {children && <b>{children}</b>}
        {sub && <span>{sub}</span>}
      </div>
    </Html>
  )
}

/* ---------- thiết bị ---------- */

export function Slab({ at, size, on }: { at: V3; size: [number, number]; on?: boolean }) {
  const pal = usePalette()
  return (
    <group position={at}>
      <RoundedBox args={[size[0], 0.16, size[1]]} radius={0.07} position-y={0.02} receiveShadow castShadow>
        <meshStandardMaterial color={pal.slab} roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[size[0] + 0.12, 0.12, size[1] + 0.12]} radius={0.05} position-y={-0.08}>
        <meshStandardMaterial color={on ? pal.accentSoft : pal.slabEdge} roughness={0.9} />
      </RoundedBox>
    </group>
  )
}

const SERVER_UNITS = [0, 1, 2, 3]

export function Server({ at, on, scale = 1 }: { at: V3; on?: boolean; scale?: number }) {
  const pal = usePalette()
  return (
    <group position={at} scale={scale}>
      {SERVER_UNITS.map((i) => (
        <group key={i} position-y={0.16 + i * 0.31}>
          <RoundedBox args={[0.92, 0.26, 0.92]} radius={0.05} castShadow receiveShadow>
            <meshStandardMaterial color={on ? pal.accent : pal.body} roughness={0.55} />
          </RoundedBox>
          <mesh position={[-0.3, 0, 0.465]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color={on ? pal.gold : pal.bodyDark} />
          </mesh>
          <mesh position={[0.14, 0, 0.465]}>
            <boxGeometry args={[0.42, 0.045, 0.02]} />
            <meshBasicMaterial color={on ? '#ffffff' : pal.bodyDark} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function Router({ at, on }: { at: V3; on?: boolean }) {
  const pal = usePalette()
  return (
    <group position={at}>
      <mesh position-y={0.24} castShadow receiveShadow>
        <cylinderGeometry args={[0.66, 0.66, 0.46, 40]} />
        <meshStandardMaterial color={on ? pal.accent : pal.router} roughness={0.5} />
      </mesh>
      <mesh position-y={0.49}>
        <cylinderGeometry args={[0.66, 0.66, 0.05, 40]} />
        <meshStandardMaterial color={on ? pal.accentSoft : pal.routerTop} roughness={0.6} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation-y={(i * Math.PI) / 2} position-y={0.53}>
          <mesh position-x={0.24}>
            <boxGeometry args={[0.24, 0.02, 0.05]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position-x={0.42} rotation-z={-Math.PI / 2}>
            <coneGeometry args={[0.08, 0.14, 3]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

const BRICK_ROWS = [
  [-0.47, 0, 0.47],
  [-0.59, -0.235, 0.235, 0.59],
  [-0.47, 0, 0.47],
]

/** Tường lửa, vẽ thành bức tường ba hàng gạch. */
export function Firewall({ at, on }: { at: V3; on?: boolean }) {
  const pal = usePalette()
  return (
    <group position={at}>
      <mesh position-y={0.36}>
        <boxGeometry args={[1.38, 0.68, 0.24]} />
        <meshStandardMaterial color={on ? pal.accentSoft : pal.routerTop} roughness={0.8} />
      </mesh>
      {BRICK_ROWS.map((row, r) =>
        row.map((x) => (
          <mesh key={`${r}${x}`} position={[x, 0.13 + r * 0.23, 0]} castShadow receiveShadow>
            <boxGeometry args={[Math.abs(x) > 0.5 ? 0.2 : 0.43, 0.19, 0.34]} />
            <meshStandardMaterial color={on ? pal.accent : pal.router} roughness={0.6} />
          </mesh>
        )),
      )}
    </group>
  )
}

export function Computer({ at, on }: { at: V3; on?: boolean }) {
  const pal = usePalette()
  return (
    <group position={at}>
      <mesh position-y={0.04} castShadow>
        <boxGeometry args={[0.7, 0.07, 0.42]} />
        <meshStandardMaterial color={pal.bodyDark} />
      </mesh>
      <mesh position-y={0.26}>
        <boxGeometry args={[0.12, 0.4, 0.1]} />
        <meshStandardMaterial color={pal.bodyDark} />
      </mesh>
      <RoundedBox args={[1.42, 0.92, 0.11]} radius={0.05} position-y={0.86} castShadow>
        <meshStandardMaterial color={on ? pal.accent : pal.body} roughness={0.55} />
      </RoundedBox>
      <mesh position={[0, 0.86, 0.062]}>
        <planeGeometry args={[1.24, 0.75]} />
        <meshBasicMaterial color={on ? pal.accentDark : pal.screen} />
      </mesh>
      {[0.5, 0.78, 0.36].map((w, i) => (
        <mesh key={i} position={[-0.48 + w / 2, 1.04 - i * 0.18, 0.07]}>
          <planeGeometry args={[w, 0.055]} />
          <meshBasicMaterial color={on ? '#ffffff' : pal.accentSoft} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- dây và gói tin ---------- */

export function Wire({ points, color, width = 3, dashed }: { points: V3[]; color?: string; width?: number; dashed?: boolean }) {
  const pal = usePalette()
  return <Line points={points} color={color ?? pal.wire} lineWidth={width} dashed={dashed} dashSize={0.16} gapSize={0.14} />
}

export function Packet({ color }: { color?: string }) {
  const pal = usePalette()
  return (
    <group>
      <RoundedBox args={[0.5, 0.32, 0.12]} radius={0.04} castShadow>
        <meshStandardMaterial color={color ?? pal.gold} roughness={0.5} />
      </RoundedBox>
      <Line points={[[-0.2, 0.1, 0.07], [0, -0.03, 0.07], [0.2, 0.1, 0.07]]} color="#7a5200" lineWidth={2} />
    </group>
  )
}

interface MoverProps {
  points: V3[]
  children: ReactNode
  /** Số giây đi hết đường. */
  seconds?: number
  /** Đi một lượt rồi dừng ở cuối, thay vì lặp lại. */
  once?: boolean
  /** Vị trí đứng yên khi người dùng bật giảm chuyển động. */
  rest?: number
}

/** Đưa vật chạy dọc một đường gấp khúc với tốc độ đều theo chiều dài. */
export function Mover({ points, children, seconds = 2.6, once, rest = 0.45 }: MoverProps) {
  const ref = useRef<Group>(null)
  const time = useRef(0)
  const key = points.flat().join()
  const at = useMemo(() => {
    const p = points.map((q) => new Vector3(...q))
    const lengths = p.slice(1).map((q, i) => q.distanceTo(p[i]))
    const total = lengths.reduce((a, b) => a + b, 0)
    return (u: number, out: Vector3) => {
      let left = u * total
      for (let i = 0; i < lengths.length; i++) {
        if (left <= lengths[i] || i === lengths.length - 1) return out.lerpVectors(p[i], p[i + 1], lengths[i] ? Math.min(1, left / lengths[i]) : 0)
        left -= lengths[i]
      }
      return out.copy(p[0])
    }
    // key thay cho points vì mảng được tạo mới ở mỗi lần render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useEffect(() => {
    time.current = 0
    if (ref.current) at(calm() ? (once ? 1 : rest) : 0, ref.current.position)
  }, [at, once, rest])

  useFrame((_, delta) => {
    if (!ref.current || calm()) return
    // Chặn bước nhảy lớn sau khi tab bị ẩn.
    time.current += Math.min(delta, 0.05) / seconds
    const u = once ? Math.min(1, time.current) : Math.min(1, time.current % 1.25)
    at(u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, ref.current.position)
  })
  return <group ref={ref}>{children}</group>
}

/** Các điểm trên một cung nối hai điểm, cong lên và lệch ngang. */
export function arc(a: V3, b: V3, lift: number, side: V3 = [0, 0, 0]): V3[] {
  const mid: V3 = [(a[0] + b[0]) / 2 + side[0], Math.max(a[1], b[1]) + lift + side[1], (a[2] + b[2]) / 2 + side[2]]
  return new CatmullRomCurve3([a, mid, b].map((p) => new Vector3(...p))).getPoints(24).map((p) => p.toArray() as V3)
}

export function Cross({ at, scale = 1 }: { at: V3; scale?: number }) {
  const pal = usePalette()
  return (
    <group position={at} scale={scale}>
      {[1, -1].map((s) => (
        <mesh key={s} rotation-z={(s * Math.PI) / 4} castShadow>
          <boxGeometry args={[0.95, 0.2, 0.2]} />
          <meshStandardMaterial color={pal.bad} />
        </mesh>
      ))}
    </group>
  )
}

/** Gắn thao tác bấm cho một nhóm vật, đổi con trỏ khi rê chuột. */
export function clickable(onClick: () => void) {
  const cursor = (v: string) => () => void (document.body.style.cursor = v)
  return {
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation()
      // Kéo để xoay không tính là bấm.
      if (e.delta < 6) onClick()
    },
    onPointerOver: cursor('pointer'),
    onPointerOut: cursor(''),
  }
}
