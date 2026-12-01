import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const [enabled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return

    const dot = dotRef.current
    const ring = ringRef.current

    document.documentElement.classList.add('cursor-active')

    let targetX = -100
    let targetY = -100
    let dotX = -100
    let dotY = -100
    let ringX = -100
    let ringY = -100
    let ringScale = 1
    let targetScale = 1
    let ringOpacity = 0
    let targetOpacity = 0
    let dotOpacity = 0
    let rafId = 0

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (dotOpacity === 0) {
        dotX = targetX
        dotY = targetY
        ringX = targetX
        ringY = targetY
      }
      dotOpacity = 1
      if (targetScale === 1) targetOpacity = 0.55
    }

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null
      const interactive = target?.closest?.('a, button, input, select, textarea, [data-cursor]')
      targetScale = interactive ? 1.8 : 1
      targetOpacity = interactive ? 1 : 0.55
    }

    const onPointerLeave = () => {
      dotOpacity = 0
      targetOpacity = 0
    }

    const tick = () => {
      // Dot tracks tightly (~0.12s feel), ring trails smoothly (~0.4s feel)
      dotX += (targetX - dotX) * 0.45
      dotY += (targetY - dotY) * 0.45
      ringX += (targetX - ringX) * 0.16
      ringY += (targetY - ringY) * 0.16
      ringScale += (targetScale - ringScale) * 0.18
      ringOpacity += (targetOpacity - ringOpacity) * 0.18

      dot.style.opacity = String(dotOpacity)
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`

      ring.style.opacity = String(ringOpacity)
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`

      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerover', onPointerOver, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.documentElement.classList.remove('cursor-active')
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} aria-hidden="true" />
    </>
  )
}
