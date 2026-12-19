
interface PlaceholderPageProps {
  title: string
  description: string
}

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <section className="mx-auto max-w-7xl">
      <p className="text-sm font-semibold text-emerald-600">
        CLEAR AIR WINDOW
      </p>

      <h2 className="mt-2 text-3xl font-bold text-slate-900">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
        {description}
      </p>

      <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-8">
        <p className="text-sm text-slate-500">
          This module is prepared for implementation in a later development phase.
        </p>
      </div>
    </section>
  )
}
