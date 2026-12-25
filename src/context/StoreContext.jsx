import { createContext, useContext, useState, useMemo } from "react";
import { STORE_CONFIG } from "../config/storeConfig";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product, variant) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.variant === variant,
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.variant === variant
            ? { ...item, qty: item.qty + 1 }
            : item,
        );
      }
      return [...prev, { ...product, variant, qty: 1 }];
    });
  };

  const updateQty = (id, variant, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.variant === variant
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping =
      subtotal === 0 || subtotal >= STORE_CONFIG.freeShippingThreshold
        ? 0
        : STORE_CONFIG.shippingFee;
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    return { subtotal, shipping, total: subtotal + shipping, itemCount };
  }, [cart]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQty,
        toggleWishlist,
        totals,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
