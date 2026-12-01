import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal, SectionEyebrow } from '../components/Reveal'
import { PROFILE, SERVICES } from '../data/profile'

export function ServicesPage() {
  return (
    <div className="pb-28 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <SectionEyebrow label="freelance services" />
        <h1 className="mt-5 max-w-3xl text-balance font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
          Web development, hosting, homelab management &amp; Python backends.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone-dim">
          I work with startups, founders, small businesses, and teams that need clean React
          interfaces, containerized self-hosted infrastructure, Proxmox/Linux administration, or
          custom Python backends and AI workflows.
        </p>

        {/* Detailed Service Rows */}
        <div className="mt-14 border-t border-line">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delayMs={i * 40}>
              <div className="grid gap-6 border-b border-line py-10 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
                <div>
                  <div className="font-mono text-xs text-ember tabular-nums">{service.num}</div>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-bone">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-bone-dim">{service.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[0.68rem] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="grid gap-3 self-start sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-line/80 bg-surface/40 p-4 text-sm leading-relaxed text-bone-dim"
                    >
                      <span className="mr-2 font-mono text-xs text-ember">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Client Project Types */}
        <section className="mt-20">
          <SectionEyebrow label="project scope" />
          <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-bone sm:text-3xl">
            Types of projects I take on
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PROFILE.clientProjectTypes.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-line bg-surface/50 p-6"
              >
                <h3 className="font-display text-lg font-semibold text-bone">{group.category}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-bone-dim">
                  {group.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2">
                      <span className="font-mono text-xs text-ember">→</span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Approach & Preferred Stack */}
        <section className="mt-20 grid gap-12 border-t border-line/70 pt-16 lg:grid-cols-2">
          <div>
            <SectionEyebrow label="how I work" />
            <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-bone">
              Engineering approach
            </h2>
            <div className="mt-6 space-y-5">
              {PROFILE.approachPrinciples.map((p) => (
                <div key={p.title} className="border-l-2 border-ember/50 pl-4">
                  <h3 className="font-display text-base font-semibold text-bone">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-bone-dim">{p.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionEyebrow label="preferred stacks" />
            <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-bone">
              Default architectures by workload
            </h2>
            <div className="mt-6 space-y-4">
              {PROFILE.preferredStacks.map((st) => (
                <div key={st.label} className="rounded-xl border border-line bg-surface/45 p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-ember">
                    {st.label}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {st.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-ink px-2.5 py-1 font-mono text-xs text-bone-dim"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-surface/60 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-bone">
              Need a backend, RAG assistant, or automation pipeline built?
            </h2>
            <p className="mt-1.5 text-sm text-bone-dim">
              Share your requirements and scope—short-term builds or ongoing collaboration.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-md border border-ember/50 bg-ember/10 px-5 py-3 font-mono text-sm text-bone transition-colors hover:border-ember hover:bg-ember/20"
          >
            Start a conversation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
