import { createContext, useContext, type RefObject } from 'react'

export interface SceneView {
  /** Cảnh có đang nằm trong màn hình không. */
  visible: boolean
  zoom: number
  /** Tăng lên mỗi lần người dùng đặt lại góc nhìn. */
  reset: number
  /** Có cho kéo để xoay không. */
  rotatable: boolean
  /** Phần tử chứa nhãn. Phải cố định, vì drei gắn lại nhãn khi phần tử này đổi. */
  stage: RefObject<HTMLDivElement | null>
}

export const SceneViewContext = createContext<SceneView>({ visible: true, zoom: 1, reset: 0, rotatable: true, stage: { current: null } })
export const useSceneView = () => useContext(SceneViewContext)
