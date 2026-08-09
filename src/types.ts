export type ProjectCategory = 'flutter' | 'web' | 'ai' | 'iot' | 'other'
export type ProjectVisual = 'campus' | 'expense' | 'bus' | 'blog' | 'weather'

export interface Project {
  id: string
  title: string
  tagline?: string
  description: string
  categories: ProjectCategory[]
  stack: string[]
  features: string[]
  period?: string
  github: string
  demo: string
  visual: ProjectVisual
  featured?: boolean
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface Experience {
  company: string
  role: string
  period: string
  points: string[]
}

export interface Education {
  school: string
  degree: string
  period: string
  detail: string
}

export interface TimelineEvent {
  year: string
  title: string
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}
