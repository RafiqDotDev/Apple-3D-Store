import { useState } from "react";
import type { Product, ColorVariant, StorageTier } from "../types/mobile";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedColor: ColorVariant,
    selectedStorage: StorageTier,
    quantity: number
  ) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState<ColorVariant>(
    product.colors[0]
  );
  const [selectedStorage, setSelectedStorage] = useState<StorageTier>(
    product.storageOptions[0]
  );
  const [selectedImage, setSelectedImage] = useState<string>(
    product.heroImage
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"overview" | "blueprint" | "warranty">("overview");

  const computedPrice = product.basePrice + selectedStorage.priceOffset;

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedStorage, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1c1b1b]/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
      <div className="bg-[#fcf8f8] w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white/60">
        
        {/* Close Button Mobile */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/80 border border-[#c4c7c8]/50 flex items-center justify-center text-[#1c1b1b] hover:bg-[#1c1b1b] hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 bg-[#f1edec] p-6 md:p-8 flex flex-col justify-between items-center relative">
          
          <div className="w-full flex justify-between items-center z-10 mb-4">
            <span className="font-label-caps text-xs text-[#7e5714]">
              {product.brand} • {product.category}
            </span>
            <span className="text-xs bg-[#1c1b1b] text-white px-2.5 py-1 rounded font-semibold">
              {product.releaseYear} EDITION
            </span>
          </div>

          {/* Featured Image Frame */}
          <div className="relative aspect-square w-full max-w-sm flex items-center justify-center my-auto">
            <img
              src={selectedImage || selectedColor.image}
              alt={product.name}
              className="w-full h-full object-contain filter drop-shadow-xl transition-all duration-300"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 z-10 mt-4 overflow-x-auto no-scrollbar">
            {product.images.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(imgUrl)}
                className={`w-14 h-14 rounded-lg bg-white p-1 border transition-all ${
                  selectedImage === imgUrl
                    ? "border-[#7e5714] ring-2 ring-[#7e5714]/30"
                    : "border-[#c4c7c8]/40 hover:border-[#747878]"
                }`}
              >
                <img
                  src={imgUrl}
                  alt="thumbnail"
                  className="w-full h-full object-cover rounded"
                />
              </button>
            ))}
          </div>

        </div>

        {/* Right Column: Configuration & Specs */}
        <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex justify-between items-start">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1c1b1b]">
                  {product.name}
                </h2>
                <div className="text-right">
                  <span className="font-sans text-2xl font-bold text-[#7e5714]">
                    ${computedPrice}
                  </span>
                  {selectedStorage.priceOffset > 0 && (
                    <span className="block text-[10px] text-gray-400">
                      (+${selectedStorage.priceOffset} storage)
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-[#444748] italic font-serif mt-1">
                "{product.tagline}"
              </p>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-[#c4c7c8]/40 gap-6 text-xs font-semibold">
              <button
                onClick={() => setActiveTab("overview")}
                className={`pb-2 transition-colors ${
                  activeTab === "overview"
                    ? "text-[#1c1b1b] border-b-2 border-[#7e5714]"
                    : "text-[#747878] hover:text-[#1c1b1b]"
                }`}
              >
                Configurator
              </button>
              <button
                onClick={() => setActiveTab("blueprint")}
                className={`pb-2 transition-colors ${
                  activeTab === "blueprint"
                    ? "text-[#1c1b1b] border-b-2 border-[#7e5714]"
                    : "text-[#747878] hover:text-[#1c1b1b]"
                }`}
              >
                Blueprint Specs
              </button>
              <button
                onClick={() => setActiveTab("warranty")}
                className={`pb-2 transition-colors ${
                  activeTab === "warranty"
                    ? "text-[#1c1b1b] border-b-2 border-[#7e5714]"
                    : "text-[#747878] hover:text-[#1c1b1b]"
                }`}
              >
                Guarantees
              </button>
            </div>

            {/* Tab 1: Configurator */}
            {activeTab === "overview" && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Color Selection */}
                <div>
                  <label className="font-label-caps text-[11px] text-[#7e5714] block mb-2">
                    FINISH: <strong className="text-[#1c1b1b]">{selectedColor.name}</strong>
                  </label>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => {
                          setSelectedColor(color);
                          if (color.image) setSelectedImage(color.image);
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                          selectedColor.name === color.name
                            ? "border-[#7e5714] ring-2 ring-[#7e5714]/20 bg-white"
                            : "border-[#c4c7c8]/60 bg-[#f1edec] hover:border-gray-400"
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-gray-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Storage Tier Selection */}
                <div>
                  <label className="font-label-caps text-[11px] text-[#7e5714] block mb-2">
                    STORAGE CAPACITY
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {product.storageOptions.map((tier) => (
                      <button
                        key={tier.size}
                        onClick={() => setSelectedStorage(tier)}
                        className={`py-3 px-3 rounded-lg border text-center transition-all ${
                          selectedStorage.size === tier.size
                            ? "border-[#7e5714] bg-[#ffddb1]/20 font-bold text-[#1c1b1b] shadow-sm"
                            : "border-[#c4c7c8]/60 bg-white text-[#444748] hover:border-gray-400"
                        }`}
                      >
                        <span className="block text-sm">{tier.size}</span>
                        <span className="block text-[10px] text-gray-500 font-normal">
                          {tier.priceOffset > 0 ? `+$${tier.priceOffset}` : "Base Included"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <p className="text-xs text-[#444748] leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>
            )}

            {/* Tab 2: Technical Blueprint Specs */}
            {activeTab === "blueprint" && (
              <div className="space-y-3 text-xs text-[#1c1b1b] max-h-64 overflow-y-auto pr-2 animate-in fade-in duration-200">
                <div className="flex justify-between py-2 border-b border-[#c4c7c8]/30">
                  <span className="text-[#444748]">Silicon Compute:</span>
                  <span className="font-semibold">{product.specs.chipset}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#c4c7c8]/30">
                  <span className="text-[#444748]">Display Matrix:</span>
                  <span className="font-semibold">{product.specs.display}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#c4c7c8]/30">
                  <span className="text-[#444748]">Main Camera Suite:</span>
                  <span className="font-semibold text-right max-w-xs">{product.specs.mainCamera}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#c4c7c8]/30">
                  <span className="text-[#444748]">Battery Cell:</span>
                  <span className="font-semibold">{product.specs.battery}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#c4c7c8]/30">
                  <span className="text-[#444748]">Charging Tech:</span>
                  <span className="font-semibold">{product.specs.charging}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#c4c7c8]/30">
                  <span className="text-[#444748]">Materials:</span>
                  <span className="font-semibold">{product.specs.materials}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#c4c7c8]/30">
                  <span className="text-[#444748]">Water Resistance:</span>
                  <span className="font-semibold">{product.specs.ipRating}</span>
                </div>
              </div>
            )}

            {/* Tab 3: Guarantees */}
            {activeTab === "warranty" && (
              <div className="space-y-4 text-xs text-[#444748] animate-in fade-in duration-200">
                <div className="glass-panel p-4 rounded-lg flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#7e5714]">verified</span>
                  <div>
                    <h5 className="font-bold text-[#1c1b1b]">2-Year Atelier Warranty</h5>
                    <p className="mt-0.5">Includes full coverage for manufacturing hardware defects and battery health replacement under 80% capability.</p>
                  </div>
                </div>
                <div className="glass-panel p-4 rounded-lg flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#7e5714]">local_shipping</span>
                  <div>
                    <h5 className="font-bold text-[#1c1b1b]">Insured Express Logistics</h5>
                    <p className="mt-0.5">Dispatched in tamper-evident sealed packaging via FedEx Priority with signature verification upon delivery.</p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Action Footer */}
          <div className="pt-6 mt-6 border-t border-[#c4c7c8]/40 flex items-center gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center border border-[#c4c7c8] rounded bg-[#f1edec]">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-9 text-[#1c1b1b] hover:bg-[#e5e2e1] font-bold"
              >
                -
              </button>
              <span className="w-8 text-center text-xs font-bold text-[#1c1b1b]">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-9 text-[#1c1b1b] hover:bg-[#e5e2e1] font-bold"
              >
                +
              </button>
            </div>

            {/* Add to Cart CTA */}
            <button
              onClick={handleAdd}
              className="flex-1 bg-[#1c1b1b] text-white font-medium text-xs md:text-sm py-3.5 px-6 rounded hover:bg-[#7e5714] transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span className="material-symbols-outlined text-lg">shopping_bag</span>
              <span>Add to Cart • ${(computedPrice * quantity).toLocaleString()}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
