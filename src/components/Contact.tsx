import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { profile } from '../data/content'
import Reveal from './common/Reveal'
import SectionHeading from './common/SectionHeading'

interface FormState {
  name: string
  email: string
  message: string
}

const initialForm: FormState = { name: '', email: '', message: '' }

function validate(values: FormState): Partial<FormState> {
  const errors: Partial<FormState> = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Your message should be at least 10 characters.'
  }
  return errors
}

const contactChannels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone}`, Icon: Phone },
  { label: 'Location', value: profile.location, href: undefined, Icon: MapPin },
]

const socials = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'GitHub', href: profile.github, Icon: Github },
]

export default function Contact() {
  const [values, setValues] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [sent, setSent] = useState(false)

  const setField = (field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSent(true)
    }
  }

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 transition-colors duration-200 focus:outline-none focus:border-brand/60 ${
      hasError ? 'border-red-400/60' : 'border-white/10'
    }`

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="glow-orb bottom-0 left-1/2 h-[360px] w-[640px] -translate-x-1/2 bg-indigo-600/15" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Together"
          description="I'm open to software development, Flutter development, AI projects, internships, and opportunities where I can learn, contribute, and build meaningful products."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <Reveal>
              <ul className="space-y-3">
                {contactChannels.map(({ label, value, href, Icon }) => {
                  const inner = (
                    <span className="glass card-hover flex items-center gap-4 p-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-indigo-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-wider text-slate-500">{label}</span>
                        <span className="mt-0.5 block text-sm font-medium text-slate-200">{value}</span>
                      </span>
                    </span>
                  )
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} className="block">
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  )
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-ghost">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </a>
                ))}
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="glass p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                    role="status"
                  >
                    <CheckCircle2 className="h-12 w-12 text-emerald-400" aria-hidden="true" />
                    <div>
                      <p className="font-display text-lg font-bold text-white">Thanks, {values.name.trim()}!</p>
                      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                        This form isn&apos;t connected to an email service yet, so nothing was sent.
                        To reach me right now, email me directly at{' '}
                        <a href={`mailto:${profile.email}`} className="font-medium text-indigo-300 underline underline-offset-2 hover:text-white">
                          {profile.email}
                        </a>
                        .
                      </p>
                    </div>
                    <button type="button" onClick={() => { setValues(initialForm); setSent(false) }} className="btn-ghost mt-2">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                          Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => setField('name', e.target.value)}
                          placeholder="Your name"
                          aria-invalid={!!errors.name}
                          className={inputClass(errors.name)}
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => setField('email', e.target.value)}
                          placeholder="you@example.com"
                          aria-invalid={!!errors.email}
                          className={inputClass(errors.email)}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                        )}
                      </div>
                    </div>
                    <div className="mt-5">
                      <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => setField('message', e.target.value)}
                        placeholder="Tell me about your project or opportunity..."
                        aria-invalid={!!errors.message}
                        className={`${inputClass(errors.message)} resize-none`}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                      )}
                    </div>
                    <button type="submit" className="btn-primary mt-6 w-full">
                      Send Message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
