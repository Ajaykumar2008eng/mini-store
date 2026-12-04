const BASE = "https://dummyjson.com/products";

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Request failed (" + res.status + ")");
  return res.json();
}

function list(path, { limit = 12, skip = 0, sortBy, order, q } = {}) {
  const p = new URLSearchParams({ limit, skip });
  if (q) p.set("q", q);
  if (sortBy) {
    p.set("sortBy", sortBy);
    p.set("order", order);
  }
  return get(`${BASE}${path}?${p}`);
}

export const getProducts = (opts) => list("", opts);
export const searchProducts = (q, opts) => list("/search", { ...opts, q });
export const getByCategory = (slug, opts) =>
  list(`/category/${encodeURIComponent(slug)}`, opts);
export const getProduct = (id) => get(`${BASE}/${id}`);
export const getCategories = () => get(`${BASE}/categories`);
