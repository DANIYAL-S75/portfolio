import { motion } from 'framer-motion'
import { Rocket } from 'lucide-react'
import { journey } from '../data/content'
import { fadeUp, staggerContainer } from '../lib/motion'
import SectionHeading from './common/SectionHeading'

export default function Journey() {
  return (
    <section id="journey" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="My Journey"
          title="From student to builder"
          description="How my development journey has grown year by year."
        />

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="relative mx-auto max-w-3xl"
        >
          <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-sky-400/50 via-indigo-500/40 to-violet-500/30 sm:left-[31px]" aria-hidden="true" />

          {journey.map((event, i) => {
            const isLast = i === journey.length - 1
            return (
              <motion.li key={event.year} variants={fadeUp} className="relative pl-16 pb-10 last:pb-0 sm:pl-20">
                <span className="absolute left-0 top-1 flex h-[54px] w-[54px] items-center justify-center rounded-xl border border-brand/30 bg-ink-soft font-display text-sm font-bold text-gradient shadow-card sm:h-[62px] sm:w-[62px]">
                  {event.year}
                </span>
                <article
                  className={`glass card-hover p-6 ${isLast ? 'border-brand/25 shadow-glow' : ''}`}
                >
                  <h3 className="font-display text-lg font-bold text-white">{event.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{event.description}</p>
                </article>
              </motion.li>
            )
          })}
        </motion.ol>

        <div className="mt-14 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 font-mono text-sm text-slate-400">
            <Rocket className="h-4 w-4 text-sky-400" aria-hidden="true" />
            and this is just the beginning
          </span>
        </div>
      </div>
    </section>
  )
}
