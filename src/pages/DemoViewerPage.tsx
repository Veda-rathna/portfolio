import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
} from 'lucide-react'
import { DEMOS } from '../data/demos'
import { DemoAwwwardsGallery } from '../demos/DemoAwwwardsGallery'
import { DemoHomelabCockpit } from '../demos/DemoHomelabCockpit'
import { DemoKineticStudio } from '../demos/DemoKineticStudio'
import { DemoMotionSaas } from '../demos/DemoMotionSaas'
import { DemoNasaPortal } from '../demos/DemoNasaPortal'

type ViewportMode = 'desktop' | 'tablet' | 'mobile'

export function DemoViewerPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const [viewport, setViewport] = useState<ViewportMode>('desktop')
  const [expanded, setExpanded] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [reloading, setReloading] = useState(false)
  const [historyState, setHistoryState] = useState<{ stack: string[]; idx: number }>(() => ({
    stack: slug ? [slug] : [],
    idx: 0,
  }))
  const viewportScrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!expanded) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  const demo = DEMOS.find((d) => d.slug === slug)

  if (!demo) {
    return (
      <section className="pb-28 pt-36">
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
          <h1 className="font-display text-3xl font-semibold text-bone">Demo not found.</h1>
          <Link
            to="/demos"
            className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-ember hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all demos
          </Link>
        </div>
      </section>
    )
  }

  const canGoBack = historyState.idx > 0
  const canGoForward = historyState.idx < historyState.stack.length - 1

  const openTab = (nextSlug: string) => {
    if (nextSlug === slug) return
    const truncated = historyState.stack.slice(0, historyState.idx + 1)
    const nextStack = [...truncated, nextSlug]
    setHistoryState({ stack: nextStack, idx: nextStack.length - 1 })
    viewportScrollRef.current?.scrollTo({ top: 0 })
    navigate(`/demos/${nextSlug}`)
  }

  const goBack = () => {
    if (!canGoBack) return
    const nextIdx = historyState.idx - 1
    setHistoryState((prev) => ({ ...prev, idx: nextIdx }))
    viewportScrollRef.current?.scrollTo({ top: 0 })
    navigate(`/demos/${historyState.stack[nextIdx]}`)
  }

  const goForward = () => {
    if (!canGoForward) return
    const nextIdx = historyState.idx + 1
    setHistoryState((prev) => ({ ...prev, idx: nextIdx }))
    viewportScrollRef.current?.scrollTo({ top: 0 })
    navigate(`/demos/${historyState.stack[nextIdx]}`)
  }

  const triggerReload = () => {
    setReloading(true)
    setReloadKey((k) => k + 1)
    setTimeout(() => setReloading(false), 320)
  }

  const renderDemo = () => {
    switch (demo.slug) {
      case 'kinetic-dev':
        return <DemoKineticStudio key={`kinetic-${reloadKey}`} />
      case 'curated-index':
        return <DemoAwwwardsGallery key={`awwwards-${reloadKey}`} />
      case 'orbital-portal':
        return <DemoNasaPortal key={`nasa-${reloadKey}`} />
      case 'pulse-cloud':
        return <DemoMotionSaas key={`motion-${reloadKey}`} />
      case 'homelab-cockpit':
        return <DemoHomelabCockpit key={`homelab-${reloadKey}`} />
      default:
        return null
    }
  }

  const frameWidth =
    viewport === 'desktop' ? 'w-full' : viewport === 'tablet' ? 'w-[768px]' : 'w-[390px]'

  const browserWindow = (
    <div
      className={`mx-auto flex w-full flex-1 min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-[#101317] shadow-float ${
        expanded ? 'max-w-none' : 'max-w-7xl'
      }`}
    >
      {/* 1. Minimal Tab Strip */}
      <div className="flex shrink-0 items-end gap-3 border-b border-line/70 bg-[#0b0d10] px-3 pt-2">
        <div className="mb-2 flex items-center gap-1.5 pl-1">
          <Link
            to="/demos"
            onClick={() => setExpanded(false)}
            title="Close"
            className="h-2.5 w-2.5 rounded-full bg-dot-inactive transition-colors hover:bg-[#ff5f57]"
          />
          <button
            type="button"
            onClick={() => setExpanded(false)}
            title="Restore"
            className="h-2.5 w-2.5 rounded-full bg-dot-inactive transition-colors hover:bg-[#febc2e]"
          />
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            title={expanded ? 'Exit fullscreen' : 'Fullscreen'}
            className="h-2.5 w-2.5 rounded-full bg-dot-inactive transition-colors hover:bg-[#28c840]"
          />
        </div>

        <div className="no-scrollbar flex flex-1 items-end gap-1 overflow-x-auto">
          {DEMOS.map((tab) => {
            const active = tab.slug === demo.slug
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => openTab(tab.slug)}
                className={`flex max-w-[180px] shrink-0 items-center gap-2 rounded-t-lg border-x border-t px-3 py-1.5 text-left font-mono text-[0.7rem] transition-colors ${
                  active
                    ? 'border-line/80 bg-[#14181d] text-bone'
                    : 'border-transparent text-muted hover:text-bone-dim'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: active ? tab.accentHex : '#5a646d' }}
                />
                <span className="truncate">{tab.shortName}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          title={expanded ? 'Exit fullscreen (ESC)' : 'Fullscreen'}
          className="mb-1.5 hidden rounded p-1 text-muted transition-colors hover:text-bone sm:inline-flex"
        >
          {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* 2. Minimal Toolbar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line/70 bg-[#14181d] px-3 py-1.5">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={goBack}
            disabled={!canGoBack}
            title="Back"
            className="rounded p-1 text-muted transition-colors hover:text-bone disabled:opacity-25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={goForward}
            disabled={!canGoForward}
            title="Forward"
            className="rounded p-1 text-muted transition-colors hover:text-bone disabled:opacity-25"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={triggerReload}
            title="Reload"
            className="rounded p-1 text-muted transition-colors hover:text-bone"
          >
            <RotateCw className={`h-3.5 w-3.5 ${reloading ? 'animate-spin text-ember' : ''}`} />
          </button>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-line/80 bg-[#0b0d10] px-3 py-1 font-mono text-[0.72rem]">
          <span className="truncate text-bone-dim">{demo.title}</span>
          <span className="hidden truncate text-field sm:inline">· {demo.styleLabel}</span>
        </div>

        <div className="flex items-center gap-0.5 rounded-md border border-line/80 bg-[#0b0d10] p-0.5">
          {(
            [
              { id: 'desktop', label: 'Desktop', Icon: Monitor },
              { id: 'tablet', label: 'Tablet', Icon: Tablet },
              { id: 'mobile', label: 'Mobile', Icon: Smartphone },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewport(id)}
              title={`${label} viewport`}
              className={`rounded p-1 transition-colors ${
                viewport === id ? 'bg-ember/20 text-ember' : 'text-muted hover:text-bone'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>

      {/* 3. Inner Browser Viewport */}
      <div
        className={`relative flex flex-1 min-h-0 justify-center overflow-hidden bg-[#07090b] ${
          viewport === 'desktop' ? 'p-0' : 'p-3'
        }`}
      >
        {reloading && (
          <div className="absolute inset-x-0 top-0 z-30 h-0.5 animate-pulse bg-ember" />
        )}

        <div
          ref={viewportScrollRef}
          className={`${frameWidth} h-full max-w-full overflow-y-auto transition-[width] duration-300 ${
            viewport !== 'desktop' ? 'rounded-2xl border border-line shadow-2xl' : ''
          }`}
        >
          {renderDemo()}
        </div>
      </div>
    </div>
  )

  if (expanded) {
    return (
      <>
        <div className="h-dvh bg-ink" />
        {createPortal(
          <div className="fixed inset-0 z-[70] flex flex-col bg-[#060709] p-2 sm:p-3">
            {browserWindow}
          </div>,
          document.body,
        )}
      </>
    )
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-ink px-3 pb-3 pt-[4.5rem] sm:px-6 sm:pb-4 lg:px-10">
      <div className="mx-auto mb-2 flex w-full max-w-7xl shrink-0 items-center justify-between gap-2">
        <Link
          to="/demos"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ember"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Demos</span>
        </Link>
        <span className="font-mono text-[0.7rem] text-muted">{demo.styleLabel}</span>
      </div>
      {browserWindow}
    </div>
  )
}
