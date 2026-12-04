import { createContext, useContext, useEffect, useRef, useState } from "react";
import { getItem, setItem } from "../utils/storage";
import { toINR } from "../utils/formatPrice";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => getItem("cart"));
  const [orders, setOrders] = useState(() => getItem("orders"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ message: "", visible: false });
  const timer = useRef(null);

  useEffect(() => {
    setItem("cart", cart);
    console.log("Cart updated:", cart);
    console.table(cart);
  }, [cart]);

  useEffect(() => {
    setItem("orders", orders);
  }, [orders]);

  const showToast = (message) => {
    clearTimeout(timer.current);
    setToast({ message, visible: true });
    timer.current = setTimeout(
      () => setToast((t) => ({ ...t, visible: false })),
      2000
    );
  };

  // product comes from the API (price in USD)
  const addToCart = (product, qty = 1) => {
    console.log("Added to cart:", product.title, "| qty:", qty);
    const stock = product.stock ?? 99;
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, stock) } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: toINR(product.price),
          thumbnail: product.thumbnail,
          stock,
          qty: Math.min(qty, stock),
        },
      ];
    });
    showToast("Added to cart");
  };

  const setQty = (id, qty) =>
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, Math.min(qty, i.stock)) } : i
      )
    );

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  const count = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = cart.reduce((n, i) => n + i.price * i.qty, 0);
  const delivery = cart.length === 0 || subtotal > 999 ? 0 : 49;
  const total = subtotal + delivery;

  const placeOrder = () => {
    const order = {
      orderId: "ORD-" + Date.now(),
      items: cart,
      total,
      date: new Date().toISOString(),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setDrawerOpen(false);
    return order;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        count,
        subtotal,
        delivery,
        total,
        addToCart,
        setQty,
        removeFromCart,
        placeOrder,
        drawerOpen,
        openCart: () => setDrawerOpen(true),
        closeCart: () => setDrawerOpen(false),
        toast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);