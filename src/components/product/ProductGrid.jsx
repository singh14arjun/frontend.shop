import { useMemo } from "react";
import { useStore } from "../../context/StoreContext";
import { products } from "../../../public/data/products";
import { CATEGORIES } from "../../../public/data/categories";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery } =
    useStore();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const activeLabel =
    CATEGORIES.find((c) => c.id === activeCategory)?.label || "All Items";

  return (
    <section
      id="catalog"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Header & Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-serif font-bold text-[#7A1C1C]">
            {activeLabel}
          </h2>
          <p className="text-sm text-stone-500">
            Showing {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                activeCategory === cat.id
                  ? "bg-[#7A1C1C] text-white border-[#7A1C1C]"
                  : "bg-white text-stone-700 border-stone-300 hover:border-[#7A1C1C]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product?.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-stone-200">
          <p className="text-stone-600 font-medium">
            No items match your current filter.
          </p>
          <button
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="mt-3 text-sm font-medium text-[#7A1C1C] hover:underline"
          >
            Clear filters and view all items
          </button>
        </div>
      )}
    </section>
  );
}
