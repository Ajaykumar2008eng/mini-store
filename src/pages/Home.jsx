import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  getByCategory,
  getCategories,
  getProducts,
  searchProducts,
} from "../api/products";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import CategoryChips from "../components/CategoryChips";
import SortDropdown from "../components/SortDropdown";
import Button from "../components/Button";

const LIMIT = 12;
const SORTS = {
  "": {},
  "price-asc": { sortBy: "price", order: "asc" },
  "price-desc": { sortBy: "price", order: "desc" },
  rating: { sortBy: "rating", order: "desc" },
};

export default function Home() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const q = params.get("q") || "";

  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (q) setCategory("");
  }, [q]);

  const fetchPage = useCallback(
    (skip) => {
      const opts = { limit: LIMIT, skip, ...SORTS[sort] };
      if (q) return searchProducts(q, opts);
      if (category) return getByCategory(category, opts);
      return getProducts(opts);
    },
    [q, category, sort]
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchPage(0)
      .then((d) => {
        if (cancelled) return;
        setProducts(d.products);
        setTotal(d.total);
      })
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [fetchPage, retry]);

  const loadMore = () => {
    setLoadingMore(true);
    fetchPage(products.length)
      .then((d) => setProducts((prev) => [...prev, ...d.products]))
      .catch((e) => setError(e.message))
      .finally(() => setLoadingMore(false));
  };

  const selectCategory = (slug) => {
    setCategory(slug);
    if (q) navigate("/");
  };

  return (
    <div className="space-y-5">
      <CategoryChips
        categories={categories}
        selected={q ? null : category}
        onSelect={selectCategory}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">
          {q ? `Results for “${q}”` : "All products"}
        </h1>
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {error ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-red-200 bg-white p-10 text-center shadow-sm">
          <p className="font-semibold text-slate-800">
            We couldn’t load the products.
          </p>
          <p className="text-sm text-slate-500">
            Check your internet connection and try again.
          </p>
          <Button onClick={() => setRetry((r) => r + 1)}>Try again</Button>
        </div>
      ) : loading ? (
        <Grid>
          {Array.from({ length: LIMIT }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </Grid>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="font-semibold text-slate-800">No products found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try a different search or category.
          </p>
        </div>
      ) : (
        <>
          <Grid>
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Grid>
          {products.length < total && (
            <div className="flex justify-center pt-2">
              <Button variant="outline" onClick={loadMore} disabled={loadingMore}>
                {loadingMore ? "Loading..." : "Load more"}
              </Button>
            </div>
          )}
        </>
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
