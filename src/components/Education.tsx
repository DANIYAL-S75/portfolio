import { motion } from 'framer-motion'
import { CalendarDays, GraduationCap } from 'lucide-react'
import { education } from '../data/content'
import { scaleIn, staggerContainer } from '../lib/motion'
import SectionHeading from './common/SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="Currently pursuing a degree in Computer Science and Engineering."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 md:grid-cols-2"
        >
          {education.map((edu) => (
            <motion.article key={edu.school} variants={scaleIn} className="glass card-hover flex gap-5 p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-indigo-300">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-slate-400">
                    <CalendarDays className="h-3 w-3" aria-hidden="true" />
                    {edu.period}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{edu.degree}</h3>
                <p className="mt-1 text-sm text-slate-400">{edu.school}</p>
                <p className="mt-3 inline-block rounded-lg border border-brand/20 bg-brand/10 px-3 py-1 text-[13px] font-semibold text-indigo-300">
                  {edu.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
