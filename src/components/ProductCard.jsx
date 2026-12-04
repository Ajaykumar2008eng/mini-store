import { Link } from "react-router-dom";
import Button from "./Button";
import Stars from "./Stars";
import { HeartIcon } from "./Icons";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { formatPrice, toINR } from "../utils/formatPrice";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();
  const liked = has(product.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="aspect-square w-full bg-slate-100 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <button
          type="button"
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggle(product.id)}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border bg-white shadow-sm transition-all duration-200 hover:shadow-md ${
            liked ? "border-red-200 text-red-500" : "border-slate-200 text-slate-500 hover:text-red-500"
          }`}
        >
          <HeartIcon filled={liked} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link
          to={`/product/${product.id}`}
          className="line-clamp-1 font-semibold text-slate-900 transition-colors hover:text-teal-700"
        >
          {product.title}
        </Link>
        <p className="text-xs font-medium capitalize text-slate-500">
          {product.category}
        </p>
        <Stars rating={product.rating} />
        <p className="mt-auto pt-1 text-lg font-bold text-slate-900">
          {formatPrice(toINR(product.price))}
        </p>
        <Button className="w-full" onClick={() => addToCart(product)}>
          Add to cart
        </Button>
      </div>
    </div>
  );
}
