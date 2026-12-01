import type { DemoSite } from '../data/demos'
import { assetUrl } from '../utils/assets'

const DEMO_THUMB_IMAGES: Record<string, string> = {
  'kinetic-dev': assetUrl('images/studio-workspace.jpg'),
  'curated-index': assetUrl('images/editorial-architecture.jpg'),
  'orbital-portal': assetUrl('images/space-orbit.jpg'),
  'pulse-cloud': assetUrl('images/server-rack.jpg'),
  'homelab-cockpit': assetUrl('images/server-rack.jpg'),
}

export function DemoPreviewThumb({ demo }: { demo: DemoSite }) {
  const img = DEMO_THUMB_IMAGES[demo.slug]

  switch (demo.slug) {
    case 'kinetic-dev':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#030712] p-4 font-sans text-white">
          <img src={img} alt={demo.title} className="absolute inset-0 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/55 to-transparent" />
          <div className="relative z-10 flex items-center justify-between text-[0.6rem] text-[#a5d8ff]">
            <span>VEDA.STUDIO</span>
            <span className="rounded-full border border-[#339af0]/40 bg-black/50 px-2 py-0.5">
              DM SANS
            </span>
          </div>
          <div className="relative z-10">
            <div className="text-sm font-bold leading-tight">
              Fast web experiences,{' '}
              <span className="bg-[#339af0]/30 px-1 text-[#a5d8ff]">engineered.</span>
            </div>
            <div className="mt-1.5 text-[0.58rem] text-slate-300">
              Theme Switcher · 4-Step Pipeline · Marquee
            </div>
          </div>
        </div>
      )

    case 'curated-index':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#f6f6f4] p-4 text-[#111111]">
          <div className="flex items-center justify-between text-[0.6rem] font-bold">
            <span>W.INDEX</span>
            <span className="rounded-full bg-[#111111] px-2 py-0.5 text-[#aaee33]">SOTD 9.04</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="relative col-span-2 overflow-hidden rounded-lg bg-[#060b16] p-2.5 text-[0.62rem] font-bold text-white">
              <img
                src={img}
                alt={demo.title}
                className="absolute inset-0 h-full w-full object-cover opacity-70"
              />
              <span className="relative z-10 drop-shadow">Kinetix Index</span>
            </div>
            <div className="rounded-lg border border-black/10 bg-white p-2 text-[0.55rem]">
              <div>Design 9.2</div>
              <div className="mt-1 text-[#00a86b]">Dev 9.0</div>
            </div>
          </div>
          <div className="text-[0.58rem] font-medium text-black/60">
            Editorial Cards · Jury Voting · Grid/List
          </div>
        </div>
      )

    case 'orbital-portal':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060b16] p-4 font-mono text-white">
          <img src={img} alt={demo.title} className="absolute inset-0 h-full w-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060b16] via-[#060b16]/45 to-transparent" />
          <div className="relative z-10 flex items-center justify-between text-[0.6rem] text-[#34e2e4]">
            <span>ORBITAL // PORTAL</span>
            <span className="text-[#00d084]">● NOMINAL</span>
          </div>
          <div className="relative z-10 text-xs font-bold leading-snug">
            Artemis Deep Relay
            <div className="mt-1 text-[0.58rem] font-normal text-slate-300">
              384,400 km · Spectral Lightbox
            </div>
          </div>
          <div className="relative z-10 rounded bg-white/95 px-2 py-1 text-[0.56rem] font-bold text-[#0b3d91]">
            SCIENCE &amp; MISSION BRIEFS
          </div>
        </div>
      )

    case 'pulse-cloud':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#070910] p-4 text-white">
          <img src={img} alt={demo.title} className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/65 to-transparent" />
          <div className="relative z-10 flex items-center justify-between font-mono text-[0.6rem] text-cyan-300">
            <span>PulseCloud</span>
            <span>MAA-01 · 14ms</span>
          </div>
          <div className="relative z-10 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-cyan-400/30 bg-[#0d111a]/85 p-2 text-[0.6rem]">
              <div className="text-slate-400">3D Tilt Bento</div>
              <div className="mt-1 font-bold text-cyan-300">Edge Routing</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0d111a]/85 p-2 text-[0.6rem]">
              <div className="text-slate-400">Estimator</div>
              <div className="mt-1 font-bold text-emerald-400">$50/mo</div>
            </div>
          </div>
          <div className="relative z-10 font-mono text-[0.58rem] text-slate-300">
            Pipeline Flow · YAML · Pricing
          </div>
        </div>
      )

    default:
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0b0d0f] p-4 font-mono text-[#ede8dc]">
          <img src={img} alt={demo.title} className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0f] via-[#0b0d0f]/75 to-transparent" />
          <div className="relative z-10 flex items-center justify-between text-[0.6rem]">
            <span className="text-[#d9663d]">PVE-NODE-01</span>
            <span className="text-emerald-400">● 5/5 ONLINE</span>
          </div>
          <div className="relative z-10 space-y-1 rounded border border-[#262b30] bg-[#121518]/90 p-2 text-[0.58rem]">
            <div className="flex justify-between">
              <span>cloudflared</span>
              <span className="text-emerald-400">LXC 101</span>
            </div>
            <div className="flex justify-between text-[#8a929b]">
              <span>uptime-kuma</span>
              <span>200 OK</span>
            </div>
          </div>
          <div className="relative z-10 text-[0.58rem] text-[#c7c3ba]">
            Sparklines · Tunnels · Shell
          </div>
        </div>
      )
  }
}
