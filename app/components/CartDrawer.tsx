import { useState } from "react";
import type { CartItem } from "../types/mobile";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState("");

  const rawSubtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.product.basePrice + item.selectedStorage.priceOffset;
    return acc + itemPrice * item.quantity;
  }, 0);

  const discountAmount = (rawSubtotal * discountPercent) / 100;
  const subtotalAfterDiscount = rawSubtotal - discountAmount;
  const freeShippingThreshold = 1500;
  const isFreeShipping = subtotalAfterDiscount >= freeShippingThreshold;
  const shippingCost = isFreeShipping ? 0 : 49;
  const finalTotal = subtotalAfterDiscount + shippingCost;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "STITCH10" || promoCode.trim().toUpperCase() === "ZIRIUM10") {
      setDiscountPercent(10);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Use 'STITCH10' for 10% off.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1c1b1b]/70 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fcf8f8] shadow-2xl flex flex-col justify-between border-l border-white/60">
          
          {/* Header */}
          <div className="p-6 border-b border-[#c4c7c8]/30 flex justify-between items-center bg-[#f6f3f2]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#7e5714]">
                shopping_bag
              </span>
              <h2 className="font-serif text-xl font-bold text-[#1c1b1b]">
                Shopping Atelier ({cartItems.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 hover:text-[#1c1b1b]"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          </div>

          {/* Free Shipping Tracker */}
          <div className="bg-[#ffddb1]/30 px-6 py-3 border-b border-[#c4c7c8]/20 text-xs">
            {isFreeShipping ? (
              <span className="text-[#7e5714] font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">local_shipping</span>
                You qualify for Complimentary Express Insured Delivery!
              </span>
            ) : (
              <div>
                <span className="text-[#444748]">
                  Add <strong className="text-[#1c1b1b]">${freeShippingThreshold - subtotalAfterDiscount}</strong> more for Free Express Shipping
                </span>
                <div className="w-full h-1.5 bg-[#c4c7c8]/40 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full bg-[#7e5714] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (subtotalAfterDiscount / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <span className="material-symbols-outlined text-5xl text-gray-300 mb-2">
                remove_shopping_cart
              </span>
              <p className="font-serif text-lg text-[#1c1b1b]">Your cart is currently empty</p>
              <p className="text-xs text-[#444748] mt-1">
                Explore our curated Apple, Samsung, Oppo, and Pixel smartphones.
              </p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.map((item, idx) => {
                const itemUnitPrice = item.product.basePrice + item.selectedStorage.priceOffset;
                return (
                  <div
                    key={`${item.product.id}-${item.selectedColor.name}-${item.selectedStorage.size}`}
                    className="glass-panel p-4 rounded-xl flex gap-4 border border-white/80 shadow-sm relative group"
                  >
                    <div className="w-20 h-20 rounded-lg bg-[#f1edec] p-2 flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.selectedColor.image || item.product.heroImage}
                        alt={item.product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-sm text-[#1c1b1b] truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(idx)}
                          className="text-gray-400 hover:text-red-600 text-xs"
                          title="Remove item"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                      </div>

                      <div className="text-[11px] text-[#444748] mt-0.5 space-x-2">
                        <span>{item.selectedColor.name}</span>
                        <span>•</span>
                        <span className="font-semibold text-[#1c1b1b]">
                          {item.selectedStorage.size}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#c4c7c8] rounded bg-white text-xs">
                          <button
                            onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                            className="px-2 py-0.5 hover:bg-gray-100 font-bold"
                          >
                            -
                          </button>
                          <span className="px-2 font-bold">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                            className="px-2 py-0.5 hover:bg-gray-100 font-bold"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-bold text-sm text-[#7e5714]">
                          ${itemUnitPrice * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#c4c7c8]/40 bg-white space-y-4">
              
              {/* Promo Code Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (e.g. STITCH10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-[#f1edec] text-xs px-3 py-2 rounded border border-[#c4c7c8]/40 focus:outline-none uppercase"
                />
                <button
                  onClick={handleApplyPromo}
                  className="bg-[#1c1b1b] text-white text-xs px-3 py-2 rounded hover:bg-[#7e5714]"
                >
                  Apply
                </button>
              </div>
              {promoError && (
                <p className="text-[10px] text-red-600 font-medium">{promoError}</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#444748] pt-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-[#1c1b1b]">${rawSubtotal}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-[#7e5714]">
                    <span>VIP Discount ({discountPercent}%):</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Delivery:</span>
                  <span>{isFreeShipping ? "FREE" : `$${shippingCost}`}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#c4c7c8]/30 font-bold text-base text-[#1c1b1b]">
                  <span>Total Amount:</span>
                  <span className="text-[#7e5714]">${finalTotal}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  onClose();
                  onProceedCheckout();
                }}
                className="w-full bg-[#1c1b1b] text-white font-medium text-sm py-4 rounded hover:bg-[#7e5714] transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span>Proceed to Secure Checkout</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
