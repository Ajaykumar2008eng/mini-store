import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import Button from "./Button";
import { CartIcon, CloseIcon } from "./Icons";
import { formatPrice } from "../utils/formatPrice";

export default function CartDrawer() {
  const { cart, drawerOpen, closeCart, subtotal, delivery, total, placeOrder } =
    useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeCart]);

  const handlePlace = () => {
    const order = placeOrder();
    navigate("/order-success", { state: { order } });
  };

  const row = "flex justify-between text-sm";

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
       inert={!drawerOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-slate-50 shadow-2xl transition-all duration-300 ${
          drawerOpen ? "translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4">
          <h2 className="text-lg font-bold">Your cart</h2>
          <button
            aria-label="Close cart"
            onClick={closeCart}
            className="rounded-xl border border-slate-200 p-2 text-slate-600 shadow-sm transition-all duration-200 hover:bg-slate-100 hover:shadow-md"
          >
            <CloseIcon />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <CartIcon className="h-16 w-16 text-slate-300" />
            <p className="font-semibold text-slate-700">Your cart is empty</p>
            <Button onClick={() => { closeCart(); navigate("/"); }}>
              Start shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {cart.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <div className="space-y-2 border-t border-slate-200 bg-white p-4">
              <div className={row}>
                <span className="text-slate-500">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className={row}>
                <span className="text-slate-500">Delivery</span>
                <span className="font-semibold">
                  {delivery === 0 ? "Free" : formatPrice(delivery)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
                <span className="font-bold">Total</span>
                <span className="font-bold text-teal-700">{formatPrice(total)}</span>
              </div>
              <Button className="mt-2 w-full py-3" onClick={handlePlace}>
                Place order
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
