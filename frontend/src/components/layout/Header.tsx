
import { Wind } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex min-h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
      <div>
        <p className="text-sm font-semibold text-slate-800">
          Environmental Monitoring Workspace
        </p>
        <p className="text-xs text-slate-500">
          Understand air quality. Plan outdoor activities.
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2">
        <Wind size={16} className="text-emerald-600" />
        <span className="text-xs font-medium text-emerald-700">
          Clear Air Window
        </span>
      </div>
    </header>
  )
}
