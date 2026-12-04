export default function QuantityPicker({ value, onChange, max = 99 }) {
  const btn =
    "flex h-8 w-8 items-center justify-center font-sans text-lg font-semibold text-slate-700 transition-colors duration-200 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm">
      <button
        type="button"
        aria-label="Decrease quantity"
        className={btn}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className="w-10 text-center text-sm font-semibold">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        className={btn}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
