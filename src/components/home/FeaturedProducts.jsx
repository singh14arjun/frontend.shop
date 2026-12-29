import { products } from "../../../public/data/products";
import { useShop } from "../../context/StoreContext";
import { FaHeart, FaRegHeart, FaShoppingBag } from "react-icons/fa";

export default function FeaturedProducts() {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();

  return (
    <section className="w-full bg-surface px-4 py-12 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Our Collection
          </p>

          <h2 className="font-heading text-3xl font-bold text-primary md:text-4xl">
            Featured Products
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500">
            Discover our beautiful collection for the entire family.
          </p>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {products?.map((product) => {
            const liked = isWishlisted(product.id);

            return (
              <div
                key={product.id}
                className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-primary/5">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Wishlist */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={
                      liked ? "Remove from wishlist" : "Add to wishlist"
                    }
                    aria-pressed={liked}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
                  >
                    {liked ? (
                      <FaHeart className="text-lg text-red-500" />
                    ) : (
                      <FaRegHeart className="text-lg text-primary" />
                    )}
                  </button>
                </div>

                {/* Details */}
                <div className="p-3 md:p-4">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-secondary">
                    {product.categoryId}
                  </p>

                  <h3 className="line-clamp-1 text-sm font-semibold text-primary md:text-base">
                    {product.name}
                  </h3>

                  {/* Price */}
                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-bold text-primary">
                      ₹{product.price}
                    </span>

                    {product.mrp > product.price && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.mrp}
                      </span>
                    )}
                  </div>

                  {/* Add to Bag */}
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold text-white transition-all hover:bg-primary-container sm:text-sm"
                  >
                    <FaShoppingBag />
                    Add to Bag
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
