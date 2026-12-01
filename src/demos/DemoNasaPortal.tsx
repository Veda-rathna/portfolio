import { useEffect, useRef, useState } from 'react'
import { Compass, Pause, Play, Radio, Rocket, Search, Telescope, Zap, X } from 'lucide-react'
import { assetUrl } from '../utils/assets'

interface MissionSpec {
  id: string
  code: string
  name: string
  headline: string
  summary: string
  altitude: string
  velocity: string
  signalDelay: string
  status: string
  phaseIndex: number
  telemetryBars: number[]
}

const MISSIONS: MissionSpec[] = [
  {
    id: 'artemis-relay',
    code: 'MISSION 01 // LUNAR ORBIT',
    name: 'Artemis Deep Relay',
    headline: 'High-bandwidth optical communications across lunar South Pole trajectories.',
    summary:
      'Testing continuous laser-link relay architecture between surface habitats, orbital stations, and Earth ground stations.',
    altitude: '384,400 km',
    velocity: '1.02 km/s',
    signalDelay: '1.28 s',
    status: 'NOMINAL',
    phaseIndex: 3,
    telemetryBars: [72, 86, 94, 88, 91, 79, 85, 92],
  },
  {
    id: 'europa-probe',
    code: 'MISSION 02 // JOVIAN SYSTEM',
    name: 'Europa Ice Clipper',
    headline: 'Subsurface radar reconnaissance over Jupiter’s ice-covered ocean moon.',
    summary:
      'Multi-pass gravity-assist trajectory mapping ice shell thickness, thermal plumes, and magnetic field signatures.',
    altitude: '628M km',
    velocity: '13.7 km/s',
    signalDelay: '34m 50s',
    status: 'CRUISE PHASE',
    phaseIndex: 2,
    telemetryBars: [54, 62, 58, 70, 66, 74, 68, 64],
  },
  {
    id: 'earth-array',
    code: 'MISSION 03 // LEO CLIMATE',
    name: 'Earth Thermal Array',
    headline: 'Continuous multispectral observation of ocean heat flux and atmospheric carbon.',
    summary:
      'Sun-synchronous orbital constellation streaming calibrated telemetry to climate and coastal resilience models.',
    altitude: '705 km',
    velocity: '7.51 km/s',
    signalDelay: '0.02 s',
    status: 'STREAMING',
    phaseIndex: 3,
    telemetryBars: [88, 92, 95, 90, 96, 93, 91, 94],
  },
]

const PHASES = ['Launch', 'Injection', 'Deep Cruise', 'Science Ops']

const DISPATCHES = [
  {
    tag: 'MISSION UPDATE',
    title: 'Optical Downlink Passes 267 Mbps From Deep-Space Relay Node',
    date: 'DEC 2026',
    topic: 'Deep Space',
    image: assetUrl('images/space-orbit.jpg'),
    excerpt: 'Laser terminal sustained error-free frame lock across 384,000 km lunar link.',
  },
  {
    tag: 'PLANETARY SCIENCE',
    title: 'Spectral Mapping Reveals Active Brine Plumes Along Ridges',
    date: 'NOV 2026',
    topic: 'Solar System',
    image: assetUrl('images/space-nebula.jpg'),
    excerpt: 'Dual-band radar transects confirm shallow subsurface water pockets beneath ice.',
  },
  {
    tag: 'AERONAUTICS',
    title: 'Quiet Supersonic Flight Demonstrator Completes Telemetry Checkouts',
    date: 'NOV 2026',
    topic: 'Aeronautics',
    image: assetUrl('images/studio-workspace.jpg'),
    excerpt: 'Acoustic sensor array validates low-boom pressure signature across test corridor.',
  },
  {
    tag: 'EARTH OBSERVATORY',
    title: 'Global Surface Temperature Anomaly Dataset Reaches 40-Year Milestone',
    date: 'OCT 2026',
    topic: 'Earth',
    image: assetUrl('images/editorial-architecture.jpg'),
    excerpt: 'Cross-calibrated thermal infrared records merged into unified open climate archive.',
  },
]

