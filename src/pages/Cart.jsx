import { Link } from "react-router-dom";
import {
  FaMinus,
  FaPlus,
  FaTrash,
  FaArrowLeft,
  FaShoppingBag,
} from "react-icons/fa";
import { useShop } from "../context/StoreContext";
import toast from "react-hot-toast";
import { STORE_CONFIG } from "../config/storeConfig";

const formatPrice = (price) => `₹${Number(price || 0).toLocaleString("en-IN")}`;

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity } = useShop();

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price || 0) * item.quantity,
    0,
  );

  const handleCheckout = () => {
    toast("Checkout will be available soon!");
  };

  const WHATSAPP_NUMBER = "8174811963";

  const handleWhatsAppCheckout = () => {
    if (!cart || cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const productDetails = cart
      .map((item, index) => {
        const price = Number(item.price || 0);
        const quantity = Number(item.quantity || 1);
        const total = price * quantity;

        return (
          `${index + 1}. ${item.name}\n` +
          `   Price: ₹${price.toLocaleString("en-IN")}\n` +
          `   Quantity: ${quantity}\n` +
          `   Subtotal: ₹${total.toLocaleString("en-IN")}`
        );
      })
      .join("\n\n");

    const grandTotal = cart.reduce(
      (total, item) =>
        total + Number(item.price || 0) * Number(item.quantity || 1),
      0,
    );

    const message = `
Hello Rika Vastralya! 👋

I would like to place an order for the following products:

${productDetails}

--------------------------------
*Grand Total: ₹${grandTotal.toLocaleString("en-IN")}*
--------------------------------

Please confirm the availability of these products.

*Customer Details:*
Name:
Delivery Address:
Contact Number:

Thank you!
  `;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  if (cart.length === 0) {
    return (
      <section className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-surface">
        <div className="text-center max-w-md">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FaShoppingBag className="text-4xl" />
          </div>

          <h1 className="font-heading text-3xl text-primary">
            Your Bag is Empty
          </h1>

          <p className="mt-3 text-gray-500">
            Looks like you haven't added anything to your bag yet. Explore our
            collection and find something you love.
          </p>

          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3 font-semibold text-white transition hover:bg-primary-container"
          >
            <FaArrowLeft />
            Continue Shopping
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
            Your Selection
          </p>

          <h1 className="mt-2 font-heading text-3xl text-primary md:text-4xl">
            Shopping Bag
          </h1>

          <p className="mt-2 text-gray-500">
            You have {cart.length} {cart.length === 1 ? "item" : "items"} in
            your bag.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          {/* Cart Items */}
          <div className="space-y-5">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                {/* Product Image */}
                <Link
                  to={`/product/${item.id}`}
                  className="h-36 w-full shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:w-28"
                >
                  <img
                    src={
                      item.image ||
                      item.images?.[0] ||
                      "/images/placeholder.png"
                    }
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </Link>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-wider text-secondary">
                      {item.category || "Rika Vastralya"}
                    </p>

                    <Link
                      to={`/product/${item.id}`}
                      className="font-heading text-lg font-semibold text-primary hover:text-secondary"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-2 font-semibold text-primary">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  {/* Quantity and Remove */}
                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="flex items-center rounded-md border border-gray-300">
                      <button
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="p-2 text-primary transition hover:text-secondary disabled:cursor-not-allowed disabled:opacity-30"
                        aria-label="Decrease quantity"
                      >
                        <FaMinus className="text-xs" />
                      </button>

                      <span className="min-w-9 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity + 1)
                        }
                        className="p-2 text-primary transition hover:text-secondary"
                        aria-label="Increase quantity"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>

                    <p className="min-w-20 text-right font-semibold text-primary">
                      {formatPrice(Number(item.price || 0) * item.quantity)}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-400 transition hover:text-red-600"
                      aria-label={`Remove ${item.name}`}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/"
              className="inline-flex items-center gap-2 pt-3 text-sm font-semibold text-primary transition hover:text-secondary"
            >
              <FaArrowLeft />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="font-heading text-xl font-semibold text-primary">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-secondary">
                  Calculated at checkout
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-base font-bold text-primary">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  Shipping charges, if applicable, are not included.
                </p>
              </div>
            </div>

            <button
              onClick={handleWhatsAppCheckout}
              disabled={cart.length === 0}
              className="w-full rounded-lg bg-primary px-6 py-3
    font-semibold text-white transition-all duration-300
    hover:bg-primary-container
    disabled:cursor-not-allowed disabled:opacity-50"
            >
              Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Thank you for shopping with Rika Vastralya.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
