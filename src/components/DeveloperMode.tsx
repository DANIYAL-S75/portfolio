import { Code2, Wrench } from 'lucide-react'
import { developerMode } from '../data/content'

export default function DeveloperMode() {
  return (
    <div className="glass rounded-xl p-4 font-mono text-xs leading-relaxed" role="note" aria-label="Currently building">
      <div className="flex items-center gap-2 text-slate-500">
        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
        currently_building
      </div>
      <dl className="mt-2.5 space-y-1.5 text-slate-400">
        <div className="flex gap-2">
          <dt className="text-indigo-300">mode</dt>
          <dd className="text-emerald-300">{developerMode.mode ? 'true' : 'false'}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-indigo-300">stack</dt>
          <dd>{developerMode.stack}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-indigo-300">status</dt>
          <dd className="flex items-center gap-1.5">
            <Code2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
            <span className="text-emerald-300">{developerMode.status}</span>
          </dd>
        </div>
      </dl>
    </div>
  )
}
