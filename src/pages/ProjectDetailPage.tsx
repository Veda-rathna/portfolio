import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Info } from 'lucide-react'
import { ProjectPreview } from '../components/ProjectPreview'
import { SectionEyebrow } from '../components/Reveal'
import { PROJECTS } from '../data/projects'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? PROJECTS[index] : null

  if (!project) {
    return (
      <section className="pb-28 pt-36">
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
          <SectionEyebrow label="404" />
          <h1 className="mt-5 font-display text-3xl font-semibold text-bone">
            Project not found.
          </h1>
          <p className="mt-3 text-bone-dim">
            That repository slug isn&apos;t in the portfolio archive.
          </p>
          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-ember hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>
        </div>
      </section>
    )
  }

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <article className="pb-28 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ember"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <span className="text-ember">{project.year}</span>
          <span className="text-line">·</span>
          <span>{project.category}</span>
          <span className="text-line">·</span>
          <span className="inline-flex items-center gap-1.5 text-bone-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {project.status}
          </span>
        </div>

        <h1 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-bone-dim">{project.subtitle}</p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md border border-ember/50 bg-ember/10 px-4 py-2.5 font-mono text-xs text-bone transition-colors hover:border-ember hover:bg-ember/20"
          >
            View repository on GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Showcase Frame */}
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface shadow-float">
          <div className="flex items-center justify-between border-b border-line bg-ink/60 px-4 py-3">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
              <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
              <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
            </span>
            <span className="font-mono text-xs text-field">{project.repoSlug}</span>
          </div>
          <div className="aspect-[16/8] min-h-[220px]">
            <ProjectPreview project={project} />
          </div>
        </div>

        {/* Overview & Problem/Focus */}
        <div className="mt-14 space-y-10 border-t border-line/70 pt-10">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-bone-dim">{project.summary}</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface/50 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ember">
                Problem Addressed
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-bone-dim">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-line bg-surface/50 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ember">
                Engineering Focus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-bone-dim">
                {project.engineeringFocus}
              </p>
            </div>
          </div>

          {/* Capabilities */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Key Capabilities
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 rounded-lg border border-line/70 bg-surface/35 p-3.5 text-sm text-bone-dim"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Concepts */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Engineering Concepts
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.engineeringConcepts.map((concept) => (
                <li
                  key={concept}
                  className="flex items-baseline gap-3 border-b border-line/50 pb-2.5 text-sm text-bone-dim"
                >
                  <span className="font-mono text-xs text-ember">→</span>
                  <span>{concept}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Optional Benchmark / Research Note */}
          {project.note && (
            <div className="rounded-xl border border-ember/35 bg-ember/5 p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ember">
                <Info className="h-4 w-4" />
                <span>{project.note.label}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.note.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-ink/80 px-3 py-1.5 font-mono text-xs text-bone"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{project.note.disclaimer}</p>
            </div>
          )}

          {/* Stack */}
          <div className="grid gap-6 border-t border-line/70 pt-8 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Core Technologies
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-bone"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.otherTools && project.otherTools.length > 0 && (
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  Supporting Libraries &amp; Tools
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.otherTools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-line/70 bg-ink px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-bone"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Prev: {prevProject.title}</span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ember"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
