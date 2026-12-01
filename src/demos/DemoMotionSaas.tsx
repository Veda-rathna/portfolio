import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  Activity,
  ArrowRight,
  Check,
  Copy,
  Database,
  Globe2,
  Lock,
  Server,
  Shield,
  Terminal,
  Zap,
} from 'lucide-react'
import { assetUrl } from '../utils/assets'

function TiltBentoCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - y) * 8,
      ry: (x - 0.5) * 8,
      gx: x * 100,
      gy: y * 100,
    })
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        backgroundImage: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(34, 211, 238, 0.14), transparent 70%)`,
      }}
      className={`rounded-2xl border border-slate-800 bg-[#0d111a]/90 p-5 transition-transform duration-200 ease-out @2xl:p-6 ${className}`}
    >
      {children}
    </div>
  )
}

const REGIONS = [
  { name: 'Chennai Edge', code: 'MAA-01', ms: 14 },
  { name: 'Singapore Hub', code: 'SIN-02', ms: 41 },
  { name: 'Frankfurt Core', code: 'FRA-04', ms: 118 },
  { name: 'Virginia East', code: 'IAD-03', ms: 162 },
]

const PIPELINE_STAGES = [
  {
    id: 'client',
    label: 'Browser Client',
    metric: 'TLS 1.3',
    detail: 'HTTP/3 multiplexed request hits closest Anycast PoP with zero cold DNS penalty.',
  },
  {
    id: 'edge',
    label: 'Anycast Edge & Tunnel',
    metric: '14 ms RTT',
    detail: 'Terminates TLS, enforces rate limits, and routes traffic through encrypted outbound tunnel.',
  },
  {
    id: 'container',
    label: 'Container App Pool',
    metric: 'Docker / LXC',
    detail: 'Stateless FastAPI + React containers auto-heal with rolling health checks.',
  },
  {
    id: 'db',
    label: 'PostgreSQL + Redis',
    metric: '< 2 ms Cache',
    detail: 'Hot read queries served from Redis while transactional state persists to PostgreSQL.',
  },
]

const CONFIG_SNIPPETS = {
  'Docker Compose': `services:
  web:
    image: veda/frontend:latest
    restart: unless-stopped
  api:
    image: veda/fastapi-core:latest
    environment:
      - REDIS_URL=redis://cache:6379
  tunnel:
    image: cloudflare/cloudflared:latest
    command: tunnel run`,
  'CLI Deploy': `$ pulse init --stack react-fastapi
✓ Verified Dockerfile & healthcheck (/healthz)
✓ Provisioned Tailscale + Cloudflare ingress
✓ Deployed 3 replicas across MAA-01 edge
→ Live at edge gateway (14ms avg latency)`,
} as const

type SnippetKey = keyof typeof CONFIG_SNIPPETS

