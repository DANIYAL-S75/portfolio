import { Check, Github, Star, Globe } from 'lucide-react'
import type { Project } from '../../types'
import ProjectMockup from './ProjectMockup'

function LinkButton({
  icon: Icon,
  label,
  href,
  pendingLabel,
}: {
  icon: typeof Github
  label: string
  href: string
  pendingLabel: string
}) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.05] px-4 py-2 text-[13px] font-semibold text-slate-200 transition-all duration-300 hover:border-brand/40 hover:text-white"
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
        {label}
      </a>
    )
  }
  return (
    <span
      title={`${pendingLabel} — link to be added`}
      className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-2 text-[13px] font-semibold text-slate-500 opacity-70"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {pendingLabel}
    </span>
  )
}

export default function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className={`flex flex-col ${project.featured ? 'lg:flex-row' : ''}`}>
        <div className={`${project.featured ? 'lg:w-[46%] lg:shrink-0' : ''} overflow-hidden border-b border-white/[0.06]`}>
          <ProjectMockup visual={project.visual} />
        </div>

        <div className={`flex flex-1 flex-col p-6 sm:p-7 ${project.featured ? 'lg:justify-center lg:p-8' : ''}`}>
          <div className="flex flex-wrap items-center gap-2">
            {project.categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-indigo-300"
              >
                {c}
              </span>
            ))}
            {project.period && (
              <span className="font-mono text-[11px] text-slate-500">{project.period}</span>
            )}
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
            {project.title}
          </h3>
          {project.tagline && (
            <p className="mt-0.5 text-sm font-medium text-indigo-300/90">{project.tagline}</p>
          )}
          <p className="mt-3 text-[14.5px] leading-relaxed text-slate-400">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <ul className="mt-5 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-[13px] text-slate-400">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-5">
            <LinkButton icon={Github} label="Code" href={project.github} pendingLabel="Repo Pending" />
            <LinkButton icon={Globe} label="Live Demo" href={project.demo} pendingLabel="Demo Pending" />
          </div>
        </div>
      </div>
    </>
  )

  if (project.featured) {
    return (
      <article className="relative h-full overflow-hidden rounded-2xl border border-brand/25 bg-white/[0.03] shadow-glow backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" aria-hidden="true" />
        <div className="absolute right-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
          <Star className="h-3 w-3 fill-amber-300" aria-hidden="true" />
          Featured Project
        </div>
        {content}
      </article>
    )
  }

  return (
    <article className="glass card-hover flex h-full flex-col overflow-hidden">
      {content}
    </article>
  )
}
