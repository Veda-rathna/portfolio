import { useMemo, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal, SectionEyebrow } from '../components/Reveal'
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects'

export function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory>('All')

  const filtered = useMemo(() => {
    if (category === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === category)
  }, [category])

  return (
    <section className="pb-28 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <SectionEyebrow label="projects" />
        <h1 className="mt-5 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
          Things I&apos;ve built, end to end.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-bone-dim">
          Personal and hackathon engineering projects across backend systems, multi-agent workflows,
          document RAG, predictive analytics, and self-hosted automation.
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-line/70 pb-6">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat
            const count =
              cat === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-xs transition-colors ${
                  active
                    ? 'border-ember bg-ember/15 text-bone'
                    : 'border-line bg-surface/50 text-muted hover:border-muted/50 hover:text-bone'
                }`}
              >
                <span>{cat}</span>
                <span className={active ? 'text-ember' : 'text-field'}>{count}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.slug} delayMs={(i % 3) * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
