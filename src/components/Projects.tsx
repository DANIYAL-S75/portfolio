import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { projectFilters, projects } from '../data/content'
import type { ProjectCategory } from '../types'
import SectionHeading from './common/SectionHeading'
import ProjectCard from './projects/ProjectCard'

export default function Projects() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="glow-orb left-[-160px] top-40 h-[360px] w-[360px] bg-violet-600/15" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've designed & built"
          description="A selection of projects spanning Flutter apps, web applications, AI features, and IoT systems."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap justify-center gap-2.5"
          role="group"
          aria-label="Filter projects by technology"
        >
          {projectFilters.map((f) => {
            const active = filter === f.value
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                aria-pressed={active}
                className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-all duration-300 ${
                  active
                    ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-glow'
                    : 'border border-white/10 bg-white/[0.04] text-slate-400 hover:border-brand/40 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </motion.div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={project.featured ? 'md:col-span-2' : ''}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
