import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Copy, ExternalLink, Search, Terminal, X } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'
import { DEMOS } from '../data/demos'

interface CommandAction {
  id: string
  group: 'Pages' | 'Demos' | 'Projects' | 'Actions'
  label: string
  hint: string
  run: () => void
  external?: boolean
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  const actions = useMemo<CommandAction[]>(() => {
    const pageActions: CommandAction[] = [
      { id: 'page-home', group: 'Pages', label: 'Home', hint: '/', run: () => navigate('/') },
      { id: 'page-projects', group: 'Pages', label: 'All Projects', hint: '/projects', run: () => navigate('/projects') },
      { id: 'page-demos', group: 'Pages', label: 'Live Website Demos', hint: '/demos', run: () => navigate('/demos') },
      { id: 'page-services', group: 'Pages', label: 'Freelance Services & Stack', hint: '/services', run: () => navigate('/services') },
      { id: 'page-about', group: 'Pages', label: 'About, Homelab & Credentials', hint: '/about', run: () => navigate('/about') },
      { id: 'page-contact', group: 'Pages', label: 'Contact & Project Inquiry', hint: '/contact', run: () => navigate('/contact') },
    ]

    const demoActions: CommandAction[] = DEMOS.map((d) => ({
      id: `demo-${d.slug}`,
      group: 'Demos',
      label: d.title,
      hint: d.styleLabel,
      run: () => navigate(`/demos/${d.slug}`),
    }))

    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects',
      label: p.title,
      hint: p.coreStack.slice(0, 3).join(' · '),
      run: () => navigate(`/projects/${p.slug}`),
    }))

    const quickActions: CommandAction[] = [
      {
        id: 'act-email',
        group: 'Actions',
        label: copied ? 'Copied email address' : `Copy email (${PROFILE.email})`,
        hint: 'Clipboard',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email)
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: 'Veda-rathna',
        external: true,
        run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'veda-rathna',
        external: true,
        run: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ]

    return [...pageActions, ...demoActions, ...projectActions, ...quickActions]
  }, [copied, navigate])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q),
    )
  }, [actions, query])

  const clampedIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[clampedIndex]) {
        e.preventDefault()
        const item = filtered[clampedIndex]
        item.run()
        if (item.id !== 'act-email') onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [filtered, clampedIndex, onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="h-4 w-4 text-ember" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to project, service, stack, or action..."
            className="w-full bg-transparent font-mono text-sm text-bone placeholder:text-field focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 text-muted hover:text-bone"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-muted">
              No matching routes or projects for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === clampedIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.run()
                    if (item.id !== 'act-email') onClose()
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors ${
                    selected ? 'bg-ember/15 text-bone' : 'text-bone-dim hover:bg-ink/60'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="w-16 shrink-0 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                      {item.group}
                    </span>
                    <span className="truncate text-sm font-medium">{item.label}</span>
                  </div>
                  <div className="ml-3 flex shrink-0 items-center gap-2 font-mono text-xs text-muted">
                    <span className="hidden max-w-[170px] truncate sm:inline">{item.hint}</span>
                    {item.id === 'act-email' ? (
                      copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )
                    ) : item.external ? (
                      <ExternalLink className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className={`h-3.5 w-3.5 ${selected ? 'text-ember' : 'text-field'}`} />
                    )}
                  </div>
                </button>
              )
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-ink/60 px-4 py-2 font-mono text-[0.68rem] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3 w-3 text-ember" />
            ↑↓ navigate · ↵ open
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  )
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  if (!open) return null
  return <CommandPaletteDialog onClose={onClose} />
}
