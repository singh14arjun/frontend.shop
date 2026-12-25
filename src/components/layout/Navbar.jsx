import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { STORE_CONFIG } from "../../config/storeConfig";
import { CATEGORIES } from "../../../public/data/categories";

export default function Navbar() {
  const {
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    wishlist,
    totals,
    setIsCartOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-surface shadow-sm tracking-wide">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-stone-700 hover:text-[#7A1C1C]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
          <div className="flex  items-center gap-2">
            <p className="bg-primary text-on-primary font-heading flex justify-center items-center w-9 h-9 rounded text-lg font-semibold ">
              {STORE_CONFIG.name.charAt(0)}
            </p>
            <div className="flex flex-col gap-0">
              <a
                href="#"
                onClick={() => setActiveCategory("all")}
                className="text-xl sm:text-2xl  font-serif font-semibold text-on-surface tracking-tight font-heading"
              >
                {STORE_CONFIG.name}
              </a>
              <p className="text-sm font-label leading-1 tracking-wide text-secondary">
                {STORE_CONFIG.subTitle}
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search className="w-4 h-4  absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sarees, suits, school uniforms..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-tertiary/10 border border-tertiary rounded-full focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative p-1.5 text-stone-700" title="Wishlist">
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#C89B3C] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2  bg-primary hover:bg-primary-container text-on-primary px-3 py-1 md:py-2 rounded text-sm font-semibold  transition duration-300"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline font-label">Cart</span>
            <span className="font-label bg-secondary p-1 text-on-primary text-xs rounded leading-none">
              ({totals.itemCount})
            </span>
          </button>
        </div>
      </div>
      {/* Category Quick-Links (Desktop) */}
      {/* <nav className="hidden md:block bg-[#123C32] text-color-text-inverse">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto py-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition ${
                activeCategory === cat.id
                  ? "bg-[#C89B3C] text-color-text-inverse"
                  : "hover:bg-white/10 text-color-text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </nav> */}
      {/* Mobile Search & Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 px-4 py-3 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#7A1C1C]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  activeCategory === cat.id
                    ? "bg-[#7A1C1C] text-white border-[#7A1C1C]"
                    : "bg-stone-50 text-stone-700 border-stone-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
