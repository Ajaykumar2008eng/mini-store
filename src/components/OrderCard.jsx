import { useState } from "react";
import { formatPrice } from "../utils/formatPrice";

export default function OrderCard({ order }) {
  const [open, setOpen] = useState(false);
  const itemCount = order.items.reduce((n, i) => n + i.qty, 0);
  const date = new Date(order.date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center justify-between gap-2 p-4 text-left font-sans transition-colors hover:bg-slate-50"
      >
        <div>
          <p className="font-bold text-slate-900">{order.orderId}</p>
          <p className="text-xs text-slate-500">{date}</p>
        </div>
        <div className="text-right text-sm">
          <p className="text-slate-500">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
          <p className="font-bold text-teal-700">{formatPrice(order.total)}</p>
        </div>
      </button>
      {open && (
        <ul className="divide-y divide-slate-100 border-t border-slate-200">
          {order.items.map((i) => (
            <li key={i.id} className="flex items-center gap-3 p-3">
              <img src={i.thumbnail} alt={i.title} className="h-12 w-12 rounded-xl bg-slate-100 object-cover" />
              <p className="flex-1 text-sm font-medium">{i.title}</p>
              <p className="text-sm text-slate-500">
                {i.qty} × {formatPrice(i.price)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
