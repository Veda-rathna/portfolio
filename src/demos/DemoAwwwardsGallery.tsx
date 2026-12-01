import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react'
import { assetUrl } from '../utils/assets'

interface ShowcaseEntry {
  id: string
  title: string
  studio: string
  category: 'WebGL' | 'SaaS' | 'Editorial' | 'Infra'
  date: string
  design: number
  usability: number
  creativity: number
  dev: number
  votes: number
  image: string
  palette: [string, string, string]
  summary: string
  architecture: string
}

const INITIAL_ENTRIES: ShowcaseEntry[] = [
  {
    id: 'kinetix-grid',
    title: 'Kinetix Architectural Index',
    studio: 'Monolith Digital (Concept)',
    category: 'Editorial',
    date: 'DEC 2026',
    design: 9.1,
    usability: 8.8,
    creativity: 9.0,
    dev: 8.8,
    votes: 42,
    image: assetUrl('images/editorial-architecture.jpg'),
    palette: ['#18181b', '#f4f4f0', '#00d084'],
    summary: 'Asymmetric grid magazine layout pairing stark neo-grotesque typography with tactile micro-transitions.',
    architecture: 'Container-query editorial grid with zero-CLS optical font loading.',
  },
  {
    id: 'pulse-edge',
    title: 'PulseEdge Compute Cloud',
    studio: 'Veda UI Lab (Concept)',
    category: 'Infra',
    date: 'NOV 2026',
    design: 8.7,
    usability: 9.1,
    creativity: 8.5,
    dev: 8.9,
    votes: 38,
    image: assetUrl('images/server-rack.jpg'),
    palette: ['#090d16', '#22d3ee', '#e2e8f0'],
    summary: 'Edge infrastructure landing experience with interactive latency probes and responsive bento modules.',
    architecture: 'GPU-accelerated pointer tilt cards + live WebSocket ping simulation.',
  },
  {
    id: 'solaris-spatial',
    title: 'Solaris Orbital Atlas',
    studio: 'Horizon Works (Concept)',
    category: 'WebGL',
    date: 'NOV 2026',
    design: 9.2,
    usability: 8.6,
    creativity: 9.4,
    dev: 9.0,
    votes: 64,
    image: assetUrl('images/space-orbit.jpg'),
    palette: ['#060b16', '#288bff', '#fc3d21'],
    summary: 'Real-time canvas starfield and mission telemetry narrative built for smooth 60fps interaction.',
    architecture: 'High-DPI HTML5 Canvas starfield coupled with React telemetry HUD.',
  },
  {
    id: 'ledger-flow',
    title: 'LedgerFlow Financial OS',
    studio: 'Northstar Systems (Concept)',
    category: 'SaaS',
    date: 'OCT 2026',
    design: 8.6,
    usability: 9.0,
    creativity: 8.3,
    dev: 8.7,
    votes: 29,
    image: assetUrl('images/studio-workspace.jpg'),
    palette: ['#111111', '#aaee33', '#ffffff'],
    summary: 'High-clarity financial exception review workbench with deterministic rule badges and clean tables.',
    architecture: 'Keyboard-driven triage queue backed by typed Pydantic schemas.',
  },
  {
    id: 'proxmox-atlas',
    title: 'NodeMesh Cluster UI',
    studio: 'Homelab Studio (Concept)',
    category: 'Infra',
    date: 'OCT 2026',
    design: 8.5,
    usability: 9.2,
    creativity: 8.4,
    dev: 8.8,
    votes: 51,
    image: assetUrl('images/space-nebula.jpg'),
    palette: ['#0b0d0f', '#d9663d', '#ede8dc'],
    summary: 'Self-hosted container and LXC orchestration interface built around clarity, speed, and zero clutter.',
    architecture: 'Live SVG sparklines, container power actions, and split log streaming.',
  },
  {
    id: 'atelier-type',
    title: 'Foundry Type Specimen 09',
    studio: 'Grotesk Press (Concept)',
    category: 'Editorial',
    date: 'SEP 2026',
    design: 9.0,
    usability: 8.7,
    creativity: 9.1,
    dev: 8.6,
    votes: 33,
    image: assetUrl('images/editorial-studio.jpg'),
    palette: ['#141414', '#ffffff', '#ff4d00'],
    summary: 'Interactive variable-font specimen showcase featuring smooth optical sizing and contrast rules.',
    architecture: 'Fluid clamp() type hierarchy and high-contrast print-inspired layout.',
  },
]

function avgScore(e: ShowcaseEntry) {
  return (e.design + e.usability + e.creativity + e.dev) / 4
}

