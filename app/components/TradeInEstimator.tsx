import { useState } from "react";

interface TradeInEstimatorProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyTradeInCredit: (creditAmount: number) => void;
}

export function TradeInEstimator({
  isOpen,
  onClose,
  onApplyTradeInCredit,
}: TradeInEstimatorProps) {
  if (!isOpen) return null;

  const [brand, setBrand] = useState("Apple");
  const [model, setModel] = useState("iPhone 15 Pro Max");
  const [condition, setCondition] = useState<"Flawless" | "Good" | "Fair">("Flawless");

  const tradeInDatabase: Record<string, Record<string, number>> = {
    Apple: {
      "iPhone 15 Pro Max": 750,
      "iPhone 15 Pro": 650,
      "iPhone 14 Pro Max": 550,
      "iPhone 14 Pro": 480,
      "iPhone 13 Pro": 380,
    },
    Samsung: {
      "Galaxy S24 Ultra": 700,
      "Galaxy S24+": 520,
      "Galaxy S23 Ultra": 490,
      "Galaxy Z Fold5": 620,
    },
    Oppo: {
      "Find X7 Ultra": 600,
      "Find N3 Fold": 680,
      "Find X6 Pro": 420,
    },
    Google: {
      "Pixel 8 Pro": 450,
      "Pixel 8": 320,
      "Pixel 7 Pro": 260,
    },
  };

  const baseCredit = tradeInDatabase[brand]?.[model] || 400;

  const conditionMultiplier =
    condition === "Flawless" ? 1.0 : condition === "Good" ? 0.85 : 0.65;

  const calculatedCredit = Math.round(baseCredit * conditionMultiplier);

  const availableModels = Object.keys(tradeInDatabase[brand] || {});

  return (
    <div className="fixed inset-0 z-50 bg-[#1c1b1b]/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
      <div className="bg-[#fcf8f8] w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-white/60">
        
        {/* Header */}
        <div className="p-6 border-b border-[#c4c7c8]/30 flex justify-between items-center bg-[#f6f3f2]">
          <div>
            <span className="font-label-caps text-[#7e5714] text-xs">
              TRADE-IN VAULT CALCULATOR
            </span>
            <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">
              Estimate Instant Device Credit
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 hover:text-[#1c1b1b]"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Brand & Model Selectors */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                CURRENT BRAND
              </label>
              <select
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  const firstModel = Object.keys(tradeInDatabase[e.target.value] || {})[0];
                  if (firstModel) setModel(firstModel);
                }}
                className="w-full bg-[#f1edec] text-xs font-semibold text-[#1c1b1b] p-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none"
              >
                {Object.keys(tradeInDatabase).map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-label-caps text-[10px] text-gray-500 block mb-1">
                DEVICE MODEL
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-[#f1edec] text-xs font-semibold text-[#1c1b1b] p-2.5 rounded border border-[#c4c7c8]/50 focus:outline-none"
              >
                {availableModels.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Condition Selectors */}
          <div>
            <label className="font-label-caps text-[10px] text-gray-500 block mb-2">
              PHYSICAL CONDITION
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(["Flawless", "Good", "Fair"] as const).map((cond) => (
                <button
                  key={cond}
                  onClick={() => setCondition(cond)}
                  className={`py-3 px-3 rounded-lg border text-center text-xs transition-all ${
                    condition === cond
                      ? "border-[#7e5714] bg-[#ffddb1]/30 font-bold text-[#1c1b1b]"
                      : "border-[#c4c7c8]/50 bg-white text-gray-600"
                  }`}
                >
                  <span className="block font-semibold">{cond}</span>
                  <span className="block text-[10px] text-gray-400 font-normal">
                    {cond === "Flawless"
                      ? "No scratches"
                      : cond === "Good"
                      ? "Minor wear"
                      : "Screen scuffs"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Valuation Output Box */}
          <div className="glass-panel p-6 rounded-xl text-center space-y-1 border border-white">
            <span className="font-label-caps text-xs text-[#7e5714]">
              INSTANT ESTIMATED VALUE CREDIT
            </span>
            <div className="text-4xl font-serif font-bold text-[#7e5714]">
              ${calculatedCredit}
            </div>
            <p className="text-xs text-[#444748] pt-1">
              Applied directly as an instant discount toward your new smartphone acquisition.
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={() => {
              onApplyTradeInCredit(calculatedCredit);
              onClose();
            }}
            className="w-full bg-[#1c1b1b] text-white text-xs font-semibold py-3.5 rounded hover:bg-[#7e5714] transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">sync_alt</span>
            <span>Apply ${calculatedCredit} Trade-In Credit</span>
          </button>

        </div>

      </div>
    </div>
  );
}
