export default function SortDropdown({ value, onChange }) {
  return (
    <select
    id="sort"
name="sort"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Sort products"
      className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-sans text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-600"
    >
      <option value="">Sort by</option>
      <option value="price-asc">Price: low to high</option>
      <option value="price-desc">Price: high to low</option>
      <option value="rating">Rating</option>
    </select>
  );
}
