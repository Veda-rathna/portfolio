import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { CommandPalette } from './components/CommandPalette'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { DemosPage } from './pages/DemosPage'
import { DemoViewerPage } from './pages/DemoViewerPage'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFoundPage() {
  return (
    <section className="pb-28 pt-36">
      <div className="mx-auto w-full max-w-3xl px-6 sm:px-10">
        <div className="rounded-xl border border-line bg-surface p-6 font-mono text-sm">
          <div className="text-bone">$ cd /requested-page</div>
          <div className="mt-1 text-ember">bash: no such file or directory</div>
          <p className="mt-4 font-body text-sm text-bone-dim">
            This route isn&apos;t in the build. Let&apos;s get you back to something real.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block font-mono text-xs text-ember hover:underline"
          >
            → returning home
          </Link>
        </div>
      </div>
    </section>
  )
}

function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const isDemoViewer = pathname.startsWith('/demos/')
  const mainKey = isDemoViewer ? '/demos/:slug' : pathname

  return (
    <div className="flex min-h-dvh flex-col bg-ink text-bone">
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <ScrollToTop />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      <main key={mainKey} id="main-content" className="page-enter flex-1 outline-none">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/demos" element={<DemosPage />} />
          <Route path="/demos/:slug" element={<DemoViewerPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!isDemoViewer && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  )
}
