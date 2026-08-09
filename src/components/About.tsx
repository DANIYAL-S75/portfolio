import { motion } from 'framer-motion'
import { aboutParagraphs, aboutTools, softSkills, stats } from '../data/content'
import { scaleIn, staggerContainer, staggerItem } from '../lib/motion'
import DeveloperMode from './DeveloperMode'
import Reveal from './common/Reveal'
import SectionHeading from './common/SectionHeading'

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="About Me"
          title="Passionate about building software that works"
          description="A Computer Science Engineering student focused on turning ideas into practical mobile, web, and AI-powered products."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              {aboutParagraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <h3 className="mt-9 font-display text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Technologies I work with
              </h3>
            </Reveal>
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="mt-4 flex flex-wrap gap-2.5"
            >
              {aboutTools.map((tool) => (
                <motion.li key={tool} variants={staggerItem}>
                  <span className="inline-block rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-slate-300 transition-colors duration-300 hover:border-brand/40 hover:text-white">
                    {tool}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            <Reveal delay={0.25}>
              <h3 className="mt-9 font-display text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Soft skills
              </h3>
            </Reveal>
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3"
            >
              {softSkills.map((skill) => (
                <motion.li key={skill} variants={staggerItem}>
                  <span className="flex items-center gap-2 text-[13px] text-slate-400">
                    <span className="h-1 w-1 rounded-full bg-sky-400/70" aria-hidden="true" />
                    {skill}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat) => (
                <motion.div key={stat.label} variants={scaleIn}>
                  <div className="glass card-hover group h-full p-6">
                    <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[13px] leading-snug text-slate-400">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <Reveal delay={0.15} className="mt-4">
              <DeveloperMode />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
