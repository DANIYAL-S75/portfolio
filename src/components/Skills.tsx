import { motion } from 'framer-motion'
import { Code2, Database, Globe, Smartphone, Sparkles, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillGroups } from '../data/content'
import { staggerContainer, staggerItem } from '../lib/motion'
import SectionHeading from './common/SectionHeading'

const groupIcons: Record<string, LucideIcon> = {
  'Programming Languages': Code2,
  'Mobile Development': Smartphone,
  'Web Development': Globe,
  Database: Database,
  'Development Tools': Wrench,
  'AI / API': Sparkles,
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="absolute inset-x-0 top-1/4 mx-auto h-72 max-w-3xl rounded-full bg-indigo-600/10 blur-[120px]" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Skills"
          title="Tools & technologies I build with"
          description="A focused toolkit spanning mobile, web, data, and AI — learned through real projects and internships."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.title] ?? Code2
            return (
              <motion.div
                key={group.title}
                variants={staggerItem}
                className="glass card-hover group p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-indigo-300 transition-colors duration-300 group-hover:border-brand/40">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-white">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-block rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-[13px] font-medium text-slate-300 transition-all duration-300 hover:border-brand/45 hover:bg-brand/10 hover:text-white">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
