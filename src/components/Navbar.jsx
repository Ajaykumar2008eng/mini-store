import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { BagIcon, CartIcon, HeartIcon, SearchIcon } from "./Icons";

const iconBtn =
  "relative flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-100 hover:shadow-md";

const Badge = ({ n }) =>
  n > 0 ? (
    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-700 px-1 text-xs font-bold text-white">
      {n}
    </span>
  ) : null;

export default function Navbar() {
  const { count, openCart } = useCart();
  const { count: wishCount } = useWishlist();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [text, setText] = useState(params.get("q") || "");

  useEffect(() => {
    setText(params.get("q") || "");
  }, [params]);

  const submit = (e) => {
    e.preventDefault();
    const q = text.trim();
    navigate(q ? `/?q=${encodeURIComponent(q)}` : "/");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
        <Link to="/" className="text-xl font-bold text-teal-700">
          ShopKart
        </Link>

        <form
          onSubmit={submit}
          className="order-last flex w-full items-center rounded-xl border border-slate-300 bg-white shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-teal-600 md:order-none md:w-auto md:flex-1"
        >
          <input
            id="search"
            name="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-2 font-sans text-sm outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="px-3 text-slate-500 transition-colors hover:text-teal-700"
          >
            <SearchIcon />
          </button>
        </form>

        <nav className="ml-auto flex items-center gap-2 md:ml-0">
          <Link to="/orders" className={iconBtn}>
            <BagIcon />
            <span className="hidden sm:inline">My Orders</span>
          </Link>
          <Link to="/wishlist" className={iconBtn} aria-label="Wishlist">
            <HeartIcon />
            <Badge n={wishCount} />
          </Link>
          <button className={iconBtn} onClick={openCart} aria-label="Open cart">
            <CartIcon />
            <Badge n={count} />
          </button>
        </nav>
      </div>
    </header>
  );
}
