import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Theme } from '../hooks/useTheme'

interface HeroScene3DProps {
  theme: Theme
  isMobile: boolean
  scrollProgress: number
  pointer: { x: number; y: number }
  monogram: string
  onContextLost?: () => void
}

function createRoundedPlateGeometry(size: number, radius: number, depth: number): THREE.ExtrudeGeometry {
  const half = size / 2
  const shape = new THREE.Shape()
  shape.moveTo(-half + radius, -half)
  shape.lineTo(half - radius, -half)
  shape.quadraticCurveTo(half, -half, half, -half + radius)
  shape.lineTo(half, half - radius)
  shape.quadraticCurveTo(half, half, half - radius, half)
  shape.lineTo(-half + radius, half)
  shape.quadraticCurveTo(-half, half, -half, half - radius)
  shape.lineTo(-half, -half + radius)
  shape.quadraticCurveTo(-half, -half, -half + radius, -half)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
    curveSegments: 8,
  })
  geo.center()
  return geo
}

function createMonogramTexture(monogram: string, isDark: boolean): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.clearRect(0, 0, size, size)

  const bgGrad = ctx.createLinearGradient(0, 0, size, size)
  if (isDark) {
    bgGrad.addColorStop(0, '#0f1b38')
    bgGrad.addColorStop(1, '#091125')
  } else {
    bgGrad.addColorStop(0, '#ffffff')
    bgGrad.addColorStop(1, '#e9effc')
  }
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, size, size)

  const glow1 = ctx.createRadialGradient(90, 90, 10, 90, 90, 260)
  glow1.addColorStop(0, isDark ? 'rgba(34, 211, 238, 0.25)' : 'rgba(8, 145, 178, 0.16)')
  glow1.addColorStop(1, 'rgba(34, 211, 238, 0)')
  ctx.fillStyle = glow1
  ctx.fillRect(0, 0, size, size)

  const glow2 = ctx.createRadialGradient(420, 420, 10, 420, 420, 270)
  glow2.addColorStop(0, isDark ? 'rgba(139, 92, 246, 0.28)' : 'rgba(109, 40, 217, 0.15)')
  glow2.addColorStop(1, 'rgba(139, 92, 246, 0)')
  ctx.fillStyle = glow2
  ctx.fillRect(0, 0, size, size)

  const frameGrad = ctx.createLinearGradient(44, 44, size - 44, size - 44)
  frameGrad.addColorStop(0, isDark ? 'rgba(34, 211, 238, 0.55)' : 'rgba(8, 145, 178, 0.45)')
  frameGrad.addColorStop(1, isDark ? 'rgba(167, 139, 250, 0.55)' : 'rgba(109, 40, 217, 0.45)')
  ctx.strokeStyle = frameGrad
  ctx.lineWidth = 4
  const pad = 42
  const r = 42
  ctx.beginPath()
  ctx.moveTo(pad + r, pad)
  ctx.lineTo(size - pad - r, pad)
  ctx.quadraticCurveTo(size - pad, pad, size - pad, pad + r)
  ctx.lineTo(size - pad, size - pad - r)
  ctx.quadraticCurveTo(size - pad, size - pad, size - pad - r, size - pad)
  ctx.lineTo(pad + r, size - pad)
  ctx.quadraticCurveTo(pad, size - pad, pad, size - pad - r)
  ctx.lineTo(pad, pad + r)
  ctx.quadraticCurveTo(pad, pad, pad + r, pad)
  ctx.closePath()
  ctx.stroke()

  const textGrad = ctx.createLinearGradient(100, 170, 412, 340)
  if (isDark) {
    textGrad.addColorStop(0, '#eef5ff')
    textGrad.addColorStop(0.55, '#a5f3fc')
    textGrad.addColorStop(1, '#c4b5fd')
  } else {
    textGrad.addColorStop(0, '#0b1426')
    textGrad.addColorStop(0.55, '#0e7490')
    textGrad.addColorStop(1, '#6d28d9')
  }

  ctx.fillStyle = textGrad
  ctx.font = '800 158px "Space Grotesk", system-ui, -apple-system, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(monogram, size / 2, size / 2 + 6)

  ctx.fillStyle = isDark ? 'rgba(186, 204, 234, 0.8)' : 'rgba(30, 41, 59, 0.78)'
  ctx.font = '600 22px "JetBrains Mono", ui-monospace, monospace'
  ctx.fillText('CSE · WEB · APIs', size / 2, size - 96)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function SceneRig({
  theme,
  isMobile,
  scrollProgress,
  pointer,
  monogram,
}: Omit<HeroScene3DProps, 'onContextLost'>) {
  const isDark = theme === 'dark'
  const rootRef = useRef<THREE.Group>(null)
  const slabRef = useRef<THREE.Group>(null)
  const orbitRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const outerRingRef = useRef<THREE.Mesh>(null)
  const shape1Ref = useRef<THREE.Mesh>(null)
  const shape2Ref = useRef<THREE.Mesh>(null)
  const shape3Ref = useRef<THREE.Mesh>(null)

  const texture = useMemo(() => createMonogramTexture(monogram, isDark), [monogram, isDark])
  const plateGeometry = useMemo(() => createRoundedPlateGeometry(2.08, 0.22, 0.16), [])

  useEffect(() => {
    return () => {
      texture.dispose()
      plateGeometry.dispose()
    }
  }, [texture, plateGeometry])

  const cyanColor = isDark ? '#22d3ee' : '#0891b2'
  const violetColor = isDark ? '#8b5cf6' : '#6d28d9'
  const frameColor = isDark ? '#1a2748' : '#cbd5e1'

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const scrollShift = Math.min(Math.max(scrollProgress, 0), 1)

    if (rootRef.current) {
      const targetRotY = pointer.x * 0.34 + Math.sin(t * 0.35) * 0.08 + scrollShift * 0.7
      const targetRotX = -pointer.y * 0.22 + Math.cos(t * 0.28) * 0.05 - scrollShift * 0.28
      const targetY = -scrollShift * 0.55
      const targetScale = (isMobile ? 0.84 : 1) * (1 - scrollShift * 0.16)

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 3.8)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 3.8)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, dt * 4)
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, dt * 4)
      )
    }

    if (slabRef.current) {
      slabRef.current.position.y = Math.sin(t * 1.1) * 0.08
      slabRef.current.rotation.z = Math.sin(t * 0.6) * 0.025
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.y += dt * (0.18 + scrollShift * 0.3)
      orbitRef.current.rotation.z = Math.sin(t * 0.25) * 0.08 + scrollShift * 0.2
      const spread = 1 + scrollShift * 0.28
      orbitRef.current.scale.setScalar(THREE.MathUtils.lerp(orbitRef.current.scale.x, spread, dt * 4))
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI * 0.42 + scrollShift * 0.35
      ringRef.current.rotation.z += dt * 0.14
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = -Math.PI * 0.3 + scrollShift * 0.2
      outerRingRef.current.rotation.y -= dt * 0.1
    }

    if (shape1Ref.current) {
      shape1Ref.current.rotation.y += dt * 0.6
      shape1Ref.current.rotation.x += dt * 0.35
      shape1Ref.current.position.y = 1.15 + Math.sin(t * 1.4) * 0.12
    }
    if (shape2Ref.current) {
      shape2Ref.current.rotation.y -= dt * 0.5
      shape2Ref.current.position.y = -0.95 + Math.cos(t * 1.2) * 0.12
    }
    if (shape3Ref.current) {
      shape3Ref.current.rotation.z += dt * 0.45
      shape3Ref.current.position.y = 1.25 + Math.sin(t * 1.6 + 1) * 0.1
    }
  })

  return (
    <group ref={rootRef}>
      {/* Central KSA Monogram Slab */}
      <group ref={slabRef}>
        <mesh geometry={plateGeometry}>
          <meshStandardMaterial
            color={frameColor}
            metalness={isDark ? 0.55 : 0.25}
            roughness={isDark ? 0.32 : 0.42}
          />
        </mesh>
        <mesh position={[0, 0, 0.123]}>
          <planeGeometry args={[1.92, 1.92]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.123]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.92, 1.92]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>

      {/* Subtle Orbital Rings */}
      <mesh ref={ringRef} rotation={[Math.PI * 0.42, 0.2, 0]}>
        <torusGeometry args={[1.95, 0.018, 10, isMobile ? 42 : 76]} />
        <meshStandardMaterial
          color={cyanColor}
          emissive={cyanColor}
          emissiveIntensity={isDark ? 0.45 : 0.15}
          metalness={0.4}
          roughness={0.3}
          transparent
          opacity={isDark ? 0.55 : 0.48}
        />
      </mesh>

      {!isMobile && (
        <mesh ref={outerRingRef} rotation={[-Math.PI * 0.3, 0.4, 0]}>
          <torusGeometry args={[2.4, 0.012, 10, 88]} />
          <meshStandardMaterial
            color={violetColor}
            emissive={violetColor}
            emissiveIntensity={isDark ? 0.35 : 0.12}
            metalness={0.3}
            roughness={0.4}
            transparent
            opacity={isDark ? 0.42 : 0.35}
          />
        </mesh>
      )}

      {/* Floating Geometric Shapes */}
      <group ref={orbitRef}>
        <mesh ref={shape1Ref} position={[1.95, 1.15, 0.45]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color={cyanColor}
            emissive={cyanColor}
            emissiveIntensity={isDark ? 0.22 : 0.08}
            roughness={0.28}
            metalness={0.5}
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh ref={shape2Ref} position={[-2.0, -0.95, 0.35]}>
          <icosahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial
            color={violetColor}
            emissive={violetColor}
            emissiveIntensity={isDark ? 0.2 : 0.06}
            roughness={0.32}
            metalness={0.45}
            wireframe
          />
        </mesh>

        <mesh ref={shape3Ref} position={[-1.7, 1.25, -0.35]}>
          <tetrahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color={violetColor}
            roughness={0.3}
            metalness={0.4}
            transparent
            opacity={0.85}
          />
        </mesh>

        {!isMobile && (
          <>
            <mesh position={[2.05, -1.05, -0.4]}>
              <dodecahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial color={cyanColor} wireframe transparent opacity={0.72} />
            </mesh>

            <mesh position={[0.2, 2.05, -0.5]}>
              <boxGeometry args={[0.22, 0.22, 0.22]} />
              <meshStandardMaterial
                color={isDark ? '#67e8f9' : '#0e7490'}
                roughness={0.28}
                metalness={0.5}
              />
            </mesh>

            <mesh position={[0.35, -1.95, 0.5]}>
              <sphereGeometry args={[0.13, 14, 14]} />
              <meshStandardMaterial
                color={violetColor}
                emissive={violetColor}
                emissiveIntensity={isDark ? 0.35 : 0.1}
                roughness={0.25}
                metalness={0.35}
              />
            </mesh>
          </>
        )}
      </group>
    </group>
  )
}

