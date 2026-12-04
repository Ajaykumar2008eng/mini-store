import { Link, Navigate, useLocation } from "react-router-dom";
import Button from "../components/Button";
import { formatPrice } from "../utils/formatPrice";

export default function OrderSuccess() {
  const { state } = useLocation();
  const order = state?.order;
  if (!order) return <Navigate to="/" replace />;

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
        ✓
      </div>
      <h1 className="mt-4 text-2xl font-bold">Order placed</h1>
      <p className="mt-2 text-sm text-slate-500">
        Your order <span className="font-semibold text-slate-800">{order.orderId}</span>{" "}
        for {formatPrice(order.total)} is confirmed.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/orders">
          <Button variant="outline">View my orders</Button>
        </Link>
        <Link to="/">
          <Button>Continue shopping</Button>
        </Link>
      </div>
    </div>
  );
}
