import { useEffect, useState, type FormEvent } from 'react'
import {
  Activity,
  Camera,
  HardDrive,
  Network,
  Play,
  RotateCw,
  Server,
  Shield,
  Square,
  Terminal,
} from 'lucide-react'
import { assetUrl } from '../utils/assets'

interface ServiceContainer {
  id: string
  name: string
  runtime: string
  host: string
  domain: string
  cpu: number
  memMb: number
  status: 'running' | 'restarting' | 'stopped'
  logs: string[]
}

interface TunnelRoute {
  hostname: string
  target: string
  access: string
  active: boolean
}

interface SnapshotRecord {
  id: string
  unit: string
  timestamp: string
  size: string
}

const INITIAL_SERVICES: ServiceContainer[] = [
  {
    id: 'cloudflared',
    name: 'cloudflared',
    runtime: 'LXC 101',
    host: 'pve-node-01',
    domain: 'edge-tunnel.internal',
    cpu: 1.8,
    memMb: 64,
    status: 'running',
    logs: [
      'INF Registered tunnel connection connIndex=0 location=maa01',
      'INF Updated ingress rules: 4 routes active',
      'INF QUIC transport healthy · 0 dropped frames',
    ],
  },
  {
    id: 'uptime-kuma',
    name: 'uptime-kuma',
    runtime: 'Docker',
    host: 'lxc-apps-02',
    domain: 'status.homelab.local',
    cpu: 3.1,
    memMb: 210,
    status: 'running',
    logs: [
      '[MONITOR] Navidrome Subsonic API -> 200 OK (18ms)',
      '[MONITOR] Immich Web UI -> 200 OK (24ms)',
      '[MONITOR] Ollama Local Inference -> 200 OK (11ms)',
    ],
  },
  {
    id: 'navidrome',
    name: 'navidrome',
    runtime: 'Docker',
    host: 'lxc-media-03',
    domain: 'music.homelab.local',
    cpu: 4.5,
    memMb: 340,
    status: 'running',
    logs: [
      'INFO Scanner completed: 0 errors, FLAC library indexed',
      'INFO Subsonic API client authenticated',
      'INFO Transcode cache clean (142 MB)',
    ],
  },
  {
    id: 'adguard',
    name: 'adguard-home',
    runtime: 'LXC 102',
    host: 'pve-node-01',
    domain: 'dns.homelab.local',
    cpu: 2.2,
    memMb: 118,
    status: 'running',
    logs: [
      'DNS-over-HTTPS upstream resolver healthy (11ms)',
      'Blocked 18.4% tracker queries in last 24h',
      'Local split-DNS *.homelab.local active',
    ],
  },
  {
    id: 'ollama',
    name: 'ollama-node',
    runtime: 'Docker GPU',
    host: 'pve-node-01',
    domain: 'llm.tailnet.ts.net',
    cpu: 12.4,
    memMb: 2480,
    status: 'running',
    logs: [
      'Model runner standby · local embeddings ready',
      'Tailscale ACL verified for internal RAG clients',
      'Health endpoint /api/tags -> 200 OK',
    ],
  },
]

const INITIAL_ROUTES: TunnelRoute[] = [
  { hostname: 'status.homelab.local', target: 'http://10.10.20.12:3001', access: 'Public (TLS)', active: true },
  { hostname: 'music.homelab.local', target: 'http://10.10.20.15:4533', access: 'Cloudflare Access', active: true },
  { hostname: 'photos.homelab.local', target: 'http://10.10.20.18:2283', access: 'Tailscale + Access', active: true },
  { hostname: 'llm.tailnet.ts.net', target: 'http://10.10.20.10:11434', access: 'Tailnet ACL Only', active: true },
]

const INITIAL_SNAPSHOTS: SnapshotRecord[] = [
  { id: 'snap-101-a', unit: 'LXC 101 (cloudflared)', timestamp: '2026-12-01 04:00 UTC', size: '412 MB' },
  { id: 'snap-102-a', unit: 'LXC 102 (adguard-home)', timestamp: '2026-12-01 04:05 UTC', size: '680 MB' },
  { id: 'snap-apps-b', unit: 'LXC 104 (docker-apps)', timestamp: '2026-11-30 23:30 UTC', size: '4.8 GB' },
]

type CockpitView = 'overview' | 'tunnels' | 'storage' | 'shell'

