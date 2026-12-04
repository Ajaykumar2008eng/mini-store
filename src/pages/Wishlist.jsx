import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProduct } from "../api/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";

export default function Wishlist() {
  const { ids, toggle } = useWishlist();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all(ids.map((id) => getProduct(id)))
      .then((list) => !cancelled && setProducts(list))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // load once when the page opens (and on retry)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retry]);

  const shown = products.filter((p) => ids.includes(p.id));

  const moveToCart = (p) => {
    addToCart(p);
    toggle(p.id);
  };

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold">Your wishlist</h1>

      {error ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-red-200 bg-white p-10 text-center shadow-sm">
          <p className="font-semibold">We couldn’t load your wishlist.</p>
          <Button onClick={() => setRetry((r) => r + 1)}>Try again</Button>
        </div>
      ) : loading ? (
        <Grid>
          {ids.map((id) => (
            <SkeletonCard key={id} />
          ))}
        </Grid>
      ) : shown.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="font-semibold">Your wishlist is empty</p>
          <p className="text-sm text-slate-500">
            Tap the heart on any product to save it here.
          </p>
          <Link to="/">
            <Button>Browse products</Button>
          </Link>
        </div>
      ) : (
        <Grid>
          {shown.map((p) => (
            <div key={p.id} className="flex flex-col gap-2">
              <ProductCard product={p} />
              <Button variant="outline" onClick={() => moveToCart(p)}>
                Move to cart
              </Button>
            </div>
          ))}
        </Grid>
      )}
    </div>
  );
}

function Grid({ children }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {children}
    </div>
  );
}
