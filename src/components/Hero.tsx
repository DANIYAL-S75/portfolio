import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { staggerContainer, staggerItem } from '../lib/motion'
import Terminal from './hero/Terminal'

const badges = [
  { label: 'Flutter', className: '-left-2 -top-4 animate-float', delay: '0s' },
  { label: 'Firebase', className: '-right-3 top-10 animate-float-slow', delay: '0.4s' },
  { label: 'Python', className: '-left-4 top-1/2 animate-float-slow', delay: '0.8s' },
  { label: 'AI', className: '-right-2 bottom-16 animate-float', delay: '0.2s' },
]

const socialIcons = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" aria-hidden="true" />
      <div className="glow-orb -top-32 -left-40 h-[420px] w-[420px] bg-indigo-600/25" aria-hidden="true" />
      <div className="glow-orb top-24 right-[-140px] h-[380px] w-[380px] bg-sky-500/20" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={staggerContainer} initial="hidden" animate="show">
          <motion.div variants={staggerItem}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 py-1.5 pl-2.5 pr-4 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.status}
            </span>
          </motion.div>

          <motion.p variants={staggerItem} className="mt-7 font-mono text-sm text-slate-500">
            &lt;Hi, I&apos;m /&gt;
          </motion.p>
          <motion.h1
            variants={staggerItem}
            className="mt-1 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl"
          >
            Daniyal <span className="text-gradient">S</span>
          </motion.h1>
          <motion.h2
            variants={staggerItem}
            className="mt-3 font-display text-xl font-semibold text-slate-200 sm:text-2xl"
          >
            Software &amp; <span className="text-gradient">Flutter Developer</span>
          </motion.h2>

          <motion.p variants={staggerItem} className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
            {profile.heroText}
          </motion.p>

          <motion.div variants={staggerItem} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={profile.resumeUrl} download className="btn-ghost">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={staggerItem} className="mt-8 flex items-center gap-3">
            {socialIcons.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="rounded-full border border-white/10 bg-white/[0.04] p-2.5 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="relative"
        >
          <div className="relative mx-auto max-w-sm lg:max-w-md">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-sky-500/25 via-indigo-500/20 to-violet-500/25 blur-3xl" aria-hidden="true" />
            <div className="glass relative overflow-hidden rounded-[1.75rem] border-white/10 p-2">
              <div className="absolute inset-2 rounded-[1.4rem] bg-gradient-to-br from-sky-400/40 via-indigo-500/30 to-violet-500/40 opacity-40" aria-hidden="true" />
              <img
                src="/images/profile.jpg"
                alt="Portrait of Daniyal S"
                width={640}
                height={640}
                fetchPriority="high"
                className="relative aspect-square w-full rounded-[1.4rem] object-cover"
              />
            </div>

            {badges.map((b) => (
              <span
                key={b.label}
                style={{ animationDelay: b.delay }}
                className={`absolute ${b.className} rounded-full border border-white/10 bg-ink-soft/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-300 shadow-card backdrop-blur`}
              >
                {b.label}
              </span>
            ))}

            <div className="relative z-10 mx-3 -mt-10">
              <Terminal />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
