// Scenario 05: KPI Dashboard & Table — Typical unguided LLM output (React + Tailwind)
export function KpiCardBaseline({ open, pct }: { open: boolean; pct: number }) {
  return (
    <section className="rounded-xl border bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="text-2xl font-semibold">$48,290</span>
        <button className="rounded-md px-3 py-1.5 transition-all duration-300 focus-visible:ring-2">
          Refresh
        </button>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded bg-zinc-100">
        <div className="h-full bg-zinc-900 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      <div className={open ? 'opacity-100 transition-opacity duration-300' : 'opacity-0 transition-opacity duration-300'}>
        Live drilldown
      </div>
    </section>
  );
}
