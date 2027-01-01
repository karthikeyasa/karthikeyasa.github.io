import { useCallback, useState } from 'react'

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }
  try {
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null
    if (!gl) return false
    const ext = gl.getExtension('WEBGL_lose_context')
    ext?.loseContext()
    return true
  } catch {
    return false
  }
}

export function useWebGLSupport() {
  // Start optimistic without synchronously initializing a GPU/SwiftShader context during first paint.
  // Call checkSupport() lazily when ready to mount the 3D scene.
  const [supported, setSupported] = useState<boolean>(true)

  const checkSupport = useCallback(() => {
    const ok = detectWebGLSupport()
    setSupported(ok)
    return ok
  }, [])

  return { supported, setSupported, checkSupport }
}
