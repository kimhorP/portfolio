"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, ContactShadows } from "@react-three/drei"
import { Suspense, useEffect, useRef } from "react"
import { BoxGeometry, MeshStandardMaterial } from "three"
import type { BufferGeometry, Group, Material } from "three"
import { cn } from "@/lib/utils"

type DragState = {
  targetY: number
  targetX: number
  dragging: boolean
  resumeAt: number
}

type LookState = {
  x: number
  y: number
}

const SKIN = "#efc597"
const SKIN_DARK = "#d9a673"
const HAIR = "#4a2e1c"
const CAP = "#17191e"
const HOODIE = "#15171c"
const PANTS = "#1c2540"
const GREEN = "#36e03a"
const EYE_WHITE = "#f4f8ff"
const BOOK = "#1c2b4f"
const PAGES = "#f5e9cf"

// Shared across all blocks: one material per color, one geometry per size.
const materialCache = new Map<string, Material>()
const geometryCache = new Map<string, BufferGeometry>()

function getMaterial(color: string): Material {
  let mat = materialCache.get(color)
  if (!mat) {
    mat = new MeshStandardMaterial({ color, roughness: 0.85 })
    materialCache.set(color, mat)
  }
  return mat
}

function getGeometry(args: [number, number, number]): BufferGeometry {
  const key = args.join("x")
  let geo = geometryCache.get(key)
  if (!geo) {
    geo = new BoxGeometry(...args)
    geometryCache.set(key, geo)
  }
  return geo
}

function Box({
  args,
  color,
  position,
  rotation,
}: {
  args: [number, number, number]
  color: string
  position: [number, number, number]
  rotation?: [number, number, number]
}) {
  return (
    <mesh
      position={position}
      rotation={rotation}
     
      geometry={getGeometry(args)}
      material={getMaterial(color)}
    />
  )
}

