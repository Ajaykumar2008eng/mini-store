import QuantityPicker from "./QuantityPicker";
import Button from "./Button";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

export default function CartItem({ item }) {
  const { setQty, removeFromCart } = useCart();
  return (
    <div className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="h-20 w-20 shrink-0 rounded-xl bg-slate-100 object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="line-clamp-1 text-sm font-semibold text-slate-900">{item.title}</p>
        <p className="text-sm font-bold text-teal-700">{formatPrice(item.price)}</p>
        <div className="flex items-center justify-between gap-2">
          <QuantityPicker
            value={item.qty}
            max={item.stock}
            onChange={(q) => setQty(item.id, q)}
          />
          <Button variant="danger" className="px-3 py-1 text-xs" onClick={() => removeFromCart(item.id)}>
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}