const SPECTRAL_BANDS = {
  Optical: {
    label: 'Visible Spectrum · 400–700 nm',
    filter: 'contrast(1.06) saturate(1.05)',
    tint: 'rgba(11, 61, 145, 0.12)',
  },
  Infrared: {
    label: 'Infrared Mosaic · IR-240',
    filter: 'hue-rotate(155deg) saturate(1.65) contrast(1.15)',
    tint: 'rgba(220, 38, 38, 0.22)',
  },
  'X-Ray': {
    label: 'High-Energy X-Ray · 0.5–8 keV',
    filter: 'hue-rotate(210deg) saturate(1.8) contrast(1.35)',
    tint: 'rgba(52, 226, 228, 0.22)',
  },
} as const

type SpectralKey = keyof typeof SPECTRAL_BANDS

export function DemoNasaPortal() {
  const [missionIdx, setMissionIdx] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(4182)
  const [orbitPaused, setOrbitPaused] = useState(false)
  const [warpFast, setWarpFast] = useState(false)
  const [topicFilter, setTopicFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [spectral, setSpectral] = useState<SpectralKey>('Optical')
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const mission = MISSIONS[missionIdx]

  useEffect(() => {
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.4,
      a: Math.random() * 0.65 + 0.25,
    }))

    let angle = 0.6
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)

      for (const s of stars) {
        ctx.fillStyle = `rgba(255,255,255,${s.a})`
        ctx.beginPath()
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      const cx = w * 0.65
      const cy = h * 0.5
      const rx = Math.min(w, h) * 0.34
      const ry = rx * 0.42

      // Secondary outer orbit
      ctx.strokeStyle = 'rgba(52, 226, 228, 0.16)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx * 1.32, ry * 1.32, -0.25, 0, Math.PI * 2)
      ctx.stroke()

      // Primary orbital path
      ctx.strokeStyle = 'rgba(40, 139, 255, 0.42)'
      ctx.lineWidth = 1.3
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx, ry, -0.25, 0, Math.PI * 2)
      ctx.stroke()

      // Central planetary body
      const grad = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 34)
      grad.addColorStop(0, '#60a5fa')
      grad.addColorStop(1, '#0b3d91')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(cx, cy, 30, 0, Math.PI * 2)
      ctx.fill()

      if (!orbitPaused) {
        angle += warpFast ? 0.042 : 0.014
      }
      const ox = Math.cos(angle) * rx
      const oy = Math.sin(angle) * ry
      const rot = -0.25
      const px = cx + ox * Math.cos(rot) - oy * Math.sin(rot)
      const py = cy + ox * Math.sin(rot) + oy * Math.cos(rot)

      ctx.fillStyle = '#fc3d21'
      ctx.beginPath()
      ctx.arc(px, py, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(252, 61, 33, 0.45)'
      ctx.beginPath()
      ctx.arc(px, py, 12, 0, Math.PI * 2)
      ctx.stroke()

      raf = requestAnimationFrame(render)
    }

    render()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [missionIdx, orbitPaused, warpFast])

  const formatTimer = (sec: number) => {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0')
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0')
    const s = String(sec % 60).padStart(2, '0')
    return `T+ 04d ${h}:${m}:${s}`
  }

  const filteredDispatches = DISPATCHES.filter((d) => {
    const matchTopic = topicFilter === 'All' || d.topic === topicFilter
    const matchSearch =
      !searchQuery.trim() ||
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchTopic && matchSearch
  })

  return (
    <div
      className="@container min-h-full bg-[#060b16] text-white"
      style={{ fontFamily: '"Geist", "Hanken Grotesk", sans-serif' }}
    >
      {/* Top Aerospace Header */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#060b16]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 @2xl:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0b3d91] ring-1 ring-[#288bff]/50">
              <Rocket className="h-4 w-4 text-white" />
            </span>
            <span className="text-sm font-bold tracking-wider @2xl:text-base">
              ORBITAL // PORTAL
            </span>
          </div>

          <div className="hidden max-w-xs flex-1 items-center gap-2 rounded border border-white/15 bg-white/5 px-3 py-1.5 @2xl:flex">
            <Search className="h-3.5 w-3.5 text-white/50" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search missions & dispatches..."
              className="w-full bg-transparent text-xs text-white placeholder:text-white/40 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 font-mono text-[0.7rem] text-[#34e2e4] @2xl:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00d084]" />
            <span>{formatTimer(elapsedSec)}</span>
          </div>
        </div>
      </header>

      {/* Hero Mission Control Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src={assetUrl('images/space-orbit.jpg')}
          alt="Orbital horizon"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b16] via-[#060b16]/85 to-[#060b16]/60" />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-8 px-4 py-12 @2xl:px-6 @4xl:grid-cols-[1.15fr_0.85fr] @4xl:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded bg-[#fc3d21]/20 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-[#ff826c] ring-1 ring-[#fc3d21]/40">
              <Radio className="h-3.5 w-3.5" />
              {mission.code}
            </div>

            <h1 className="mt-4 text-balance text-2xl font-bold tracking-tight @2xl:text-4xl @4xl:text-5xl">
              {mission.headline}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 @2xl:text-base">
              {mission.summary}
            </p>

            {/* Mission Switcher + Orbit Controls */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {MISSIONS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMissionIdx(idx)}
                  className={`rounded border px-3 py-2 font-mono text-xs transition-colors ${
                    missionIdx === idx
                      ? 'border-[#288bff] bg-[#0b3d91] text-white'
                      : 'border-white/15 bg-black/40 text-slate-300 hover:border-white/40'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[0.7rem]">
              <button
                type="button"
                onClick={() => setOrbitPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded border border-white/20 bg-black/50 px-3 py-1.5 text-slate-200 hover:border-[#34e2e4]"
              >
                {orbitPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                <span>{orbitPaused ? 'Resume Orbit' : 'Pause Orbit'}</span>
              </button>
              <button
                type="button"
                onClick={() => setWarpFast((w) => !w)}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 transition-colors ${
                  warpFast
                    ? 'border-[#fc3d21] bg-[#fc3d21]/20 text-white'
                    : 'border-white/20 bg-black/50 text-slate-300 hover:border-white/40'
                }`}
              >
                <Zap className="h-3 w-3" />
                <span>Sim Speed: {warpFast ? '3x' : '1x'}</span>
              </button>
            </div>
          </div>

          {/* Live Telemetry & Phase Panel */}
          <div className="self-end rounded-xl border border-white/15 bg-[#060b16]/90 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
              <span className="text-slate-400">TELEMETRY STREAM</span>
              <span className="text-[#00d084]">● {mission.status}</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 font-mono">
              <div>
                <div className="text-[0.62rem] text-slate-400">DISTANCE</div>
                <div className="mt-1 text-sm font-bold text-white @2xl:text-base">
                  {mission.altitude}
                </div>
              </div>
              <div>
                <div className="text-[0.62rem] text-slate-400">VELOCITY</div>
                <div className="mt-1 text-sm font-bold text-[#34e2e4] @2xl:text-base">
                  {mission.velocity}
                </div>
              </div>
              <div>
                <div className="text-[0.62rem] text-slate-400">LIGHT DELAY</div>
                <div className="mt-1 text-sm font-bold text-white @2xl:text-base">
                  {mission.signalDelay}
                </div>
              </div>
            </div>

            {/* Downlink Signal Spectrum */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between font-mono text-[0.62rem] text-slate-400">
                <span>DOWNLINK BANDS</span>
                <span>267 MBPS</span>
              </div>
              <div className="mt-2 flex h-10 items-end gap-1.5">
                {mission.telemetryBars.map((val, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-[#0b3d91] to-[#34e2e4] transition-all duration-500"
                    style={{ height: `${val}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Mission Phase Stepper */}
            <div className="mt-5 grid grid-cols-4 gap-1.5 border-t border-white/10 pt-4 font-mono text-[0.6rem]">
              {PHASES.map((phase, i) => (
                <div
                  key={phase}
                  className={`rounded px-1.5 py-1 text-center ${
                    i <= mission.phaseIndex
                      ? 'bg-[#0b3d91] text-white'
                      : 'bg-white/5 text-slate-500'
                  }`}
                >
                  {phase}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Dispatches (High-Contrast White Section) */}
      <section className="bg-white px-4 py-14 text-[#1b1b1b] @2xl:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-5">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0b3d91]">
                Featured News &amp; Events
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight @2xl:text-3xl">
                Science &amp; Mission Briefs
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['All', 'Deep Space', 'Solar System', 'Aeronautics', 'Earth'].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setTopicFilter(topic)}
                  className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                    topicFilter === topic
                      ? 'bg-[#0b3d91] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid gap-5 @2xl:grid-cols-2 @4xl:grid-cols-4">
            {filteredDispatches.map((d) => (
              <article
                key={d.title}
                className="group flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-slate-50 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
                    <img
                      src={d.image}
                      alt={d.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#fc3d21]">
                      {d.tag}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-[#111]">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{d.excerpt}</p>
                  </div>
                </div>
                <div className="mx-4 mb-4 flex items-center justify-between border-t border-slate-200 pt-3 font-mono text-[0.68rem] text-slate-500">
                  <span>{d.topic}</span>
                  <span>{d.date}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Image of the Day with Interactive Spectral Filter */}
          <div className="mt-10 grid items-center gap-6 rounded-xl bg-[#0b3d91] p-6 text-white @2xl:p-8 @4xl:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#34e2e4]">
                <Telescope className="h-4 w-4" />
                Image of the Day · Interactive Band Switcher
              </div>
              <h3 className="mt-3 text-xl font-bold @2xl:text-2xl">
                Deep-Field Mosaic · Stellar Nursery Sector 04
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">
                Toggle between Optical, Infrared, and X-Ray composite channels or launch the full
                observation view.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {(Object.keys(SPECTRAL_BANDS) as SpectralKey[]).map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setSpectral(band)}
                    className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                      spectral === band
                        ? 'bg-[#34e2e4] font-semibold text-[#060b16]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {band}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="mt-5 inline-flex items-center gap-2 rounded bg-[#fc3d21] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-[#e13218]"
              >
                <Compass className="h-4 w-4" />
                Open Full Observation View
              </button>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/20 bg-[#060b16]">
              <img
                src={assetUrl('images/space-nebula.jpg')}
                alt="Deep-field nebula"
                className="h-full w-full object-cover transition-all duration-500"
                style={{ filter: SPECTRAL_BANDS[spectral].filter }}
              />
              <div
                className="pointer-events-none absolute inset-0 transition-colors duration-500"
                style={{ backgroundColor: SPECTRAL_BANDS[spectral].tint }}
              />
              <div className="absolute bottom-3 left-3 rounded bg-black/65 px-2.5 py-1 font-mono text-[0.65rem] text-blue-100 backdrop-blur">
                {SPECTRAL_BANDS[spectral].label}
              </div>
            </div>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-xl border border-white/15 bg-[#060b16] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#34e2e4]">
                OBSERVATION FRAME // {SPECTRAL_BANDS[spectral].label}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-lg">
              <img
                src={assetUrl('images/space-nebula.jpg')}
                alt="Full composite observation"
                className="h-full w-full object-cover transition-all duration-500"
                style={{ filter: SPECTRAL_BANDS[spectral].filter }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{ backgroundColor: SPECTRAL_BANDS[spectral].tint }}
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                {(Object.keys(SPECTRAL_BANDS) as SpectralKey[]).map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setSpectral(band)}
                    className={`rounded px-3 py-1 font-mono text-xs ${
                      spectral === band
                        ? 'bg-[#34e2e4] font-semibold text-[#060b16]'
                        : 'border border-white/20 text-slate-300'
                    }`}
                  >
                    {band}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-400">4096 × 2560 Composite</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
