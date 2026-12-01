import { Link } from 'react-router-dom'
import { ArrowUpRight, MonitorPlay } from 'lucide-react'
import { DemoPreviewThumb } from '../components/DemoPreviewThumb'
import { Reveal, SectionEyebrow } from '../components/Reveal'
import { DEMOS } from '../data/demos'

export function DemosPage() {
  return (
    <section className="pb-28 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <SectionEyebrow label="interactive web demos" />
        <h1 className="mt-5 max-w-3xl text-balance font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
          Live website demos you can click through right here.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone-dim">
          Interactive concept websites built to demonstrate the range of frontends, animations,
          editorial layouts, and infrastructure dashboards I can design and engineer—including
          responsive Desktop, Tablet, and Mobile preview toggles inside each demo.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {DEMOS.map((demo, i) => (
            <Reveal key={demo.slug} delayMs={i * 70}>
              <Link to={`/demos/${demo.slug}`} className="group block">
                <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-float transition-colors duration-300 group-hover:border-ember/60">
                  <div className="flex items-center justify-between border-b border-line bg-ink/65 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
                      <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
                      <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
                    </div>
                    <span className="font-mono text-[0.65rem] text-muted">
                      {demo.shortName}
                    </span>
                  </div>

                  <div className="relative aspect-[16/9] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                      <DemoPreviewThumb demo={demo} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h2 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-bone transition-colors group-hover:text-ember">
                    <span className="font-mono text-xs text-ember">{demo.num}</span>
                    <span>{demo.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember" />
                  </h2>
                  <span className="inline-flex items-center gap-1 font-mono text-[0.68rem] text-muted">
                    <MonitorPlay className="h-3.5 w-3.5 text-ember" />
                    Live
                  </span>
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-bone-dim">{demo.tagline}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded border border-ember/35 bg-ember/10 px-2 py-0.5 font-mono text-[0.65rem] text-ember-bright">
                    {demo.styleLabel}
                  </span>
                  {demo.highlights.slice(0, 3).map((h) => (
                    <span
                      key={h}
                      className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[0.65rem] text-muted"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
