import { ArrowUpRight, Award as AwardIcon, Server, ShieldCheck } from 'lucide-react'
import { SectionEyebrow } from '../components/Reveal'
import { AWARDS, CERTIFICATIONS, PROFILE, SKILL_GROUPS } from '../data/profile'

export function AboutPage() {
  return (
    <div className="pb-28 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <SectionEyebrow label="about" />
        <h1 className="mt-5 max-w-3xl text-balance font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
          Full-stack web development backed by real Linux &amp; homelab infrastructure.
        </h1>

        {/* Quick-facts strip matching reference /about metadata layout */}
        <div className="mt-10 grid gap-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
              Name
            </div>
            <div className="mt-1.5 text-sm font-medium text-bone">
              {PROFILE.fullName} ({PROFILE.displayName})
            </div>
          </div>
          <div>
            <div className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
              Based in
            </div>
            <div className="mt-1.5 text-sm font-medium text-bone">{PROFILE.location}</div>
          </div>
          <div>
            <div className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
              Primary Focus
            </div>
            <div className="mt-1.5 text-sm font-medium text-bone">
              Web Dev · Hosting · Homelab · Python
            </div>
          </div>
          <div>
            <div className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
              Links
            </div>
            <div className="mt-1.5 flex items-center gap-4 font-mono text-xs">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ember hover:underline"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-bone-dim hover:text-ember"
              >
                LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Narrative Overview */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-base leading-relaxed text-bone-dim">
            {PROFILE.overviewParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Homelab & Self-Hosting Card */}
          <div className="rounded-xl border border-line bg-surface/60 p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ember">
              <Server className="h-4 w-4" />
              <span>Personal Homelab &amp; Self-Hosting</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-bone-dim">
              I maintain a personal self-hosted environment on Proxmox VE 9.x and LXC containers—running
              reverse tunnels, monitoring, media automation, and local LLM inference on personal
              hardware.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {PROFILE.homelabServices.map((svc) => (
                <span
                  key={svc}
                  className="rounded border border-line bg-ink px-2 py-1 font-mono text-[0.68rem] text-bone-dim"
                >
                  {svc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Skills Matrix with Core vs Familiarity Distinction */}
        <section className="mt-20 border-t border-line/70 pt-16">
          <SectionEyebrow label="technical stack" />
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-bone sm:text-3xl">
              Core focus vs. broader familiarity
            </h2>
            <p className="max-w-md text-xs leading-relaxed text-muted">
              Distinguishing technologies I use extensively in Python backend and AI projects from
              libraries and languages I hold working familiarity with.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className={`rounded-xl border p-6 ${
                  group.tier === 'core'
                    ? 'border-line bg-surface/55'
                    : 'border-line/70 bg-ink-2/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-bone">
                    {group.category}
                  </h3>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[0.65rem] uppercase ${
                      group.tier === 'core'
                        ? 'bg-ember/15 text-ember'
                        : 'bg-surface text-muted'
                    }`}
                  >
                    {group.tier === 'core' ? 'Core Focus' : 'Familiarity'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{group.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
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
        </section>

        {/* Certifications & Awards */}
        <section className="mt-20 grid gap-12 border-t border-line/70 pt-16 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              <ShieldCheck className="h-4 w-4 text-ember" />
              <span>Certifications &amp; Learning</span>
            </div>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <div className="text-sm font-medium text-bone">{cert.title}</div>
                    <div className="mt-0.5 font-mono text-xs text-muted">{cert.issuer}</div>
                  </div>
                  {cert.detail && (
                    <span className="shrink-0 font-mono text-xs text-ember">{cert.detail}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              <AwardIcon className="h-4 w-4 text-ember" />
              <span>Awards &amp; Recognition</span>
            </div>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {AWARDS.map((award) => (
                <div key={award.event} className="py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-ember">
                      {award.placement}
                    </span>
                    {award.note && (
                      <span className="font-mono text-xs text-muted">{award.note}</span>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-medium text-bone">{award.event}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
