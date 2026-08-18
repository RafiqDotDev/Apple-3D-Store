import { useState } from "react";
import type { CartItem } from "../types/mobile";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "apple" | "google" | "crypto">("card");
  const [formData, setFormData] = useState({
    name: "Alex Vance",
    email: "alex.vance@atelier.com",
    address: "742 Evergreen Terrace",
    city: "San Francisco",
    postalCode: "94107",
    cardNumber: "4532 •••• •••• 8892",
  });

  const totalAmount = cartItems.reduce((acc, item) => {
    const itemPrice = item.product.basePrice + item.selectedStorage.priceOffset;
    return acc + itemPrice * item.quantity;
  }, 0);

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3); // Show confirmation receipt
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1c1b1b]/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
      <div className="bg-[#fcf8f8] w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-white/60">
        
        {/* Header */}
        <div className="p-6 border-b border-[#c4c7c8]/30 flex justify-between items-center bg-[#f6f3f2]">
          <div>
            <span className="font-label-caps text-[#7e5714] text-xs">SECURE ACQUISITION</span>
            <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">
              {step === 3 ? "Order Confirmation Receipt" : "Checkout Studio"}
            </h3>
          </div>
          {step !== 3 && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 hover:text-[#1c1b1b]"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          )}
        </div>

        {/* Step Indicator */}
        {step !== 3 && (
          <div className="flex border-b border-[#c4c7c8]/30 bg-white text-xs font-semibold">
            <div className={`flex-1 py-3 text-center border-b-2 ${step === 1 ? "border-[#7e5714] text-[#1c1b1b]" : "border-transparent text-gray-400"}`}>
              1. Delivery Address
            </div>
            <div className={`flex-1 py-3 text-center border-b-2 ${step === 2 ? "border-[#7e5714] text-[#1c1b1b]" : "border-transparent text-gray-400"}`}>
              2. Payment Vault
            </div>
          </div>
        )}

        {/* Step 1: Delivery Details */}
        {step === 1 && (
          <form onSubmit={() => setStep(2)} className="p-6 space-y-4 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                  FULL NAME
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none focus:border-[#7e5714]"
                />
              </div>

              <div>
                <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none focus:border-[#7e5714]"
                />
              </div>
            </div>

            <div>
              <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                STREET ADDRESS
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none focus:border-[#7e5714]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                  CITY
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none focus:border-[#7e5714]"
                />
              </div>
              <div>
                <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                  POSTAL CODE
                </label>
                <input
                  type="text"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none focus:border-[#7e5714]"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-[#c4c7c8]/30">
              <span className="font-bold text-[#1c1b1b] text-sm">
                Total: <span className="text-[#7e5714]">${totalAmount}</span>
              </span>
              <button
                type="submit"
                className="bg-[#1c1b1b] text-white text-xs font-semibold px-6 py-3 rounded hover:bg-[#7e5714] transition-all"
              >
                Continue to Payment
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment Selection */}
        {step === 2 && (
          <form onSubmit={handleCompleteOrder} className="p-6 space-y-5 overflow-y-auto">
            <div>
              <label className="font-label-caps text-[10px] text-gray-500 block mb-2">
                SELECT PAYMENT METHOD
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`p-3 rounded-lg border text-xs font-semibold flex items-center gap-2 ${
                    paymentMethod === "card"
                      ? "border-[#7e5714] bg-[#ffddb1]/30 text-[#1c1b1b]"
                      : "border-[#c4c7c8]/60 bg-white text-gray-600"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">credit_card</span>
                  Credit Card
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("apple")}
                  className={`p-3 rounded-lg border text-xs font-semibold flex items-center gap-2 ${
                    paymentMethod === "apple"
                      ? "border-[#7e5714] bg-[#ffddb1]/30 text-[#1c1b1b]"
                      : "border-[#c4c7c8]/60 bg-white text-gray-600"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">phone_iphone</span>
                  Apple Pay
                </button>
              </div>
            </div>

            {paymentMethod === "card" && (
              <div className="space-y-3 pt-2">
                <div>
                  <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                    CARD NUMBER
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                      EXPIRY
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      defaultValue="12/28"
                      className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                      CVC
                    </label>
                    <input
                      type="text"
                      placeholder="889"
                      defaultValue="889"
                      className="w-full bg-[#f1edec] text-xs px-3 py-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 flex justify-between items-center border-t border-[#c4c7c8]/30">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs text-gray-500 hover:text-[#1c1b1b]"
              >
                Back to Address
              </button>
              <button
                type="submit"
                className="bg-[#7e5714] text-white text-xs font-bold px-8 py-3 rounded hover:bg-[#1c1b1b] transition-all shadow-md"
              >
                Authorize Payment • ${totalAmount}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation Receipt */}
        {step === 3 && (
          <div className="p-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-[#ffddb1] text-[#7e5714] flex items-center justify-center mx-auto shadow-md">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-[#1c1b1b]">
              Acquisition Confirmed!
            </h3>

            <p className="text-xs text-[#444748] max-w-md mx-auto">
              Thank you, <strong className="text-[#1c1b1b]">{formData.name}</strong>. Your official order receipt <strong className="text-[#7e5714]">#ZIR-{Math.floor(100000 + Math.random() * 900000)}</strong> has been sent to {formData.email}.
            </p>

            <div className="glass-panel p-4 rounded-xl text-xs text-left max-w-md mx-auto space-y-2 border border-white">
              <div className="flex justify-between border-b border-gray-200 pb-2 font-bold text-[#1c1b1b]">
                <span>Shipping Address:</span>
                <span>{formData.address}, {formData.city}</span>
              </div>
              <div className="flex justify-between font-bold text-[#7e5714]">
                <span>Dispatched Via:</span>
                <span>FedEx Priority Insured Air</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-[#1c1b1b] text-white text-xs font-semibold px-8 py-3.5 rounded hover:bg-[#7e5714] transition-all mt-4"
            >
              Return to Digital Atelier
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
