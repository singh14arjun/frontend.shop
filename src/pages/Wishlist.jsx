import { Link } from "react-router-dom";
import { FaHeart, FaShoppingBag, FaTrash, FaArrowLeft } from "react-icons/fa";
import { useShop } from "../context/StoreContext";

const formatPrice = (price) => `₹${Number(price || 0).toLocaleString("en-IN")}`;

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useShop();

  if (wishlist.length === 0) {
    return (
      <section className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-surface">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FaHeart className="text-4xl" />
          </div>

          <h1 className="font-heading text-3xl text-primary">
            Your Wishlist is Empty
          </h1>

          <p className="mt-3 text-gray-500">
            Save your favourite styles here and come back to them whenever you
            like.
          </p>

          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3 font-semibold text-white transition hover:bg-primary-container"
          >
            <FaArrowLeft />
            Explore Collection
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-surface px-4 py-12 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Your Favourite Styles
          </p>

          <h1 className="mt-2 font-heading text-3xl text-primary md:text-4xl">
            My Wishlist
          </h1>

          <p className="mt-2 text-gray-500">
            {wishlist.length} {wishlist.length === 1 ? "product" : "products"}{" "}
            saved for later.
          </p>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
          {wishlist.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={
                      product.image ||
                      product.images?.[0] ||
                      "/images/placeholder.png"
                    }
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </Link>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:bg-red-50"
                  aria-label={`Remove ${product.name} from wishlist`}
                >
                  <FaTrash className="text-sm" />
                </button>
              </div>

              {/* Details */}
              <div className="p-3 sm:p-4">
                <p className="text-xs uppercase tracking-wider text-secondary">
                  {product.category || "Rika Vastralya"}
                </p>

                <Link to={`/product/${product.id}`}>
                  <h2 className="mt-1 line-clamp-2 min-h-12 font-heading text-base font-semibold text-primary transition hover:text-secondary">
                    {product.name}
                  </h2>
                </Link>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="font-bold text-primary">
                    {formatPrice(product.price)}
                  </span>

                  {product.mrp &&
                    Number(product.mrp) > Number(product.price) && (
                      <span className="text-sm text-gray-400 line-through">
                        {formatPrice(product.mrp)}
                      </span>
                    )}
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-3 py-3 text-sm font-semibold text-white transition hover:bg-primary-container"
                >
                  <FaShoppingBag />
                  Add to Bag
                </button>
              </div>
            </article>
          ))}
        </div>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-secondary"
        >
          <FaArrowLeft />
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