function BlockCharacter({
  drag,
  look,
}: {
  drag: React.MutableRefObject<DragState>
  look: React.MutableRefObject<LookState>
}) {
  const character = useRef<Group>(null)
  const head = useRef<Group>(null)
  const leftArm = useRef<Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const d = drag.current

    if (d.dragging) {
      d.resumeAt = t + 1.2
    } else if (t >= d.resumeAt) {
      d.targetY += delta * 0.35
    }

    if (character.current) {
      character.current.rotation.y +=
        (drag.current.targetY - character.current.rotation.y) * 0.12
      character.current.rotation.x +=
        (drag.current.targetX - character.current.rotation.x) * 0.12
    }

    if (head.current) {
      head.current.rotation.y +=
        (look.current.x * 0.45 - head.current.rotation.y) * 0.1
      head.current.rotation.x +=
        (look.current.y * 0.2 - head.current.rotation.x) * 0.1
    }

    if (leftArm.current) leftArm.current.rotation.x = Math.sin(t * 2.4) * 0.16
  })

  return (
    <Float speed={1.8} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={character} position={[0, -0.25, 0]}>
        {/* Head (pivots at its center so it can look around) */}
        <group ref={head} position={[0, 1.65, 0]}>
          <Box args={[0.9, 0.9, 0.9]} color={SKIN} position={[0, 0, 0]} />
          <Box args={[0.92, 0.2, 0.92]} color={HAIR} position={[0, 0.41, 0]} />
          <Box args={[0.9, 0.12, 0.06]} color={HAIR} position={[0, 0.38, 0.45]} />
          <Box args={[0.3, 0.16, 0.06]} color={HAIR} position={[-0.3, 0.3, 0.45]} />
          <Box args={[0.3, 0.16, 0.06]} color={HAIR} position={[0.3, 0.3, 0.45]} />
          <Box args={[0.1, 0.3, 0.08]} color={HAIR} position={[0.42, 0.1, 0.44]} />

          <Box args={[0.98, 0.3, 0.98]} color={CAP} position={[0, 0.6, 0]} />
          <Box args={[0.74, 0.09, 0.03]} color={GREEN} position={[0, 0.47, 0.5]} />
          <Box args={[0.06, 0.06, 0.03]} color="#0d0f12" position={[-0.22, 0.47, 0.52]} />
          <Box args={[0.06, 0.06, 0.03]} color="#0d0f12" position={[0, 0.47, 0.52]} />
          <Box args={[0.06, 0.06, 0.03]} color="#0d0f12" position={[0.22, 0.47, 0.52]} />
          <Box args={[0.98, 0.09, 0.03]} color={GREEN} position={[0, 0.54, -0.5]} />
          <Box args={[0.14, 0.14, 0.14]} color={SKIN} position={[-0.12, 0.81, 0.12]} />

          <Box args={[0.24, 0.05, 0.05]} color="#2a1a10" position={[-0.2, 0.26, 0.46]} />
          <Box args={[0.24, 0.05, 0.05]} color="#2a1a10" position={[0.2, 0.26, 0.46]} />

          <Box args={[0.22, 0.28, 0.03]} color={EYE_WHITE} position={[-0.2, 0.05, 0.46]} />
          <Box args={[0.22, 0.28, 0.03]} color={EYE_WHITE} position={[0.2, 0.05, 0.46]} />
          <Box args={[0.13, 0.19, 0.04]} color="#0b0b0d" position={[-0.19, 0.03, 0.48]} />
          <Box args={[0.13, 0.19, 0.04]} color="#0b0b0d" position={[0.19, 0.03, 0.48]} />
          <Box args={[0.05, 0.05, 0.02]} color="#ffffff" position={[-0.22, 0.09, 0.5]} />
          <Box args={[0.05, 0.05, 0.02]} color="#ffffff" position={[0.18, 0.09, 0.5]} />

          <Box args={[0.46, 0.15, 0.03]} color="#1a0f0c" position={[0, -0.15, 0.46]} />
          <Box args={[0.4, 0.09, 0.04]} color="#ffffff" position={[0, -0.15, 0.48]} />
          <Box args={[0.08, 0.08, 0.04]} color="#1a0f0c" position={[-0.25, -0.1, 0.47]} rotation={[0, 0, 0.7]} />
          <Box args={[0.08, 0.08, 0.04]} color="#1a0f0c" position={[0.25, -0.1, 0.47]} rotation={[0, 0, -0.7]} />
        </group>

        {/* Neck + hoodie */}
        <Box args={[0.3, 0.14, 0.3]} color={SKIN_DARK} position={[0, 1.18, 0]} />
        <Box args={[0.96, 0.3, 0.3]} color={HOODIE} position={[0, 1.14, -0.22]} />
        <Box args={[0.98, 1.08, 0.52]} color={HOODIE} position={[0, 0.66, 0]} />
        <Box args={[0.46, 0.1, 0.04]} color={HOODIE} position={[0, 1.16, 0.28]} />
        <Box args={[0.05, 0.36, 0.05]} color={GREEN} position={[-0.08, 0.92, 0.3]} />
        <Box args={[0.05, 0.36, 0.05]} color={GREEN} position={[0.08, 0.92, 0.3]} />
        <Box args={[0.06, 0.1, 0.06]} color={GREEN} position={[-0.08, 0.7, 0.3]} />
        <Box args={[0.06, 0.1, 0.06]} color={GREEN} position={[0.08, 0.7, 0.3]} />

        {/* Left arm (holds the book) */}
        <group ref={leftArm} position={[-0.6, 1.2, 0]}>
          <Box args={[0.3, 0.7, 0.34]} color={HOODIE} position={[0, -0.35, 0]} />
          <Box args={[0.32, 0.08, 0.36]} color={GREEN} position={[0, -0.62, 0]} />
          <Box args={[0.3, 0.3, 0.3]} color={SKIN} position={[0.08, -0.9, 0.2]} />
        </group>

        {/* Book */}
        <group position={[-0.42, 0.78, 0.4]} rotation={[0, 0.25, -0.08]}>
          <Box args={[0.68, 0.7, 0.08]} color={BOOK} position={[0, 0, 0]} />
          <Box args={[0.6, 0.05, 0.1]} color={PAGES} position={[0, 0.36, 0.01]} />
          <Box args={[0.04, 0.66, 0.07]} color={PAGES} position={[0.34, 0, 0.02]} />
          <Box args={[0.42, 0.03, 0.02]} color={GREEN} position={[0, 0.1, 0.06]} />
          <Box args={[0.03, 0.22, 0.02]} color={GREEN} position={[-0.2, -0.02, 0.06]} />
          <Box args={[0.03, 0.22, 0.02]} color={GREEN} position={[0.2, -0.02, 0.06]} />
          <Box args={[0.22, 0.03, 0.02]} color={GREEN} position={[0, -0.12, 0.06]} />
          <Box args={[0.1, 0.1, 0.1]} color={GREEN} position={[0, -0.02, 0.06]} />
        </group>

        {/* Right arm: sleeve and a plain block hand, raised in a relaxed wave */}
        <group position={[0.6, 1.2, 0]} rotation={[0, 0, 2.3]}>
          <Box args={[0.3, 0.7, 0.34]} color={HOODIE} position={[0, -0.35, 0]} />
          <Box args={[0.32, 0.08, 0.36]} color={GREEN} position={[0, -0.62, 0]} />
          <Box args={[0.36, 0.36, 0.36]} color={SKIN} position={[0, -0.9, 0]} />
        </group>

        {/* Legs */}
        <Box args={[0.3, 0.72, 0.36]} color={PANTS} position={[-0.22, -0.15, 0]} />
        <Box args={[0.3, 0.72, 0.36]} color={PANTS} position={[0.22, -0.15, 0]} />
      </group>
    </Float>
  )
}

export default function MinecraftCharacter({ className = "" }: { className?: string }) {
  const drag = useRef<DragState>({
    targetY: 0,
    targetX: 0,
    dragging: false,
    resumeAt: 0,
  })
  const last = useRef({ x: 0, y: 0 })
  const look = useRef<LookState>({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      look.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      }
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current.dragging = true
    last.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.dragging) return
    const dx = e.clientX - last.current.x
    const dy = e.clientY - last.current.y
    last.current = { x: e.clientX, y: e.clientY }
    drag.current.targetY += dx * 0.011
    drag.current.targetX = Math.max(
      -0.5,
      Math.min(0.5, drag.current.targetX + dy * 0.005),
    )
  }

  const endDrag = () => {
    drag.current.dragging = false
  }

  return (
    <div
      className={cn(
        "relative touch-pan-y cursor-grab select-none active:cursor-grabbing",
        className,
      )}
      aria-label="A block-style 3D character that slowly turns on its own. Drag to rotate."
      role="img"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        camera={{ position: [2.4, 1.6, 7.2], fov: 30 }}
        dpr={[1, 1.5]}
        onCreated={({ camera }) => camera.lookAt(0, 0.5, 0)}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[4, 6, 5]} intensity={3} />
        <pointLight position={[-3, 1, 2]} color="#48a9ff" intensity={28} distance={8} />
        <Suspense fallback={null}>
          <BlockCharacter drag={drag} look={look} />
          <ContactShadows position={[0, -0.8, 0]} opacity={0.35} scale={3.6} blur={2.5} far={2} />
        </Suspense>
      </Canvas>
    </div>
  )
}
