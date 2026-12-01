import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  Globe,
  Layers,
  Menu,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import { assetUrl } from '../utils/assets'

const ACCENT_THEMES = {
  sky: { name: 'Electric Sky', primary: '#339af0', soft: '#a5d8ff', bgSoft: 'rgba(51,154,240,0.16)' },
  lime: { name: 'Kinetic Lime', primary: '#84cc16', soft: '#d9f99d', bgSoft: 'rgba(132,204,22,0.16)' },
  ember: { name: 'Warm Ember', primary: '#d9663d', soft: '#fed7aa', bgSoft: 'rgba(217,102,61,0.18)' },
} as const

type AccentKey = keyof typeof ACCENT_THEMES

const STACK_TABS = {
  Frontend: [
    { name: 'React 19', role: 'Component Architecture & State', metric: '99 Lighthouse' },
    { name: 'TypeScript', role: 'Strict End-to-End Type Safety', metric: 'Zero any' },
    { name: 'Tailwind CSS', role: 'Design Systems & Fluid Grids', metric: 'Responsive' },
    { name: 'Vite', role: 'Sub-Second HMR & Bundling', metric: '< 1s build' },
  ],
  'Hosting & Infra': [
    { name: 'Proxmox VE', role: 'VM & LXC Virtualization', metric: 'Node Cluster' },
    { name: 'Docker Compose', role: 'Reproducible Service Stacks', metric: 'Isolated' },
    { name: 'Cloudflare Tunnel', role: 'Zero-Port Public Ingress', metric: 'TLS Edge' },
    { name: 'Uptime Kuma', role: '24/7 Health & Latency Probes', metric: '99.9% Check' },
  ],
  Backend: [
    { name: 'FastAPI', role: 'Async Python REST & WebSockets', metric: 'OpenAPI' },
    { name: 'Django / DRF', role: 'Auth, Admin & Lifecycle Apps', metric: 'RBAC' },
    { name: 'PostgreSQL', role: 'Relational + pgvector Storage', metric: 'Indexed' },
    { name: 'Redis & Celery', role: 'Caching & Background Queues', metric: 'Async Jobs' },
  ],
} as const

type StackKey = keyof typeof STACK_TABS

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Architecture & Wireframe',
    detail: 'Map user flows, responsive breakpoints, and performance budgets before writing CSS.',
    artifact: 'Interactive prototype + data contract',
  },
  {
    step: '02',
    title: 'Design System & Motion',
    detail: 'Establish type scale, accessible contrast, and 60fps GPU-composited micro-interactions.',
    artifact: 'Tokenized Tailwind theme + UI kit',
  },
  {
    step: '03',
    title: 'Full-Stack Integration',
    detail: 'Connect typed React views to FastAPI/Django endpoints with optimistic states and validation.',
    artifact: 'Typed API client + error boundaries',
  },
  {
    step: '04',
    title: 'Containerized Hosting',
    detail: 'Ship via Docker Compose behind reverse proxy / Cloudflare Tunnel with automated health checks.',
    artifact: 'Zero-downtime deploy + Uptime monitor',
  },
]

const FEATURED = [
  {
    title: 'Telemetry Operator Console',
    tag: 'React · TypeScript · WebSockets',
    image: assetUrl('images/studio-workspace.jpg'),
    summary: 'Low-latency dashboard translating live node metrics and service states into clean operator controls.',
    deliverables: ['Real-time chart stream', 'Keyboard-first command bar', 'Role-gated actions'],
  },
  {
    title: 'Self-Hosted Media & API Stack',
    tag: 'Docker · FastAPI · SQLite',
    image: assetUrl('images/server-rack.jpg'),
    summary: 'Containerized queue processor with automated asset verification, metadata tagging, and library sync.',
    deliverables: ['Persistent job queue', 'Checksum verification', 'Subsonic API integration'],
  },
  {
    title: 'Document Intelligence Portal',
    tag: 'React · Tailwind · FastAPI',
    image: assetUrl('images/editorial-studio.jpg'),
    summary: 'Multi-step verification UI pairing structured PDF extraction with confidence-aware human review.',
    deliverables: ['Side-by-side PDF viewer', 'Deterministic math guardrails', 'Audit trail log'],
  },
]

const MARQUEE_ITEMS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'Proxmox VE',
  'Docker',
  'Cloudflare Tunnel',
  'Tailscale',
  'FastAPI',
  'Django',
  'PostgreSQL',
  'Linux',
]