export function DemoMotionSaas() {
  const [annual, setAnnual] = useState(true)
  const [nodes, setNodes] = useState(3)
  const [backupAddon, setBackupAddon] = useState(true)
  const [tunnelAddon, setTunnelAddon] = useState(false)
  const [activeRegion, setActiveRegion] = useState(0)
  const [probing, setProbing] = useState(false)
  const [jitter, setJitter] = useState(0)
  const [stageIdx, setStageIdx] = useState(1)
  const [snippetTab, setSnippetTab] = useState<SnippetKey>('Docker Compose')
  const [copiedSnippet, setCopiedSnippet] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)

  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const parent = rootRef.current?.parentElement
    if (!parent) return
    const onScroll = () => {
      const max = parent.scrollHeight - parent.clientHeight
      setScrollPct(max > 0 ? Math.min(100, (parent.scrollTop / max) * 100) : 0)
    }
    parent.addEventListener('scroll', onScroll, { passive: true })
    return () => parent.removeEventListener('scroll', onScroll)
  }, [])

  const pricePerNode = annual ? 14 : 18
  const addonsCost = (backupAddon ? 8 : 0) + (tunnelAddon ? 12 : 0)
  const monthlyTotal = nodes * pricePerNode + addonsCost

  const runProbe = () => {
    setProbing(true)
    setTimeout(() => {
      setJitter((prev) => (prev === 2 ? -1 : prev + 1))
      setProbing(false)
    }, 450)
  }

  const copySnippet = () => {
    navigator.clipboard?.writeText(CONFIG_SNIPPETS[snippetTab])
    setCopiedSnippet(true)
    setTimeout(() => setCopiedSnippet(false), 1600)
  }

  return (
    <div
      ref={rootRef}
      className="@container min-h-full bg-[#070910] text-slate-100"
      style={{ fontFamily: '"Geist", "Hanken Grotesk", sans-serif' }}
    >
      {/* Sticky Header + Scroll Progress Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#070910]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 @2xl:px-6">
          <div className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950">
              <Zap className="h-4 w-4" />
            </span>
            <span>PulseCloud</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <a href="#motion-pipeline" className="hidden text-slate-400 hover:text-white @2xl:inline">
              Architecture
            </a>
            <a
              href="#motion-pricing"
              className="rounded-lg bg-cyan-400 px-3.5 py-2 font-semibold text-slate-950 transition-transform hover:scale-105"
            >
              Estimate Cluster
            </a>
          </div>
        </div>
        <div className="h-0.5 w-full bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-[width] duration-75"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-14 pt-16 text-center @2xl:px-6 @2xl:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]"
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[0.7rem] text-cyan-300">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-cyan-400" />
            3D Bento Tilt · Animated Pipeline · Dynamic Pricing
          </span>
          <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight text-white @2xl:text-5xl @4xl:text-6xl">
            Deploy containers &amp; web apps with{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
              zero-friction edge routing.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 @2xl:text-base">
            Interactive SaaS hosting product demo showcasing scroll progress tracking, 3D tilt cards,
            animated request routing, config snippet switching, and live cost calculation.
          </p>
        </div>
      </section>

      {/* Interactive Request Pipeline */}
      <section id="motion-pipeline" className="mx-auto max-w-6xl px-4 pb-12 @2xl:px-6">
        <div className="rounded-2xl border border-slate-800 bg-[#0d111a]/80 p-5 @2xl:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Interactive Request Flow · Click Stage
            </span>
            <span className="font-mono text-xs text-emerald-400">
              {PIPELINE_STAGES[stageIdx].metric}
            </span>
          </div>

          <div className="mt-5 grid gap-3 @md:grid-cols-2 @4xl:grid-cols-4">
            {PIPELINE_STAGES.map((stage, i) => {
              const active = i === stageIdx
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setStageIdx(i)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    active
                      ? 'border-cyan-400 bg-cyan-400/10'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[0.65rem]">
                    <span className="text-slate-400">STAGE 0{i + 1}</span>
                    <span className={active ? 'text-cyan-300' : 'text-slate-500'}>
                      {stage.metric}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-bold text-white">{stage.label}</div>
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#070910] p-4 text-xs leading-relaxed text-slate-300">
            <Database className="h-4 w-4 shrink-0 text-cyan-400" />
            <span>{PIPELINE_STAGES[stageIdx].detail}</span>
          </div>
        </div>
      </section>

      {/* Interactive 3D Tilt Bento Grid */}
      <section className="mx-auto max-w-6xl px-4 pb-14 @2xl:px-6">
        <div className="grid gap-5 @4xl:grid-cols-3">
          <TiltBentoCard className="@4xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                <Globe2 className="h-4 w-4" />
                <span>LIVE REGION LATENCY PROBE</span>
              </div>
              <button
                type="button"
                onClick={runProbe}
                className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200 transition-colors hover:bg-cyan-400/20"
              >
                {probing ? 'Probing...' : 'Re-run Ping'}
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {REGIONS.map((region, idx) => {
                const ms = Math.max(8, region.ms + (idx === activeRegion ? jitter : 0))
                const widthPct = Math.min(100, (ms / 180) * 100)
                return (
                  <button
                    key={region.code}
                    type="button"
                    onClick={() => setActiveRegion(idx)}
                    className={`block w-full rounded-xl border p-3 text-left transition-colors ${
                      activeRegion === idx
                        ? 'border-cyan-400/60 bg-slate-900/90'
                        : 'border-slate-800/80 bg-slate-950/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">
                        {region.name}{' '}
                        <span className="ml-1 font-mono text-slate-500">{region.code}</span>
                      </span>
                      <span className="font-mono text-emerald-400">{ms} ms</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </TiltBentoCard>

          <div className="grid gap-5 @2xl:grid-cols-2 @4xl:grid-cols-1">
            <TiltBentoCard className="relative overflow-hidden p-0">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={assetUrl('images/server-rack.jpg')}
                  alt="Managed edge cluster hardware"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d111a] via-[#0d111a]/45 to-transparent" />
                <div className="absolute bottom-3 left-5 flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  <span>ZERO-PORT EDGE INGRESS</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white">Zero-Port Tunneling</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Expose internal web apps and dashboards safely over encrypted outbound tunnels
                  without opening raw firewall ports.
                </p>
              </div>
            </TiltBentoCard>

            <TiltBentoCard>
              <Activity className="h-5 w-5 text-cyan-400" />
              <h3 className="mt-4 text-lg font-bold text-white">Automated Uptime Checks</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Continuous HTTP, TLS, and container health checks with instant alerts before users
                notice downtime.
              </p>
            </TiltBentoCard>
          </div>
        </div>
      </section>

      {/* Config Snippet Switcher */}
      <section className="mx-auto max-w-6xl px-4 pb-14 @2xl:px-6">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0d111a]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-cyan-400" />
              <div className="flex gap-1">
                {(Object.keys(CONFIG_SNIPPETS) as SnippetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSnippetTab(key)}
                    className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                      snippetTab === key
                        ? 'bg-cyan-400/15 text-cyan-300'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={copySnippet}
              className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300 hover:text-white"
            >
              {copiedSnippet ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-300">
            {CONFIG_SNIPPETS[snippetTab]}
          </pre>
        </div>
      </section>

      {/* Interactive Cluster Pricing Calculator */}
      <section id="motion-pricing" className="mx-auto max-w-4xl px-4 pb-20 @2xl:px-6">
        <div className="rounded-2xl border border-slate-800 bg-[#0d111a] p-6 @2xl:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                Interactive Estimator
              </div>
              <h2 className="mt-1 text-2xl font-bold text-white">Scale nodes &amp; add-ons</h2>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 p-1 text-xs">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-full px-3.5 py-1.5 font-semibold transition-colors ${
                  !annual ? 'bg-cyan-400 text-slate-950' : 'text-slate-400'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`rounded-full px-3.5 py-1.5 font-semibold transition-colors ${
                  annual ? 'bg-cyan-400 text-slate-950' : 'text-slate-400'
                }`}
              >
                Annual (Save 22%)
              </button>
            </div>
          </div>

          <div className="mt-7 grid items-center gap-8 @2xl:grid-cols-2">
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Managed Nodes / LXC Hosts</span>
                <span className="font-mono font-bold text-cyan-300">{nodes} nodes</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={nodes}
                onChange={(e) => setNodes(Number(e.target.value))}
                className="mt-4 w-full accent-cyan-400"
              />

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setBackupAddon((b) => !b)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                    backupAddon
                      ? 'border-cyan-400/60 bg-cyan-400/10 text-white'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400'
                  }`}
                >
                  <span>Automated Proxmox Snapshots</span>
                  <span className="font-mono">+$8/mo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTunnelAddon((t) => !t)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                    tunnelAddon
                      ? 'border-cyan-400/60 bg-cyan-400/10 text-white'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400'
                  }`}
                >
                  <span>Dedicated Edge Ingress SLA</span>
                  <span className="font-mono">+$12/mo</span>
                </button>
              </div>

              <ul className="mt-5 space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{nodes * 4} vCPU · {nodes * 8} GB ECC RAM</span>
                </li>
                <li className="flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Tailscale mesh + Cloudflare Tunnel included</span>
                </li>
                <li className="flex items-center gap-2">
                  <Server className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Docker Compose orchestration ready</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#070910] p-6 text-center">
              <div className="font-mono text-xs text-slate-400">ESTIMATED PLAN</div>
              <div className="mt-2 text-5xl font-bold tracking-tight text-white">
                ${monthlyTotal}
                <span className="text-base font-normal text-slate-400">/mo</span>
              </div>
              <div className="mt-2 font-mono text-xs text-emerald-400">
                ${pricePerNode}/node + ${addonsCost} add-ons · {annual ? 'annual' : 'monthly'}
              </div>
              <button
                type="button"
                onClick={runProbe}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition-transform hover:scale-[1.02]"
              >
                <span>Simulate Provisioning</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
