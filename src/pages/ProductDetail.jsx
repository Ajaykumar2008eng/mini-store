import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import Button from "../components/Button";
import QuantityPicker from "../components/QuantityPicker";
import Stars from "../components/Stars";
import { HeartIcon } from "../components/Icons";
import { formatPrice, toINR } from "../utils/formatPrice";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setImgIndex(0);
    setQty(1);
    getProduct(id)
      .then((d) => !cancelled && setProduct(d))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id, retry]);

  const back = (
    <Link
      to="/"
      className="mb-4 inline-block text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900"
    >
      ← Back to products
    </Link>
  );

  if (loading) {
    return (
      <div>
        {back}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-xl bg-slate-200" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
            <div className="h-24 w-full animate-pulse rounded bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div>
        {back}
        <div className="flex flex-col items-center gap-3 rounded-xl border border-red-200 bg-white p-10 text-center shadow-sm">
          <p className="font-semibold">We couldn’t load this product.</p>
          <Button onClick={() => setRetry((r) => r + 1)}>Try again</Button>
        </div>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];
  const outOfStock = product.stock <= 0;
  const stockText = outOfStock
    ? "Out of stock"
    : product.stock <= 5
    ? `Only ${product.stock} left`
    : "In stock";
  const liked = has(product.id);

  return (
    <div>
      {back}
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <img
            src={images[imgIndex]}
            alt={product.title}
            className="aspect-square w-full rounded-xl border border-slate-200 bg-white object-contain shadow-sm"
          />
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setImgIndex(i)}
                aria-label={`Show image ${i + 1}`}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-white shadow-sm transition-all duration-200 hover:shadow-md ${
                  i === imgIndex ? "border-teal-700 ring-2 ring-teal-600" : "border-slate-200"
                }`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">{product.title}</h1>
          {product.brand && (
            <p className="text-sm font-medium text-slate-500">
              Brand: {product.brand}
            </p>
          )}
          <Stars rating={product.rating} />
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-slate-900">
              {formatPrice(toINR(product.price))}
            </p>
            <span className="rounded-xl border border-green-200 bg-green-50 px-2 py-1 text-xs font-bold text-green-700">
              {Math.round(product.discountPercentage)}% off
            </span>
          </div>
          <p
            className={`text-sm font-semibold ${
              outOfStock || product.stock <= 5 ? "text-red-600" : "text-green-700"
            }`}
          >
            {stockText}
          </p>
          <p className="leading-relaxed text-slate-600">{product.description}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <QuantityPicker value={qty} max={product.stock} onChange={setQty} />
            <Button
              className="px-6 py-2.5"
              disabled={outOfStock}
              onClick={() => addToCart(product, qty)}
            >
              Add to cart
            </Button>
            <button
              type="button"
              aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => toggle(product.id)}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-white shadow-sm transition-all duration-200 hover:shadow-md ${
                liked ? "border-red-200 text-red-500" : "border-slate-300 text-slate-500 hover:text-red-500"
              }`}
            >
              <HeartIcon filled={liked} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
