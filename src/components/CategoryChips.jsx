export default function CategoryChips({ categories, selected, onSelect }) {
  const chip = (active) =>
    `shrink-0 rounded-xl border px-4 py-2 text-sm font-medium shadow-sm transition-all duration-200 hover:shadow-md ${
      active
        ? "border-teal-700 bg-teal-700 text-white"
        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
    }`;
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      <button className={chip(selected === "")} onClick={() => onSelect("")}>
        All
      </button>
      {categories.map((c) => (
        <button
          key={c.slug}
          className={chip(selected === c.slug)}
          onClick={() => onSelect(c.slug)}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