export default function HeroScene3D({
  theme,
  isMobile,
  scrollProgress,
  pointer,
  monogram,
  onContextLost,
}: HeroScene3DProps) {
  const isDark = theme === 'dark'

  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 2]}
        camera={{ position: [0, 0, isMobile ? 6.4 : 6.0], fov: 42 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'low-power',
        }}
        onCreated={({ gl }) => {
          const handleLost = (event: Event) => {
            event.preventDefault()
            onContextLost?.()
          }
          gl.domElement.addEventListener('webglcontextlost', handleLost, false)
        }}
      >
        <ambientLight intensity={isDark ? 0.68 : 0.88} />
        <directionalLight position={[4, 5, 5]} intensity={isDark ? 1.15 : 1.0} color="#ffffff" />
        <pointLight
          position={[-4, 2, 3]}
          intensity={isDark ? 1.2 : 0.6}
          color={isDark ? '#22d3ee' : '#0891b2'}
        />
        <pointLight
          position={[4, -2, 2]}
          intensity={isDark ? 1.1 : 0.5}
          color={isDark ? '#8b5cf6' : '#6d28d9'}
        />

        <SceneRig
          theme={theme}
          isMobile={isMobile}
          scrollProgress={scrollProgress}
          pointer={pointer}
          monogram={monogram}
        />
      </Canvas>
    </div>
  )
}
