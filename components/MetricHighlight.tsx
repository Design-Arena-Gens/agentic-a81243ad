type MetricHighlightProps = {
  value: string;
  label: string;
  sublabel?: string;
};

export function MetricHighlight({ value, label, sublabel }: MetricHighlightProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 shadow-lg shadow-slate-950/50">
      <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
        {value}
      </p>
      <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-primary-300">
        {label}
      </p>
      {sublabel ? (
        <p className="mt-3 text-sm text-slate-300/80">{sublabel}</p>
      ) : null}
    </div>
  );
}
