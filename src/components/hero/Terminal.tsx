import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface TerminalLine {
  type: 'cmd' | 'out'
  text: string
}

const LINES: TerminalLine[] = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'Daniyal S · Software / Flutter Developer' },
  { type: 'cmd', text: 'cat stack.json' },
  { type: 'out', text: '{ "lang": ["Flutter", "Dart", "Python", "Java"] }' },
  { type: 'out', text: '{ "web": ["HTML", "CSS", "JS"], "ai": ["Gemini", "OpenRouter"] }' },
  { type: 'out', text: '{ "db": ["Firebase", "SQL", "SQLite"] }' },
  { type: 'cmd', text: './build --watch' },
  { type: 'out', text: 'building -> status: ready for opportunities' },
]

export default function Terminal() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(reduce ? LINES.length : 1)
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    if (reduce) {
      setVisible(LINES.length)
      return
    }
    let cancelled = false
    let line = 0
    let chars = 0
    let timer: number

    const tick = () => {
      if (cancelled || line >= LINES.length) return
      const current = LINES[line]
      if (current.type === 'cmd') {
        chars += 1
        setTyped(chars)
        if (chars >= current.text.length) {
          chars = 0
          line += 1
          setVisible(line)
          timer = window.setTimeout(tick, 420)
        } else {
          timer = window.setTimeout(tick, 34)
        }
      } else {
        line += 1
        setVisible(line)
        timer = window.setTimeout(tick, 300)
      }
    }

    timer = window.setTimeout(tick, 500)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [reduce])

  return (
    <div
      className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a0f1e]/95 text-left shadow-card"
      role="img"
      aria-label="Animated terminal showing Daniyal's developer profile"
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs text-slate-500">daniyal — zsh</span>
      </div>

      <div className="p-4 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        {LINES.slice(0, visible).map((line, i) => {
          const typing =
            !reduce && i === visible - 1 && line.type === 'cmd' && typed < line.text.length
          return (
            <p
              key={i}
              className={
                line.type === 'cmd' ? 'text-slate-300' : 'text-emerald-300/90'
              }
            >
              {line.type === 'cmd' && (
                <span className="mr-2 select-none text-sky-400" aria-hidden="true">
                  &#10097;
                </span>
              )}
              <span aria-hidden={line.type === 'cmd'}>
                {line.type === 'cmd' ? line.text.slice(0, typing ? typed : line.text.length) : line.text}
              </span>
              {!reduce && i === visible - 1 && (
                <span
                  className="ml-1 inline-block h-[14px] w-[7px] translate-y-[2px] animate-blink bg-sky-400"
                  aria-hidden="true"
                />
              )}
            </p>
          )
        })}
      </div>
    </div>
  )
}
