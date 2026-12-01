import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, MonitorPlay } from 'lucide-react'
import { DemoPreviewThumb } from '../components/DemoPreviewThumb'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal, SectionEyebrow } from '../components/Reveal'
import { SessionTerminal } from '../components/SessionTerminal'
import { StackVisualCanvas } from '../components/StackVisualCanvas'
import { DEMOS } from '../data/demos'
import { PROFILE, SERVICES } from '../data/profile'
import { PROJECTS } from '../data/projects'

export function HomePage() {
  const [showScrollHint, setShowScrollHint] = useState(true)
  const featured = PROJECTS.filter((p) => p.featured)

  useEffect(() => {
    const onScroll = () => setShowScrollHint(window.scrollY < 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[40rem] w-[40rem] -translate-y-1/2 translate-x-1/3 rounded-full bg-ember/12 blur-[140px]"
        />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-16 pt-28 sm:px-10 lg:min-h-dvh lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-24 lg:pt-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
              </span>
              {PROFILE.availabilityBadge}
            </div>

            <h1 className="mt-7 text-balance font-display text-[2.75rem] font-semibold leading-[0.96] tracking-[-0.035em] text-bone sm:text-[3.75rem] lg:text-[4.35rem]">
              {PROFILE.heroHeadlinePrefix}{' '}
              <span className="text-ember">{PROFILE.heroHeadlineHighlight}</span>
            </h1>

            <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-bone-dim sm:text-lg">
              I build responsive{' '}
              <em className="font-medium not-italic text-ember">React &amp; TypeScript</em> web
              applications, pair them with Python backends, and run{' '}
              <em className="font-medium not-italic text-ember">Docker, Linux &amp; Proxmox VE</em>{' '}
              hosting environments from end to end.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                to="/demos"
                className="group inline-flex items-center gap-2 rounded-md border border-ember/50 bg-ember/10 px-5 py-3 font-mono text-sm text-bone transition-colors duration-300 hover:border-ember hover:bg-ember/20"
              >
                Explore live demos
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/projects"
                className="group inline-flex items-center gap-1.5 px-1 py-3 font-mono text-sm text-muted transition-colors hover:text-bone"
              >
                Projects
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-11">
              <SessionTerminal />
            </div>
          </div>

          <StackVisualCanvas />
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 transition-opacity duration-500 lg:flex ${
            showScrollHint ? 'opacity-80' : 'opacity-0'
          }`}
        >
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-muted">
            scroll
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce text-ember" />
        </div>
      </section>

      {/* Live Website Demos */}
      <section className="border-t border-line/60 py-24 sm:py-32">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow label="live website demos" />
              <h2 className="mt-5 max-w-xl text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.02em] text-bone sm:text-[2.75rem]">
                Interactive sites you can test directly.
              </h2>
            </div>

            <Link
              to="/demos"
              className="group inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-ember"
            >
              All {DEMOS.length} live demos
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {DEMOS.map((demo, i) => (
              <Reveal key={demo.slug} delayMs={i * 75}>
                <Link to={`/demos/${demo.slug}`} className="group block">
                  <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-float transition-colors duration-300 group-hover:border-ember/60">
                    <div className="flex items-center justify-between border-b border-line bg-ink/60 px-3.5 py-2.5">
                      <span aria-hidden="true" className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
                        <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
                        <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
                      </span>
                      <span className="font-mono text-[0.62rem] text-muted">
                        {demo.styleLabel}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] overflow-hidden">
                      <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                        <DemoPreviewThumb demo={demo} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="flex items-center gap-1.5 font-display text-lg font-semibold tracking-tight text-bone transition-colors group-hover:text-ember">
                      <span>{demo.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember group-hover:opacity-100" />
                    </h3>
                    <span className="inline-flex items-center gap-1 font-mono text-[0.68rem] text-ember">
                      <MonitorPlay className="h-3 w-3" />
                      Launch
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-bone-dim line-clamp-2">
                    {demo.tagline}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="border-t border-line/60 py-24 sm:py-32">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow label="selected work" />
              <h2 className="mt-5 max-w-xl text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.02em] text-bone sm:text-[2.75rem]">
                Systems built to solve real problems.
              </h2>
            </div>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-ember"
            >
              All {PROJECTS.length} projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <Reveal key={project.slug} delayMs={i * 90}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What I Do */}
      <section className="border-t border-line/60 py-24 sm:py-32">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionEyebrow label="what I do" />
            <Link
              to="/services"
              className="group inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-ember"
            >
              Full service breakdown
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 border-t border-line">
            {SERVICES.map((service, i) => (
              <Reveal key={service.id} delayMs={i * 50}>
                <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[1fr_1.8fr] md:gap-10">
                  <h2 className="flex items-baseline gap-3 font-display text-lg font-semibold text-bone">
                    <span className="font-mono text-xs text-ember tabular-nums">
                      {service.num}
                    </span>
                    <span>{service.title}</span>
                  </h2>
                  <p className="text-[0.97rem] leading-relaxed text-bone-dim">
                    {service.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Currently / Positioning */}
      <section className="border-t border-line/60 py-24 sm:py-32">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <div>
            <SectionEyebrow label="homelab & approach" />
            <h2 className="mt-5 max-w-xl font-display text-2xl font-semibold tracking-tight text-bone sm:text-3xl">
              {PROFILE.roleTitle} · {PROFILE.location}.
            </h2>
            <p className="mt-3 max-w-lg leading-relaxed text-bone-dim">
              Shipping React, TypeScript, and Tailwind CSS interfaces backed by FastAPI or Django—and
              operating Proxmox VE, LXC containers, Cloudflare Tunnel, Tailscale, and Uptime Kuma
              across self-hosted environments.
            </p>
          </div>

          <Link
            to="/about"
            className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-ember"
          >
            About &amp; credentials
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-line/60 py-28 sm:py-36">
        <div className="mx-auto w-full max-w-6xl px-6 text-center sm:px-10">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.02em] text-bone sm:text-[2.75rem]">
              Have something worth building?
            </h2>
          </Reveal>
          <p className="mx-auto mt-5 max-w-md text-bone-dim">
            Available for frontend &amp; full-stack web builds, self-hosted deployments, homelab
            management, and Python backend projects.
          </p>
          <div className="mt-9 flex justify-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-md border border-ember/50 bg-ember/10 px-5 py-3 font-mono text-sm text-bone transition-colors duration-300 hover:border-ember hover:bg-ember/20"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
