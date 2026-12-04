export default function Stars({ rating = 0 }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className="flex items-center gap-1.5 text-sm" aria-label={`Rated ${rating} out of 5`}>
      <span className="tracking-tight text-amber-500" aria-hidden="true">
        {"★".repeat(full)}
        <span className="text-slate-300">{"★".repeat(5 - full)}</span>
      </span>
      <span className="font-medium text-slate-600">{Number(rating).toFixed(1)}</span>
    </div>
  );
}
