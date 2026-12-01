export interface DemoSite {
  slug: string
  num: string
  title: string
  shortName: string
  tagline: string
  styleLabel: string
  themeLabel: string
  highlights: string[]
  accentHex: string
  bgHex: string
}

export const DEMOS: DemoSite[] = [
  {
    slug: 'kinetic-dev',
    num: '01',
    title: 'Kinetic Studio Portfolio',
    shortName: 'Kinetic Studio',
    tagline:
      'High-contrast slate developer & creative showcase with SVG marker highlights, unblur entrances, and continuous marquee motion.',
    styleLabel: 'Kinetic Developer Style',
    themeLabel: 'Dark Slate · DM Sans · Motion',
    highlights: ['SVG Marker Displacement', 'Continuous Tech Marquee', 'Interactive Stack Tabs', 'Unblur Hero Transitions'],
    accentHex: '#339af0',
    bgHex: '#030712',
  },
  {
    slug: 'curated-index',
    num: '02',
    title: 'Curated Web Directory',
    shortName: 'W.Index Gallery',
    tagline:
      'Editorial light-mode showcase gallery featuring jury score breakdowns, live category filtering, and inspect modals.',
    styleLabel: 'Editorial Design Index',
    themeLabel: 'Light Editorial · Grotesque · Grid',
    highlights: ['Asymmetric SOTD Hero', 'Category & Jury Filters', 'Quick-Inspect Drawer', 'Hover Tilt Cards'],
    accentHex: '#00d084',
    bgHex: '#f6f6f4',
  },
  {
    slug: 'orbital-portal',
    num: '03',
    title: 'Orbital Mission Portal',
    shortName: 'Orbital Portal',
    tagline:
      'Aerospace editorial & telemetry portal with live mission timers, interactive orbital canvas, topic search, and media archive.',
    styleLabel: 'Aerospace Telemetry Portal',
    themeLabel: 'Space Navy · Telemetry · Editorial',
    highlights: ['Live Mission Timer & Switcher', 'Animated Orbital Canvas', '12-Col Aerospace Editorial', 'Media Lightbox'],
    accentHex: '#288bff',
    bgHex: '#060b16',
  },
  {
    slug: 'pulse-cloud',
    num: '04',
    title: 'PulseCloud Edge Hosting',
    shortName: 'PulseCloud',
    tagline:
      'Modern animated SaaS & hosting landing page with 3D-tilt bento cards, live region latency simulator, and interactive pricing toggle.',
    styleLabel: 'Modern Motion SaaS',
    themeLabel: 'Animated Bento · Interactive Pricing',
    highlights: ['3D Pointer-Tilt Bento', 'Live Region Latency Probe', 'Animated Billing Slider', 'Scroll Progress Bar'],
    accentHex: '#22d3ee',
    bgHex: '#070910',
  },
  {
    slug: 'homelab-cockpit',
    num: '05',
    title: 'PVE-Ops Homelab Cockpit',
    shortName: 'PVE-Ops Cockpit',
    tagline:
      'Interactive Proxmox VE, LXC & Docker control interface with live streaming telemetry charts, container actions, and tunnel routing.',
    styleLabel: 'Self-Hosted Control Plane',
    themeLabel: 'Operator Console · Real-Time UI',
    highlights: ['Live CPU/Net Sparklines', 'Interactive LXC Start/Restart', 'Cloudflare Tunnel Routes', 'Filterable Log Stream'],
    accentHex: '#d9663d',
    bgHex: '#0b0d0f',
  },
]
