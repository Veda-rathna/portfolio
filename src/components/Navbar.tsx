import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Search, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_ITEMS = [
  { num: '01', label: 'Projects', to: '/projects' },
  { num: '02', label: 'Demos', to: '/demos' },
  { num: '03', label: 'Services', to: '/services' },
  { num: '04', label: 'About', to: '/about' },
]

export function Navbar({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${
        scrolled || mobileOpen
          ? 'border-line/80 bg-ink/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link
          to="/"
          className="font-mono text-sm tracking-tight text-bone transition-colors hover:text-white"
        >
          veda <span className="text-ember">.</span> rathna
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.to === '/projects' && location.pathname.startsWith('/projects/')) ||
              (item.to === '/demos' && location.pathname.startsWith('/demos/'))
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group flex items-baseline gap-1.5 font-mono text-xs transition-colors ${
                  active ? 'text-bone' : 'text-muted hover:text-bone'
                }`}
              >
                <span className={active ? 'text-ember' : 'text-field group-hover:text-ember'}>
                  {item.num}
                </span>
                <span>{item.label}</span>
              </Link>
            )
          })}

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface/60 px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-muted/60 hover:text-bone"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded border border-line px-1 text-[0.65rem] text-field">⌘K</kbd>
          </button>

          <Link
            to="/contact"
            className="rounded-md border border-ember/50 bg-ember/10 px-3.5 py-1.5 font-mono text-xs text-bone transition-colors duration-300 hover:border-ember hover:bg-ember/20"
          >
            Get in touch
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open command search"
            className="rounded-md border border-line bg-surface/60 p-2 text-muted hover:text-bone"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="rounded-md border border-line bg-surface/60 p-2 text-muted hover:text-bone"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-line/80 bg-ink/95 px-6 py-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-2 font-mono text-sm text-bone-dim hover:text-bone"
              >
                <span className="text-xs text-ember">{item.num}</span>
                <span>{item.label}</span>
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center rounded-md border border-ember/50 bg-ember/10 px-4 py-2.5 font-mono text-xs text-bone hover:border-ember hover:bg-ember/20"
            >
              Get in touch
            </Link>
            <div className="mt-2 border-t border-line/60 pt-4 font-mono text-xs text-muted">
              {PROFILE.email}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