export function DemoKineticStudio() {
  const [accent, setAccent] = useState<AccentKey>('sky')
  const [tab, setTab] = useState<StackKey>('Frontend')
  const [activeStep, setActiveStep] = useState(0)
  const [selectedWork, setSelectedWork] = useState(0)
  const [expandedBuild, setExpandedBuild] = useState<number | null>(0)
  const [mobileMenu, setMobileMenu] = useState(false)

  const theme = ACCENT_THEMES[accent]

  return (
    <div
      className="@container min-h-full bg-[#030712] text-[#e9ecef]"
      style={{ fontFamily: '"DM Sans", sans-serif' }}
    >
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="demo-marker-shape">
            <feTurbulence type="fractalNoise" baseFrequency="0 0.15" numOctaves="1" result="warp" />
            <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="16" in="SourceGraphic" in2="warp" />
          </filter>
        </defs>
      </svg>

      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#030712]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 @2xl:px-6">
          <div className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg ring-1"
              style={{
                backgroundColor: theme.bgSoft,
                color: theme.primary,
                borderColor: theme.primary,
              }}
            >
              <Code2 className="h-4 w-4" />
            </span>
            <span>VEDA.STUDIO</span>
          </div>

          <nav className="hidden items-center gap-5 text-xs font-medium text-slate-400 @2xl:flex">
            <a href="#kinetic-process" className="transition-colors hover:text-white">
              Process
            </a>
            <a href="#kinetic-stack" className="transition-colors hover:text-white">
              Capabilities
            </a>
            <a href="#kinetic-work" className="transition-colors hover:text-white">
              Builds
            </a>
          </nav>

          {/* Live Theme Accent Switcher */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/90 p-1">
              {(Object.keys(ACCENT_THEMES) as AccentKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAccent(key)}
                  title={`Switch theme to ${ACCENT_THEMES[key].name}`}
                  className={`h-4 w-4 rounded-full transition-transform ${
                    accent === key ? 'scale-110 ring-2 ring-white/80' : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: ACCENT_THEMES[key].primary }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenu((m) => !m)}
              aria-label="Toggle studio menu"
              className="rounded-lg border border-slate-800 p-1.5 text-slate-300 @2xl:hidden"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-slate-800 bg-[#070b14] px-4 py-3 text-xs @2xl:hidden">
            <div className="flex flex-col gap-2.5 text-slate-300">
              <a href="#kinetic-process" onClick={() => setMobileMenu(false)}>
                01 · Delivery Process
              </a>
              <a href="#kinetic-stack" onClick={() => setMobileMenu(false)}>
                02 · Capability Matrix
              </a>
              <a href="#kinetic-work" onClick={() => setMobileMenu(false)}>
                03 · Selected Builds
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-14 @2xl:px-6 @2xl:pb-20 @2xl:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[26rem] w-[38rem] -translate-x-1/2 rounded-full blur-[120px] transition-colors duration-500"
          style={{ backgroundColor: theme.bgSoft }}
        />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div
            className="animate-unblur inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-1.5 text-xs"
            style={{ color: theme.soft }}
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: theme.primary }} />
            <span>Kinetic Studio · Interactive Accent &amp; Motion</span>
          </div>

          <h1
            className="animate-unblur mt-6 text-balance text-3xl font-bold tracking-tight text-white @2xl:text-5xl @4xl:text-[4.2rem] @4xl:leading-[1.05]"
            style={{ animationDelay: '90ms' }}
          >
            Fast web experiences,{' '}
            <span className="relative inline-block px-2">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 -z-0 h-3.5 rounded transition-colors duration-500 @2xl:h-4"
                style={{
                  backgroundColor: theme.primary,
                  opacity: 0.36,
                  filter: 'url(#demo-marker-shape)',
                }}
              />
              <span className="relative z-10 transition-colors duration-500" style={{ color: theme.soft }}>
                engineered
              </span>
            </span>{' '}
            from UI to server.
          </h1>

          <p
            className="animate-unblur mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 @2xl:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            Switch accents in the header, inspect the interactive delivery pipeline, and toggle
            responsive Tablet/Mobile viewports to test fluid `@container` adaptation.
          </p>

          <div
            className="animate-unblur mt-8 flex flex-wrap justify-center gap-3"
            style={{ animationDelay: '260ms' }}
          >
            <a
              href="#kinetic-work"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: theme.primary }}
            >
              Explore Showcase
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#kinetic-process"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500"
            >
              View 4-Step Process
            </a>
          </div>
        </div>
      </section>

      {/* Continuous Marquee */}
      <div className="overflow-hidden border-y border-slate-800/80 bg-[#0f172a]/50 py-3.5">
        <div className="animate-marquee gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: theme.primary }} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive 4-Step Delivery Timeline */}
      <section id="kinetic-process" className="mx-auto max-w-6xl px-4 py-14 @2xl:px-6 @2xl:py-16">
        <div className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>
          Interactive Delivery Pipeline
        </div>
        <h2 className="mt-2 text-2xl font-bold text-white @2xl:text-3xl">
          How each web build goes live
        </h2>

        <div className="mt-6 grid gap-3 @2xl:grid-cols-2 @4xl:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => {
            const active = activeStep === idx
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                  active
                    ? 'bg-[#0f172a] -translate-y-0.5'
                    : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                }`}
                style={{ borderColor: active ? theme.primary : undefined }}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span style={{ color: theme.primary }}>{item.step}</span>
                  {active && <Check className="h-3.5 w-3.5" style={{ color: theme.primary }} />}
                </div>
                <div className="mt-2 text-base font-bold text-white">{item.title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                <div className="mt-4 rounded border border-slate-800 bg-[#030712]/80 px-2.5 py-1.5 font-mono text-[0.65rem] text-slate-300">
                  {item.artifact}
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Interactive Stack Switcher */}
      <section id="kinetic-stack" className="mx-auto max-w-6xl px-4 py-12 @2xl:px-6">
        <div className="flex flex-col justify-between gap-4 @2xl:flex-row @2xl:items-end">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>
              Capability Matrix
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white @2xl:text-3xl">
              Every layer of the web delivery stack
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-1">
            {(Object.keys(STACK_TABS) as StackKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  tab === key ? 'text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                }`}
                style={{ backgroundColor: tab === key ? theme.primary : 'transparent' }}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 @md:grid-cols-2 @4xl:grid-cols-4">
          {STACK_TABS[tab].map((item) => (
            <div
              key={item.name}
              className="group rounded-2xl border border-slate-800 bg-[#0f172a]/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-slate-600"
            >
              <div className="flex items-center justify-between">
                <span
                  className="rounded-md px-2.5 py-1 text-[0.68rem] font-semibold"
                  style={{ backgroundColor: theme.bgSoft, color: theme.soft }}
                >
                  {item.metric}
                </span>
                <Layers className="h-4 w-4 text-slate-600 transition-colors group-hover:text-white" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{item.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Interactive Showcase */}
      <section id="kinetic-work" className="mx-auto max-w-6xl px-4 pb-20 pt-8 @2xl:px-6">
        <div className="grid gap-8 @4xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>
              Interactive Case Switcher
            </div>
            <h2 className="text-2xl font-bold text-white @2xl:text-3xl">
              Expand any architecture card
            </h2>
            <div className="mt-4 space-y-3">
              {FEATURED.map((item, idx) => {
                const open = expandedBuild === idx
                return (
                  <div
                    key={item.title}
                    className={`rounded-xl border transition-all ${
                      selectedWork === idx
                        ? 'bg-[#0f172a]'
                        : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                    }`}
                    style={{ borderColor: selectedWork === idx ? theme.primary : undefined }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedWork(idx)
                        setExpandedBuild(open ? null : idx)
                      }}
                      className="flex w-full items-start justify-between gap-3 p-4 text-left"
                    >
                      <div>
                        <div className="text-xs font-medium" style={{ color: theme.soft }}>
                          {item.tag}
                        </div>
                        <div className="mt-1 text-base font-bold text-white">{item.title}</div>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {open && (
                      <div className="border-t border-slate-800/80 px-4 pb-4 pt-3">
                        <p className="text-xs leading-relaxed text-slate-400">{item.summary}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.deliverables.map((d) => (
                            <span
                              key={d}
                              className="rounded border border-slate-700 bg-[#030712] px-2 py-0.5 text-[0.65rem] text-slate-300"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0f172a] p-6 @2xl:p-8"
            style={{
              backgroundImage: `linear-gradient(135deg, ${theme.bgSoft}, rgba(15,23,42,0.95))`,
            }}
          >
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="inline-flex items-center gap-2 font-mono">
                <Terminal className="h-4 w-4" style={{ color: theme.primary }} />
                LIVE MODULE PREVIEW
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <Globe className="h-3.5 w-3.5" />
                Container-Query Ready
              </span>
            </div>

            <div className="my-5 overflow-hidden rounded-xl border border-slate-700/60 bg-[#030712]/85 backdrop-blur">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={FEATURED[selectedWork].image}
                  alt={FEATURED[selectedWork].title}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/30 to-transparent" />
                <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                  <Cpu className="h-4 w-4" style={{ color: theme.primary }} />
                  <span className="text-base font-bold text-white">
                    {FEATURED[selectedWork].title}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-slate-300">
                  {FEATURED[selectedWork].summary}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2.5 text-center text-xs">
                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                    <div className="text-slate-500">Render</div>
                    <div className="mt-1 font-bold text-white">60 FPS</div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                    <div className="text-slate-500">Hosting</div>
                    <div className="mt-1 font-bold" style={{ color: theme.soft }}>
                      Docker
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                    <div className="text-slate-500">Access</div>
                    <div className="mt-1 font-bold text-emerald-400">TLS Edge</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-400">
              Showcasing live theme switching, SVG displacement highlights, step progression, and
              accordion state.
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
