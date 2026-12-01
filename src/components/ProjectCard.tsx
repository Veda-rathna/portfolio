import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { ProjectItem } from '../data/projects'
import { ProjectPreview } from './ProjectPreview'

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link to={`/projects/${project.slug}`} className="group block">
      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-float transition-colors duration-300 group-hover:border-muted/50">
        <div className="flex items-center justify-between border-b border-line bg-ink/60 px-3.5 py-2.5">
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
            <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
            <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
          </span>
          <span className="max-w-[190px] truncate font-mono text-[0.62rem] text-field">
            {project.repoSlug}
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden">
          <div className="h-full w-full transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            <ProjectPreview project={project} />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="flex items-center gap-1.5 font-display text-lg font-semibold tracking-tight text-bone transition-colors group-hover:text-ember">
          <span>{project.title}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ember group-hover:opacity-100" />
        </h3>
        <span className="font-mono text-xs text-muted tabular-nums">{project.year}</span>
      </div>

      <p className="mt-1.5 text-sm leading-relaxed text-bone-dim line-clamp-2">
        {project.subtitle}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          {project.status}
        </span>
        <span className="text-line">·</span>
        <span className="font-mono text-[0.68rem] text-field">
          {project.coreStack.slice(0, 3).join(' · ')}
        </span>
      </div>
    </Link>
  )
}