export function DemoHomelabCockpit() {
  const [view, setView] = useState<CockpitView>('overview')
  const [services, setServices] = useState<ServiceContainer[]>(INITIAL_SERVICES)
  const [routes, setRoutes] = useState<TunnelRoute[]>(INITIAL_ROUTES)
  const [snapshots, setSnapshots] = useState<SnapshotRecord[]>(INITIAL_SNAPSHOTS)
  const [selectedId, setSelectedId] = useState('cloudflared')
  const [cpuSeries, setCpuSeries] = useState<number[]>([22, 25, 24, 29, 27, 31, 28, 26, 30, 27, 25, 28])
  const [netSeries, setNetSeries] = useState<number[]>([38, 44, 41, 52, 48, 63, 55, 49, 58, 54, 46, 51])
  const [logFilter, setLogFilter] = useState('')
  const [shellInput, setShellInput] = useState('')
  const [shellHistory, setShellHistory] = useState<string[]>([
    '$ pct list',
    'VMID   Status     Lock   Name',
    '101    running           cloudflared',
    '102    running           adguard-home',
    '104    running           docker-apps',
  ])

  useEffect(() => {
    const timer = setInterval(() => {
      setCpuSeries((prev) => {
        const last = prev[prev.length - 1]
        const next = Math.max(14, Math.min(68, Math.round(last + (Math.random() * 10 - 5))))
        return [...prev.slice(1), next]
      })
      setNetSeries((prev) => {
        const last = prev[prev.length - 1]
        const next = Math.max(18, Math.min(92, Math.round(last + (Math.random() * 14 - 7))))
        return [...prev.slice(1), next]
      })
    }, 1200)
    return () => clearInterval(timer)
  }, [])

  const selected = services.find((s) => s.id === selectedId) ?? services[0]
  const runningCount = services.filter((s) => s.status === 'running').length

  const restartService = (id: string) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: 'restarting',
              logs: [...s.logs, `[OPS] Restart requested for ${s.name}...`],
            }
          : s,
      ),
    )
    setTimeout(() => {
      setServices((prev) =>
        prev.map((s) =>
          s.id === id
            ? {
                ...s,
                status: 'running',
                logs: [...s.logs, `[OPS] ${s.name} healthy and serving requests.`],
              }
            : s,
        ),
      )
    }, 900)
  }

  const togglePower = (id: string) => {
    setServices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s
        const nextStatus = s.status === 'stopped' ? 'running' : 'stopped'
        return {
          ...s,
          status: nextStatus,
          logs: [...s.logs, `[OPS] State changed -> ${nextStatus.toUpperCase()}`],
        }
      }),
    )
  }

  const takeSnapshot = (unitName: string) => {
    const now = new Date()
    const stamp = `${now.toISOString().slice(0, 16).replace('T', ' ')} UTC`
    setSnapshots((prev) => [
      {
        id: `snap-${Date.now()}`,
        unit: unitName,
        timestamp: stamp,
        size: `${Math.floor(Math.random() * 600 + 350)} MB`,
      },
      ...prev,
    ])
  }

  const runShellCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim()
    if (!cmd) return
    if (cmd === 'clear') {
      setShellHistory([])
      return
    }
    let out: string[] = []
    if (cmd === 'help') {
      out = ['Available commands: pct list | docker ps | df -h | uptime | clear']
    } else if (cmd === 'pct list') {
      out = [
        'VMID   Status     Name',
        '101    running    cloudflared',
        '102    running    adguard-home',
        '104    running    docker-apps',
      ]
    } else if (cmd === 'docker ps') {
      out = services.map((s) => `${s.name.padEnd(16)} ${s.status.padEnd(12)} ${s.runtime}`)
    } else if (cmd === 'df -h') {
      out = [
        'Filesystem      Size  Used Avail Use% Mounted on',
        '/dev/nvme0n1p2  930G  418G  512G  45% /',
        'rpool/lxc       1.8T  720G  1.1T  40% /var/lib/vz',
      ]
    } else if (cmd === 'uptime') {
      out = [`up 47 days, 14:22, load average: ${(cpuSeries[cpuSeries.length - 1] / 25).toFixed(2)}, 0.94, 0.88`]
    } else {
      out = [`cockpit: command '${cmd}' not in read-only allowlist. Type 'help'.`]
    }
    setShellHistory((prev) => [...prev, `$ ${cmd}`, ...out].slice(-18))
  }

  const handleShellSubmit = (e: FormEvent) => {
    e.preventDefault()
    runShellCommand(shellInput)
    setShellInput('')
  }

  const toPoints = (arr: number[], maxVal: number) =>
    arr.map((val, i) => `${(i / (arr.length - 1)) * 220},${56 - (val / maxVal) * 48}`).join(' ')

  const visibleLogs = selected.logs.filter(
    (l) => !logFilter.trim() || l.toLowerCase().includes(logFilter.toLowerCase()),
  )

  return (
    <div className="@container min-h-full bg-[#0b0d0f] p-4 font-mono text-[#ede8dc] @2xl:p-7">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Cluster Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262b30] pb-4">
          <div>
            <div className="flex items-center gap-2 text-[0.7rem] text-[#d9663d]">
              <Server className="h-4 w-4" />
              <span>PROXMOX VE 9.x // HOMELAB COCKPIT</span>
            </div>
            <h1 className="mt-1 font-display text-xl font-semibold text-white @2xl:text-2xl">
              pve-node-01 · Self-Hosted Control Plane
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md border border-[#262b30] bg-[#121518] px-3 py-1.5 text-emerald-400">
              ● {runningCount}/{services.length} online
            </span>
            <span className="rounded-md border border-[#262b30] bg-[#121518] px-3 py-1.5 text-[#8a929b]">
              Tailscale: Connected
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#262b30] bg-[#121518] p-1 text-xs">
          {(
            [
              { id: 'overview', label: 'Cluster & Units' },
              { id: 'tunnels', label: 'Tunnel Routes' },
              { id: 'storage', label: 'Snapshots & Storage' },
              { id: 'shell', label: 'Read-Only Shell' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setView(t.id)}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                view === t.id
                  ? 'bg-[#d9663d] font-semibold text-[#0b0d0f]'
                  : 'text-[#8a929b] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Telemetry Summary Cards */}
        <div className="grid gap-4 @2xl:grid-cols-3">
          <div className="rounded-xl border border-[#262b30] bg-[#121518] p-4">
            <div className="flex items-center justify-between text-xs text-[#8a929b]">
              <span>CLUSTER CPU LOAD</span>
              <Activity className="h-4 w-4 text-[#d9663d]" />
            </div>
            <div className="mt-2 flex items-end justify-between gap-4">
              <div className="text-2xl font-semibold text-white">
                {cpuSeries[cpuSeries.length - 1]}%
              </div>
              <svg viewBox="0 0 220 60" className="h-11 w-32">
                <polyline
                  fill="none"
                  stroke="#d9663d"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={toPoints(cpuSeries, 80)}
                />
              </svg>
            </div>
          </div>

          <div className="rounded-xl border border-[#262b30] bg-[#121518] p-4">
            <div className="flex items-center justify-between text-xs text-[#8a929b]">
              <span>TUNNEL THROUGHPUT</span>
              <Network className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 flex items-end justify-between gap-4">
              <div className="text-2xl font-semibold text-white">
                {netSeries[netSeries.length - 1]} Mbps
              </div>
              <svg viewBox="0 0 220 60" className="h-11 w-32">
                <polyline
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={toPoints(netSeries, 100)}
                />
              </svg>
            </div>
          </div>

          <div className="rounded-xl border border-[#262b30] bg-[#121518] p-4">
            <div className="flex items-center justify-between text-xs text-[#8a929b]">
              <span>LXC &amp; DOCKER MEMORY</span>
              <HardDrive className="h-4 w-4 text-[#8a929b]" />
            </div>
            <div className="mt-2 text-2xl font-semibold text-white">18.4 / 32 GB</div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#0b0d0f]">
              <div className="h-full w-[57%] rounded-full bg-emerald-400" />
            </div>
          </div>
        </div>

        {/* View 1: Overview & Units */}
        {view === 'overview' && (
          <div className="grid gap-5 @4xl:grid-cols-[1.25fr_0.75fr]">
            <div className="overflow-hidden rounded-xl border border-[#262b30] bg-[#121518]">
              <div className="flex items-center justify-between border-b border-[#262b30] px-4 py-3 text-xs text-[#8a929b]">
                <span>MANAGED CONTAINERS &amp; LXC UNITS</span>
                <span className="hidden @md:inline">SELECT TO INSPECT LOGS</span>
              </div>

              <div className="divide-y divide-[#262b30]">
                {services.map((svc) => {
                  const active = svc.id === selected.id
                  return (
                    <div
                      key={svc.id}
                      onClick={() => setSelectedId(svc.id)}
                      className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs transition-colors ${
                        active ? 'bg-[#d9663d]/10' : 'hover:bg-[#0b0d0f]/60'
                      }`}
                    >
                      <div className="min-w-[150px]">
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              svc.status === 'running'
                                ? 'bg-emerald-400'
                                : svc.status === 'restarting'
                                  ? 'animate-ping bg-[#d9663d]'
                                  : 'bg-[#5a646d]'
                            }`}
                          />
                          <span>{svc.name}</span>
                        </div>
                        <div className="mt-0.5 text-[0.68rem] text-[#8a929b]">
                          {svc.runtime} · {svc.domain}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-[0.7rem] text-[#c7c3ba]">
                        <span>{svc.status === 'stopped' ? '0.0%' : `${svc.cpu}%`}</span>
                        <span>{svc.status === 'stopped' ? '0 MB' : `${svc.memMb} MB`}</span>
                      </div>

                      <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => restartService(svc.id)}
                          className="inline-flex items-center gap-1 rounded border border-[#262b30] bg-[#0b0d0f] px-2.5 py-1 text-[0.68rem] text-[#c7c3ba] hover:border-[#d9663d] hover:text-white"
                        >
                          <RotateCw
                            className={`h-3 w-3 ${svc.status === 'restarting' ? 'animate-spin text-[#d9663d]' : ''}`}
                          />
                          <span>Restart</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => togglePower(svc.id)}
                          className="inline-flex items-center gap-1 rounded border border-[#262b30] bg-[#0b0d0f] px-2.5 py-1 text-[0.68rem] text-[#c7c3ba] hover:border-white/40 hover:text-white"
                        >
                          {svc.status === 'stopped' ? (
                            <>
                              <Play className="h-3 w-3 text-emerald-400" />
                              <span>Start</span>
                            </>
                          ) : (
                            <>
                              <Square className="h-3 w-3 text-[#8a929b]" />
                              <span>Stop</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col rounded-xl border border-[#262b30] bg-[#121518]">
              <div className="flex items-center justify-between border-b border-[#262b30] px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-2 text-white">
                  <Terminal className="h-3.5 w-3.5 text-[#d9663d]" />
                  logs://{selected.name}
                </span>
                <span className="text-[0.68rem] text-[#8a929b]">{selected.host}</span>
              </div>

              <div className="border-b border-[#262b30] p-3">
                <input
                  value={logFilter}
                  onChange={(e) => setLogFilter(e.target.value)}
                  placeholder="Filter unit logs..."
                  className="w-full rounded border border-[#262b30] bg-[#0b0d0f] px-3 py-1.5 text-xs text-white placeholder:text-[#5a646d] focus:border-[#d9663d] focus:outline-none"
                />
              </div>

              <div className="flex-1 space-y-2 p-4 text-[0.72rem] leading-relaxed text-[#c7c3ba]">
                {visibleLogs.map((line, i) => (
                  <div key={`${line}-${i}`} className="rounded bg-[#0b0d0f]/70 px-2.5 py-1.5">
                    <span className="mr-2 text-[#5a646d]">0{i + 1}</span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* View 2: Tunnel Ingress Table */}
        {view === 'tunnels' && (
          <div className="overflow-hidden rounded-xl border border-[#262b30] bg-[#121518]">
            <div className="flex items-center justify-between border-b border-[#262b30] px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-2 text-white">
                <Shield className="h-4 w-4 text-[#d9663d]" />
                CLOUDFLARE TUNNEL &amp; TAILSCALE INGRESS RULES
              </span>
              <span className="text-[#8a929b]">Click status to toggle route</span>
            </div>
            <div className="divide-y divide-[#262b30]">
              {routes.map((r, idx) => (
                <div
                  key={r.hostname}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{r.hostname}</div>
                    <div className="mt-0.5 text-[0.68rem] text-[#8a929b]">
                      Upstream: {r.target} · Policy: {r.access}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRoutes((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, active: !item.active } : item)),
                      )
                    }
                    className={`rounded-md border px-3 py-1 font-mono text-[0.68rem] transition-colors ${
                      r.active
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                        : 'border-[#d9663d]/50 bg-[#d9663d]/10 text-[#d9663d]'
                    }`}
                  >
                    {r.active ? '● Active' : 'Maintenance Mode'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View 3: Storage & Snapshots */}
        {view === 'storage' && (
          <div className="grid gap-5 @2xl:grid-cols-2">
            <div className="rounded-xl border border-[#262b30] bg-[#121518] p-5">
              <div className="mb-4 overflow-hidden rounded-lg border border-[#262b30]">
                <div className="relative aspect-[16/7] w-full">
                  <img
                    src={assetUrl('images/server-rack.jpg')}
                    alt="Physical homelab rack"
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121518] via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-3 font-mono text-[0.65rem] text-[#ede8dc]">
                    NODE HARDWARE // PVE-NODE-01
                  </span>
                </div>
              </div>
              <div className="text-xs text-[#8a929b]">ZFS / LVM-THIN POOLS</div>
              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <div className="flex justify-between">
                    <span>nvme-fast (LXC rootfs)</span>
                    <span className="text-white">418 / 930 GB</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-[#0b0d0f]">
                    <div className="h-full w-[45%] rounded-full bg-[#d9663d]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>rpool-media (Navidrome / Immich)</span>
                    <span className="text-white">720 / 1800 GB</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-[#0b0d0f]">
                    <div className="h-full w-[40%] rounded-full bg-emerald-400" />
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => takeSnapshot('LXC 104 (docker-apps)')}
                className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#d9663d]/60 bg-[#d9663d]/15 px-3.5 py-2 text-xs text-white hover:bg-[#d9663d]/25"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Create LXC Snapshot Now</span>
              </button>
            </div>

            <div className="rounded-xl border border-[#262b30] bg-[#121518] p-5">
              <div className="text-xs text-[#8a929b]">RECENT SNAPSHOTS ({snapshots.length})</div>
              <div className="mt-4 space-y-2.5 text-xs">
                {snapshots.map((snap) => (
                  <div
                    key={snap.id}
                    className="flex items-center justify-between rounded-lg border border-[#262b30] bg-[#0b0d0f] px-3 py-2.5"
                  >
                    <div>
                      <div className="font-semibold text-white">{snap.unit}</div>
                      <div className="text-[0.65rem] text-[#8a929b]">{snap.timestamp}</div>
                    </div>
                    <span className="text-[#d9663d]">{snap.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* View 4: Interactive Allowlisted Operator Shell */}
        {view === 'shell' && (
          <div className="rounded-xl border border-[#262b30] bg-[#121518] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262b30] pb-3 text-xs">
              <span className="text-white">Allowlisted Diagnostic Shell</span>
              <div className="flex flex-wrap gap-1.5">
                {['pct list', 'docker ps', 'df -h', 'uptime', 'clear'].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runShellCommand(cmd)}
                    className="rounded border border-[#262b30] bg-[#0b0d0f] px-2 py-0.5 text-[0.68rem] text-[#c7c3ba] hover:border-[#d9663d]"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 h-52 overflow-y-auto rounded-lg bg-[#0b0d0f] p-3 text-xs leading-relaxed text-[#c7c3ba]">
              {shellHistory.length === 0 ? (
                <div className="text-[#5a646d]">Console cleared. Type &apos;help&apos;.</div>
              ) : (
                shellHistory.map((line, i) => (
                  <div
                    key={`${line}-${i}`}
                    className={line.startsWith('$ ') ? 'text-[#d9663d]' : 'text-[#c7c3ba]'}
                  >
                    {line}
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleShellSubmit} className="mt-3 flex gap-2">
              <input
                value={shellInput}
                onChange={(e) => setShellInput(e.target.value)}
                placeholder="Run command (pct list, docker ps, df -h, uptime, help)..."
                className="flex-1 rounded border border-[#262b30] bg-[#0b0d0f] px-3 py-2 text-xs text-white placeholder:text-[#5a646d] focus:border-[#d9663d] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded bg-[#d9663d] px-4 py-2 text-xs font-semibold text-[#0b0d0f]"
              >
                Run
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
