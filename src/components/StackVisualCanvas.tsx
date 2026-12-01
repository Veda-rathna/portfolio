import { useEffect, useRef } from 'react'

interface NodeSpec {
  x: number
  y: number
  z: number
  label?: string
  accent?: boolean
}

const LABELS = [
  'React / TS',
  'Tailwind CSS',
  'Vite',
  'Proxmox VE',
  'LXC',
  'Docker',
  'Cloudflare Tunnel',
  'Tailscale',
  'Linux',
  'FastAPI',
  'PostgreSQL',
  'Uptime Kuma',
]

export function StackVisualCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Generate Fibonacci sphere points
    const count = 42
    const nodes: NodeSpec[] = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      const x = Math.cos(theta) * radiusAtY
      const z = Math.sin(theta) * radiusAtY
      const labelIdx = i % 3 === 0 ? Math.floor(i / 3) : -1
      nodes.push({
        x,
        y,
        z,
        label: labelIdx >= 0 && labelIdx < LABELS.length ? LABELS[labelIdx] : undefined,
        accent: labelIdx >= 0 && labelIdx % 3 === 0,
      })
    }

    // Precompute neighbor edges on the sphere
    const edges: [number, number][] = []
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        const dz = nodes[i].z - nodes[j].z
        const dist = Math.hypot(dx, dy, dz)
        if (dist < 0.72) edges.push([i, j])
      }
    }

    let pointerX = 0
    let pointerY = 0
    let targetX = 0
    let targetY = 0
    let angleY = 0.4
    let angleX = 0.25
    let rafId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.55
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)

      pointerX += (targetX - pointerX) * 0.05
      pointerY += (targetY - pointerY) * 0.05
      if (!reducedMotion) {
        angleY += 0.0028
      }

      const ry = angleY + pointerX
      const rx = angleX + pointerY * 0.65

      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)

      const scale = Math.min(w, h) * 0.34
      const cx = w * 0.52
      const cy = h * 0.49

      const projected = nodes.map((n) => {
        // Rotate Y
        const x1 = n.x * cosY - n.z * sinY
        const z1 = n.x * sinY + n.z * cosY
        // Rotate X
        const y2 = n.y * cosX - z1 * sinX
        const z2 = n.y * sinX + z1 * cosX

        const depth = (z2 + 1.6) / 2.6 // ~0.23..1.0
        const px = cx + x1 * scale * (0.88 + depth * 0.22)
        const py = cy + y2 * scale * (0.88 + depth * 0.22)
        return { ...n, px, py, z2, depth }
      })

      // Subtle architectural rings
      ctx.save()
      ctx.strokeStyle = 'rgba(38, 43, 48, 0.55)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(cx, cy, scale * 1.18, scale * 0.36, -0.25, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(cx, cy, scale * 1.05, scale * 1.05, 0, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(217, 102, 61, 0.12)'
      ctx.stroke()
      ctx.restore()

      // Draw edges
      for (const [i, j] of edges) {
        const a = projected[i]
        const b = projected[j]
        const avgDepth = (a.depth + b.depth) * 0.5
        const isEmber = a.accent || b.accent
        ctx.strokeStyle = isEmber
          ? `rgba(217, 102, 61, ${(0.12 + avgDepth * 0.24).toFixed(3)})`
          : `rgba(138, 146, 155, ${(0.07 + avgDepth * 0.16).toFixed(3)})`
        ctx.lineWidth = isEmber ? 1.1 : 0.8
        ctx.beginPath()
        ctx.moveTo(a.px, a.py)
        ctx.lineTo(b.px, b.py)
        ctx.stroke()
      }

      // Draw nodes back-to-front
      const sorted = [...projected].sort((a, b) => a.z2 - b.z2)
      for (const n of sorted) {
        const r = n.label ? 3.2 : 1.9
        ctx.beginPath()
        ctx.arc(n.px, n.py, r * (0.7 + n.depth * 0.5), 0, Math.PI * 2)
        if (n.accent) {
          ctx.fillStyle = `rgba(217, 102, 61, ${(0.45 + n.depth * 0.55).toFixed(3)})`
        } else if (n.label) {
          ctx.fillStyle = `rgba(237, 232, 220, ${(0.35 + n.depth * 0.55).toFixed(3)})`
        } else {
          ctx.fillStyle = `rgba(138, 146, 155, ${(0.2 + n.depth * 0.45).toFixed(3)})`
        }
        ctx.fill()

        if (n.label && n.z2 > -0.25) {
          const alpha = Math.min(0.92, Math.max(0.18, (n.z2 + 0.3) * 0.78))
          ctx.font = '500 11px "Geist Mono", monospace'
          ctx.fillStyle = n.accent
            ? `rgba(232, 121, 78, ${alpha.toFixed(3)})`
            : `rgba(237, 232, 220, ${(alpha * 0.85).toFixed(3)})`
          ctx.fillText(n.label, n.px + 8, n.py + 3.5)
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <div className="relative flex h-[36vh] min-h-[280px] w-full items-center justify-center lg:h-[74vh]">
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D stack topology visualization"
        className="h-full w-full"
      />
    </div>
  )
}