export function DemoAwwwardsGallery() {
  const [entries, setEntries] = useState<ShowcaseEntry[]>(INITIAL_ENTRIES)
  const [filter, setFilter] = useState<'All' | ShowcaseEntry['category']>('All')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<'score' | 'votes'>('score')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [inspectId, setInspectId] = useState<string | null>(null)
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({})
  const [copiedHex, setCopiedHex] = useState<string | null>(null)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = entries.filter((e) => {
      const matchCat = filter === 'All' || e.category === filter
      const matchQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.studio.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
      return matchCat && matchQ
    })
    return sortBy === 'score'
      ? [...base].sort((a, b) => avgScore(b) - avgScore(a))
      : [...base].sort((a, b) => b.votes - a.votes)
  }, [entries, filter, query, sortBy])

  const sotd = entries[2]
  const inspecting = entries.find((e) => e.id === inspectId) ?? null

  const castVote = (id: string) => {
    if (votedIds[id]) return
    setVotedIds((prev) => ({ ...prev, [id]: true }))
    setEntries((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              votes: e.votes + 1,
              design: Math.min(9.9, Number((e.design + 0.1).toFixed(1))),
              creativity: Math.min(9.9, Number((e.creativity + 0.1).toFixed(1))),
            }
          : e,
      ),
    )
  }

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex)
    setCopiedHex(hex)
    setTimeout(() => setCopiedHex(null), 1500)
  }

  return (
    <div
      className="@container min-h-full bg-[#f6f6f4] text-[#111111]"
      style={{ fontFamily: '"Space Grotesk", "Hanken Grotesk", sans-serif' }}
    >
      {/* Top Editorial Header */}
      <header className="sticky top-0 z-20 border-b border-black/10 bg-[#f6f6f4]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 @2xl:px-6">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold tracking-tight">W.INDEX</span>
            <span className="hidden rounded-full bg-[#111111] px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-[#aaee33] @2xl:inline-block">
              Editorial Jury Index
            </span>
          </div>

          <div className="flex max-w-xs flex-1 items-center gap-2 rounded-full border border-black/15 bg-white px-3 py-1.5">
            <Search className="h-3.5 w-3.5 shrink-0 text-black/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sites..."
              className="w-full bg-transparent text-xs text-black placeholder:text-black/40 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setInspectId(sotd.id)}
            className="hidden rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#00d084] hover:text-black @md:inline-block"
          >
            Inspect SOTD
          </button>
        </div>
      </header>

      {/* SOTD Hero Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 @2xl:px-6 @2xl:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-black/60">
          <span className="inline-flex items-center gap-2">
            <Award className="h-4 w-4 text-[#00a86b]" />
            Site of the Day · Concept Gallery
          </span>
          <span>Jury Score {avgScore(sotd).toFixed(2)} / 10</span>
        </div>

        <h1 className="mt-3 text-balance text-3xl font-bold tracking-[-0.03em] text-[#111111] @2xl:text-5xl @4xl:text-7xl">
          {sotd.title}
        </h1>

        <div className="mt-6 grid gap-5 @4xl:grid-cols-[1.45fr_0.55fr]">
          <button
            type="button"
            onClick={() => setInspectId(sotd.id)}
            className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-black/10 bg-[#060b16] p-6 text-left transition-transform duration-500 hover:-translate-y-1 @2xl:aspect-[16/9] @2xl:p-8"
          >
            <img
              src={sotd.image}
              alt={sotd.title}
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#aaee33] px-3 py-1 text-xs font-bold text-black">
                  SOTD · {avgScore(sotd).toFixed(2)}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div>
                <div className="text-[0.68rem] uppercase tracking-widest text-white/60">
                  {sotd.studio}
                </div>
                <div className="mt-1.5 max-w-md text-lg font-bold text-white @2xl:text-2xl">
                  {sotd.summary}
                </div>
              </div>
            </div>
          </button>

          <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 @2xl:p-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-black/50">
                Jury Breakdown
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { label: 'Design', val: sotd.design },
                  { label: 'Usability', val: sotd.usability },
                  { label: 'Creativity', val: sotd.creativity },
                  { label: 'Development', val: sotd.dev },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between text-xs font-medium">
                      <span>{metric.label}</span>
                      <span className="font-bold">{metric.val.toFixed(1)}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                      <div
                        className="h-full rounded-full bg-[#111111] transition-all duration-500"
                        style={{ width: `${metric.val * 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => castVote(sotd.id)}
              disabled={Boolean(votedIds[sotd.id])}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#00d084] hover:text-black disabled:bg-[#aaee33] disabled:text-black"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{votedIds[sotd.id] ? `Voted (${sotd.votes})` : `Cast Jury Vote (${sotd.votes})`}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="overflow-hidden border-y border-black/10 bg-[#111111] py-3 text-white">
        <div className="animate-marquee gap-8 text-xs font-semibold uppercase tracking-[0.22em]">
          {[
            'SITE OF THE DAY',
            'NOMINEES',
            'WEBGL & CANVAS',
            'EDITORIAL GRIDS',
            'DEVELOPER AWARD',
            'SITE OF THE DAY',
            'NOMINEES',
            'WEBGL & CANVAS',
            'EDITORIAL GRIDS',
            'DEVELOPER AWARD',
          ].map((word, idx) => (
            <span key={`${word}-${idx}`} className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#aaee33]" />
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Filter & View Mode Toolbar */}
      <section className="mx-auto max-w-6xl px-4 py-12 @2xl:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Editorial', 'Infra', 'WebGL', 'SaaS'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === cat
                    ? 'bg-[#111111] text-white'
                    : 'border border-black/15 bg-white text-black/70 hover:border-black/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSortBy((s) => (s === 'score' ? 'votes' : 'score'))}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-black/80 hover:border-black"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{sortBy === 'score' ? 'Top Score' : 'Most Voted'}</span>
            </button>

            <div className="flex rounded-full border border-black/15 bg-white p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                title="Grid view"
                className={`rounded-full p-1.5 ${
                  viewMode === 'grid' ? 'bg-[#111111] text-white' : 'text-black/50'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                title="Editorial list view"
                className={`rounded-full p-1.5 ${
                  viewMode === 'list' ? 'bg-[#111111] text-white' : 'text-black/50'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Grid vs Editorial List */}
        {viewMode === 'grid' ? (
          <div className="mt-7 grid gap-5 @2xl:grid-cols-2 @4xl:grid-cols-3">
            {list.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setInspectId(entry.id)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div
                  className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-5"
                  style={{ backgroundColor: entry.palette[0] }}
                >
                  <img
                    src={entry.image}
                    alt={entry.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-black"
                      style={{ backgroundColor: entry.palette[2] }}
                    >
                      {entry.category}
                    </span>
                    <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-xs font-bold text-white backdrop-blur">
                      {avgScore(entry).toFixed(2)}
                    </span>
                  </div>
                  <div className="relative z-10 text-lg font-bold text-white">{entry.title}</div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs leading-relaxed text-black/65">{entry.summary}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3 text-xs">
                    <span className="font-semibold text-black">{entry.studio}</span>
                    <span className="text-black/50">{entry.votes} votes</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-7 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
            {list.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setInspectId(entry.id)}
                className="flex w-full flex-wrap items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.03]"
              >
                <div className="min-w-[200px] flex-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: entry.palette[2] }}
                    />
                    <span className="font-bold text-black">{entry.title}</span>
                    <span className="rounded-full bg-black/5 px-2 py-0.5 text-[0.65rem] font-semibold">
                      {entry.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-black/60">{entry.architecture}</p>
                </div>

                <div className="flex items-center gap-5 text-xs">
                  <span className="font-mono font-bold text-black">
                    {avgScore(entry).toFixed(2)} / 10
                  </span>
                  <span className="text-black/50">{entry.votes} votes</span>
                  <ArrowUpRight className="h-4 w-4 text-black/40" />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Quick-Inspect Modal with Interactive Voting & Palette Copy */}
      {inspecting && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setInspectId(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#aaee33] px-2.5 py-0.5 text-[0.65rem] font-bold uppercase">
                  {inspecting.category} · {avgScore(inspecting).toFixed(2)}
                </span>
                <h3 className="mt-2 text-2xl font-bold">{inspecting.title}</h3>
                <p className="text-xs text-black/60">{inspecting.studio}</p>
              </div>
              <button
                type="button"
                onClick={() => setInspectId(null)}
                className="rounded-full p-1.5 text-black/60 hover:bg-black/5 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-black/10">
              <img
                src={inspecting.image}
                alt={inspecting.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-black/75">{inspecting.summary}</p>
            <div className="mt-3 rounded-lg bg-black/5 p-3 text-xs text-black/75">
              <span className="font-semibold text-black">Architecture: </span>
              {inspecting.architecture}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-black/60">Click to copy palette:</span>
              {inspecting.palette.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => copyHex(hex)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-2.5 py-1 font-mono text-[0.68rem] hover:border-black"
                >
                  <span className="h-3 w-3 rounded-full border border-black/15" style={{ background: hex }} />
                  <span>{copiedHex === hex ? 'Copied' : hex}</span>
                  {copiedHex === hex ? (
                    <Check className="h-3 w-3 text-[#00a86b]" />
                  ) : (
                    <Copy className="h-3 w-3 text-black/40" />
                  )}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
              <span className="text-xs text-black/60">Community votes: {inspecting.votes}</span>
              <button
                type="button"
                onClick={() => castVote(inspecting.id)}
                disabled={Boolean(votedIds[inspecting.id])}
                className="rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#00d084] hover:text-black disabled:bg-[#aaee33] disabled:text-black"
              >
                {votedIds[inspecting.id] ? 'Vote Recorded ✓' : '+1 Vote'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
