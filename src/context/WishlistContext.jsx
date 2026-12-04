import { createContext, useContext, useEffect, useState } from "react";
import { getItem, setItem } from "../utils/storage";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => getItem("wishlist"));

  useEffect(() => {
    setItem("wishlist", ids);
  }, [ids]);

  const has = (id) => ids.includes(id);
  const toggle = (id) =>
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <WishlistContext.Provider value={{ ids, has, toggle, count: ids.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);
