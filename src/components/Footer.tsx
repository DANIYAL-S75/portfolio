import { Github, Heart, Linkedin, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="container-page">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <a href="#home" className="font-display text-lg font-bold text-white">
              daniyal<span className="text-gradient">.s</span>
            </a>
            <p className="mt-2 max-w-xs text-sm text-slate-500">
              Software / Flutter Developer building practical mobile, web, and AI-powered applications.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/10 p-2.5 text-slate-400 transition-all duration-300 hover:border-brand/40 hover:text-white">
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2.5 text-slate-400 transition-all duration-300 hover:border-brand/40 hover:text-white">
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full border border-white/10 p-2.5 text-slate-400 transition-all duration-300 hover:border-brand/40 hover:text-white">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-white/[0.05] pt-6 text-center sm:flex-row sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Daniyal S. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            Built with React, TypeScript &amp; Tailwind
            <Heart className="h-3 w-3 text-indigo-400" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  )
}
