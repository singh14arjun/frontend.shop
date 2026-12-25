import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { STORE_CONFIG } from "../../config/storeConfig";

export default function ProductCard({ product }) {
  const [selectedVariant, setSelectedVariant] = useState(product?.variant[0]);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <div className="relative aspect-[4/5] bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#7A1C1C] text-[#FDF8F2] text-xs font-semibold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white transition"
          aria-label="Toggle wishlist"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? "fill-[#7A1C1C] text-[#7A1C1C]" : "text-stone-600"
            }`}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-semibold text-stone-800 text-sm line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#7A1C1C]">
            {STORE_CONFIG.currency}
            {product.price}
          </span>
          <span className="text-xs text-stone-400 line-through">
            {STORE_CONFIG.currency}
            {product.mrp}
          </span>
        </div>

        <select
          value={selectedVariant}
          onChange={(e) => setSelectedVariant(e.target.value)}
          className="mt-auto border border-stone-300 rounded-lg px-2.5 py-1.5 text-sm text-stone-700 focus:outline-none focus:border-[#7A1C1C]"
        >
          {product?.variant?.map((variant) => (
            <option key={variant} value={variant}>
              {variant}
            </option>
          ))}
        </select>

        <button
          onClick={() => addToCart(product, selectedVariant)}
          className="w-full flex items-center justify-center gap-2 bg-[#7A1C1C] hover:bg-[#5f1515] text-white text-sm font-medium py-2 rounded-lg transition"
        >
          <ShoppingBag className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
