import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import OrderCard from "../components/OrderCard";
import Button from "../components/Button";
import { BagIcon } from "../components/Icons";

export default function Orders() {
  const { orders } = useCart();

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold">My orders</h1>
      {orders.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <BagIcon className="h-14 w-14 text-slate-300" />
          <p className="font-semibold">No orders yet</p>
          <Link to="/">
            <Button>Start shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <OrderCard key={o.orderId} order={o} />
          ))}
        </div>
      )}
    </div>
  );
}
