import { motion } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'
import { certifications } from '../data/content'
import { scaleIn, staggerContainer } from '../lib/motion'
import SectionHeading from './common/SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Certifications"
          title="Certifications & training"
          description="Courses and programs completed across software, data, and professional skills."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certifications.map((cert) => (
            <motion.li key={cert} variants={scaleIn}>
              <div className="glass card-hover flex h-full items-center gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                  <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-[15px] font-semibold leading-snug text-white">
                  {cert}
                </h3>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
