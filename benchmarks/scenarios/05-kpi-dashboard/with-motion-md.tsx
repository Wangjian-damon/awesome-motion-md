// Scenario 05: KPI Dashboard & Table — With standard/MOTION.md (Tailwind TSX, max 380ms)
export function KpiCardMotion({ open, pct }: { open: boolean; pct: number }) {
  return (
    <section className="rounded-xl border bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="text-2xl font-semibold tabular-nums">$48,290</span>
        <button className="rounded-md px-3 py-1.5 transition-transform duration-150 active:scale-[0.975] focus-visible:ring-2 motion-reduce:transition-none">
          Refresh
        </button>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded bg-zinc-100">
        <div
          className="h-full origin-left bg-zinc-900 transition-transform duration-300 motion-reduce:transition-none"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, pct / 100))})` }}
        />
      </div>
      <div
        className={
          open
            ? 'origin-top scale-100 opacity-100 transition-transform duration-200 motion-reduce:transition-none'
            : 'origin-top scale-95 opacity-0 transition-transform duration-150 motion-reduce:transition-none'
        }
      >
        Live drilldown
      </div>
    </section>
  );
}
