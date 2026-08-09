import { Send, Sparkles, Sun, Wind } from 'lucide-react'
import type { ProjectVisual } from '../../types'

function CampusMockup() {
  return (
    <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-[#0b1120] to-slate-950 p-4">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative w-full max-w-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#0a0f1c]/95 p-3 shadow-card">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-wider text-slate-400">CAMPUS HUB</span>
          </div>
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-violet-500 font-mono text-[8px] font-bold text-white">
            DS
          </div>
        </div>
        <div className="grid grid-cols-[1fr_2.2fr] gap-3">
          <div className="space-y-2 rounded-lg border border-white/[0.06] bg-white/[0.03] p-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`h-1.5 rounded-full ${i === 0 ? 'w-3/4 bg-indigo-400/70' : 'w-1/2 bg-white/15'}`} />
            ))}
          </div>
          <div>
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <div className="h-2 w-16 rounded-full bg-white/25" />
                <div className="h-1.5 w-12 rounded-full bg-white/10" />
              </div>
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
              </div>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {['bg-sky-500/25', 'bg-indigo-500/25', 'bg-violet-500/25'].map((c, i) => (
                <div key={i} className={`rounded-md ${c} p-1.5`}>
                  <div className="h-1.5 w-3/4 rounded-full bg-white/40" />
                  <div className="mt-1 h-1 w-1/2 rounded-full bg-white/20" />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border border-indigo-400/20 bg-indigo-500/10 p-2">
              <Sparkles className="h-3 w-3 shrink-0 text-indigo-300" aria-hidden="true" />
              <div className="h-1.5 w-full rounded-full bg-indigo-300/40" />
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <div className="h-1.5 flex-1 rounded-full bg-white/10" />
          <Send className="h-3 w-3 text-slate-500" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

function ExpenseMockup() {
  return (
    <div className="flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0d1220] via-[#0b1020] to-slate-950 p-6">
      <div className="w-40 overflow-hidden rounded-[1.6rem] border-2 border-white/10 bg-[#0a0f1c] shadow-card">
        <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-white/15" />
        <div className="p-4">
          <p className="font-mono text-[8px] uppercase tracking-widest text-slate-500">Balance</p>
          <p className="font-display text-xl font-bold text-white">
            ₹12,450<span className="text-[10px] font-medium text-slate-500">.00</span>
          </p>
          <div className="mt-3 flex h-12 items-end gap-1.5">
            {[35, 55, 40, 75, 60, 90, 70].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-sm bg-gradient-to-t from-indigo-500 to-sky-400 ${i === 5 ? 'opacity-100' : 'opacity-45'}`}
              />
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg bg-white/[0.04] p-1.5">
                <span className={`h-4 w-4 rounded-md ${i === 0 ? 'bg-sky-400/30' : 'bg-violet-400/30'}`} aria-hidden="true" />
                <div className="flex-1 space-y-1">
                  <div className="h-1 w-3/5 rounded-full bg-white/25" />
                  <div className="h-1 w-2/5 rounded-full bg-white/10" />
                </div>
                <span className="font-mono text-[8px] text-emerald-300">-₹{i === 0 ? '245' : '80'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function BusMockup() {
  return (
    <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a1a26] via-[#0b1120] to-slate-950 p-5">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative w-full max-w-[340px]">
        <svg viewBox="0 0 340 140" className="w-full" aria-hidden="true">
          <path
            d="M 12 120 L 60 100 L 120 105 L 180 70 L 240 78 L 300 38"
            fill="none"
            stroke="url(#busgrad)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="busgrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          {[
            [60, 100],
            [120, 105],
            [180, 70],
            [240, 78],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4" fill="#0b1120" stroke="#38bdf8" strokeWidth="1.5" />
          ))}
        </svg>
        <div className="absolute left-[62%] top-[38%] flex -translate-y-1/2 items-center gap-1.5 rounded-lg border border-sky-400/40 bg-[#0b1a2c]/95 px-2.5 py-1 shadow-card">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
          <span className="font-mono text-[9px] font-semibold tracking-wider text-sky-300">BUS</span>
        </div>
        <div className="absolute left-2 top-3 rounded-lg border border-white/10 bg-[#0a0f1c]/90 px-2.5 py-1.5">
          <p className="font-mono text-[8px] uppercase tracking-widest text-slate-500">Madurai City</p>
          <p className="font-mono text-[10px] font-semibold text-white">Route 27 · Live</p>
        </div>
      </div>
    </div>
  )
}

function BlogMockup() {
  return (
    <div className="flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0d1220] via-[#0b1020] to-slate-950 p-5">
      <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#0a0f1c] shadow-card">
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden="true" />
          <div className="ml-2 flex-1 rounded-full bg-white/[0.05] px-3 py-0.5 font-mono text-[9px] text-slate-500">
            myblog.dev/posts
          </div>
        </div>
        <div className="p-4">
          <div className="h-2.5 w-4/5 rounded-full bg-white/30" />
          <div className="mt-1.5 h-2 w-2/5 rounded-full bg-white/[0.12]" />
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-11/12 rounded-full bg-white/10" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
          </div>
          <div className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-3">
            {[0, 1].map((i) => (
              <div key={i} className="flex items-start gap-2">
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-white ${i === 0 ? 'bg-gradient-to-br from-sky-400 to-indigo-500' : 'bg-gradient-to-br from-violet-400 to-fuchsia-500'}`}>
                  {i === 0 ? 'DS' : 'AB'}
                </span>
                <div className="flex-1 space-y-1">
                  <div className="h-1 w-2/3 rounded-full bg-white/20" />
                  <div className="h-1 w-full rounded-full bg-white/[0.07]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function WeatherMockup() {
  return (
    <div className="flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a1a2e] via-[#0b1120] to-slate-950 p-5">
      <div className="relative flex w-full max-w-[300px] items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-sky-500/15 to-transparent p-5 shadow-card">
        <div className="glow-orb -right-8 -top-10 h-32 w-32 bg-sky-500/25" aria-hidden="true" />
        <div className="relative">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-sky-300/80">Tenkasi</p>
          <p className="mt-1 font-display text-4xl font-bold text-white">
            28<span className="text-xl text-sky-300">°C</span>
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-slate-400">Partly cloudy</p>
        </div>
        <div className="relative flex flex-col items-center gap-1.5">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-300/30 to-orange-500/20">
            <Sun className="h-8 w-8 text-amber-300" aria-hidden="true" />
          </span>
          <div className="flex items-center gap-2 text-slate-400">
            <Wind className="h-3 w-3" aria-hidden="true" />
            <span className="font-mono text-[10px]">12 km/h</span>
          </div>
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2">
          {[40, 65, 50, 80, 60, 90, 45].map((w, i) => (
            <div key={i} className="flex-1 space-y-1">
              <div className="flex h-8 items-end rounded-sm bg-white/[0.05]">
                <div style={{ height: `${w}%` }} className="w-full rounded-sm bg-gradient-to-t from-sky-500/40 to-sky-300/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ProjectMockup({ visual }: { visual: ProjectVisual }) {
  switch (visual) {
    case 'campus':
      return <CampusMockup />
    case 'expense':
      return <ExpenseMockup />
    case 'bus':
      return <BusMockup />
    case 'blog':
      return <BlogMockup />
    case 'weather':
      return <WeatherMockup />
  }
}
