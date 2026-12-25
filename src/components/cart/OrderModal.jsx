import { useState } from "react";
import { X, Copy, Check, MessageCircle } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { STORE_CONFIG } from "../../config/storeConfig";

export default function OrderModal({ isOpen, onClose }) {
  const { cart, totals } = useStore();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const orderLines = cart.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.variant}) × ${item.qty} = ${
        STORE_CONFIG.currency
      }${item.price * item.qty}`,
  );

  const summaryText = [
    `*New Order - ${STORE_CONFIG.name}*`,
    customerName ? `Name: ${customerName}` : null,
    customerPhone ? `Phone: ${customerPhone}` : null,
    address ? `Address: ${address}` : null,
    "",
    "*Items:*",
    ...orderLines,
    "",
    `Subtotal: ${STORE_CONFIG.currency}${totals.subtotal}`,
    `Shipping: ${
      totals.shipping === 0
        ? "FREE"
        : `${STORE_CONFIG.currency}${totals.shipping}`
    }`,
    `*Total: ${STORE_CONFIG.currency}${totals.total}*`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const whatsappUrl = `https://wa.me/${
    STORE_CONFIG.whatsappNumber
  }?text=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 bg-[#FDF8F2]">
          <h3 className="font-serif font-bold text-lg text-[#7A1C1C]">
            Order Summary (WhatsApp)
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-stone-500 hover:text-stone-800"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="space-y-3">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your Name (optional)"
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#7A1C1C]"
            />
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="Phone Number (optional)"
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#7A1C1C]"
            />
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Delivery Address / Pickup Note (optional)"
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#7A1C1C]"
            />
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-lg p-3">
            <pre className="text-xs text-stone-700 whitespace-pre-wrap font-sans">
              {summaryText}
            </pre>
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 py-4 border-t border-stone-200 flex gap-3 bg-stone-50">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 text-sm font-medium py-2.5 rounded-lg transition"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Text
              </>
            )}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2.5 rounded-lg transition"
          >
            <MessageCircle className="w-4 h-4" />
            Send on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
