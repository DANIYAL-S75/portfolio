import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experiences } from '../data/content'
import { fadeUp, staggerContainer, staggerItem } from '../lib/motion'
import SectionHeading from './common/SectionHeading'

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Internships & hands-on roles"
          description="Real-world experience building apps and extracting insights from data."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="relative mx-auto max-w-3xl"
        >
          <div
            className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-sky-400/60 via-indigo-500/40 to-transparent sm:left-[19px]"
            aria-hidden="true"
          />

          {experiences.map((exp) => (
            <motion.div key={exp.company} variants={fadeUp} className="relative pl-12 pb-12 last:pb-0 sm:pl-16">
              <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-brand/40 bg-ink-soft shadow-glow sm:h-10 sm:w-10">
                <Briefcase className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              </span>

              <motion.article variants={staggerItem} className="glass card-hover p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {exp.company}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-indigo-300">{exp.role}</p>
                <ul className="mt-4 space-y-2">
                  {exp.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-slate-400">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-sky-400 to-violet-400" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
