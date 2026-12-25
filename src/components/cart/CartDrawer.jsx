import { useState } from "react";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { STORE_CONFIG } from "../../config/storeConfig";
import OrderModal from "./OrderModal";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQty, totals } = useStore();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - totals.subtotal,
  );

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/40"
          onClick={() => setIsCartOpen(false)}
        />

        {/* Drawer Panel */}
        <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 bg-[#FDF8F2]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#7A1C1C]" />
              <h2 className="font-serif font-bold text-lg text-[#7A1C1C]">
                Your Cart ({totals.itemCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-stone-500 hover:text-stone-800 rounded-full hover:bg-stone-200/50"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          {totals.subtotal > 0 && (
            <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-900">
              {remainingForFreeShipping > 0 ? (
                <>
                  Add{" "}
                  <strong>
                    {STORE_CONFIG.currency}
                    {remainingForFreeShipping}
                  </strong>{" "}
                  more for free shipping!
                </>
              ) : (
                <strong>You&apos;ve unlocked free shipping!</strong>
              )}
            </div>
          )}

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-stone-500 gap-2">
                <ShoppingBag className="w-10 h-10 text-stone-300" />
                <p className="font-medium text-stone-700">Your cart is empty</p>
                <p className="text-xs">
                  Add sarees, suits, kids wear, or school uniforms to get
                  started.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.id}-${item.variant}`}
                  className="flex gap-3 border-b border-stone-100 pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded-lg bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-stone-800 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-stone-500 mb-2">
                      Variant: {item.variant}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#7A1C1C]">
                        {STORE_CONFIG.currency}
                        {item.price * item.qty}
                      </span>

                      <div className="flex items-center gap-2 border border-stone-200 rounded-lg px-1.5 py-0.5">
                        <button
                          onClick={() => updateQty(item.id, item.variant, -1)}
                          className="p-1 text-stone-600 hover:text-[#7A1C1C]"
                          aria-label="Decrease quantity"
                        >
                          {item.qty === 1 ? (
                            <Trash2 className="w-3.5 h-3.5" />
                          ) : (
                            <Minus className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.variant, 1)}
                          className="p-1 text-stone-600 hover:text-[#7A1C1C]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Totals */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-[#FDF8F2] space-y-3">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>
                    {STORE_CONFIG.currency}
                    {totals.subtotal}
                  </span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span>
                    {totals.shipping === 0
                      ? "FREE"
                      : `${STORE_CONFIG.currency}${totals.shipping}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base text-stone-900 pt-2 border-t border-stone-200">
                  <span>Total</span>
                  <span className="text-[#7A1C1C]">
                    {STORE_CONFIG.currency}
                    {totals.total}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="w-full bg-[#7A1C1C] hover:bg-[#5f1515] text-white font-medium py-3 rounded-lg transition"
              >
                Proceed to WhatsApp Order
              </button>
            </div>
          )}
        </aside>
      </div>

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </>
  );
}
