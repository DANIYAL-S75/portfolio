import { motion } from 'framer-motion'
import { Award, Trophy } from 'lucide-react'
import { achievements } from '../data/content'
import { scaleIn, staggerContainer } from '../lib/motion'
import Reveal from './common/Reveal'
import SectionHeading from './common/SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="glow-orb right-[-140px] top-24 h-[340px] w-[340px] bg-amber-500/10" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition along the way"
          description="Moments that pushed me to build, compete, and learn faster."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 lg:grid-cols-5"
        >
          <motion.article
            variants={scaleIn}
            className="relative overflow-hidden rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 via-white/[0.03] to-white/[0.03] p-8 backdrop-blur-sm lg:col-span-3"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-amber-400/15 blur-2xl" aria-hidden="true" />

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              Major Achievement
            </span>

            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-ink shadow-glow">
                <Trophy className="h-10 w-10" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-3xl font-bold text-white">{achievements.primary.title}</p>
                <p className="mt-2 text-sm font-semibold text-amber-300/90">{achievements.primary.org}</p>
                <p className="mt-1 text-sm text-slate-400">{achievements.primary.detail}</p>
              </div>
            </div>
          </motion.article>

          <motion.article
            variants={scaleIn}
            className="glass card-hover flex items-center gap-5 p-8 lg:col-span-2"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-indigo-300">
              <Award className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold leading-snug text-white">
                {achievements.secondary.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">{achievements.secondary.detail}</p>
            </div>
          </motion.article>
        </motion.div>

        <Reveal delay={0.1} className="mt-6">
          <p className="text-center text-[13px] text-slate-500">
            Selected achievements — details verified against my resume.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
