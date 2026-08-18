import type { Product } from "../types/mobile";

interface DeviceComparisonProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: Product[];
  onRemoveCompare: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function DeviceComparison({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveCompare,
  onAddToCart,
}: DeviceComparisonProps) {
  if (!isOpen) return null;

  const specKeys = [
    { label: "Processor & Chipset", key: "chipset" },
    { label: "Display Technology", key: "display" },
    { label: "Camera Array", key: "mainCamera" },
    { label: "Front Camera", key: "frontCamera" },
    { label: "Battery Cell", key: "battery" },
    { label: "Fast Charging Speed", key: "charging" },
    { label: "Chassis & Materials", key: "materials" },
    { label: "Water & Dust Rating", key: "ipRating" },
    { label: "Device Weight", key: "weight" },
    { label: "Software & AI Engine", key: "os" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#1c1b1b]/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
      <div className="bg-[#fcf8f8] w-full max-w-6xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-white/60">
        
        {/* Header Bar */}
        <div className="p-6 border-b border-[#c4c7c8]/30 flex justify-between items-center bg-[#f6f3f2]">
          <div>
            <span className="font-label-caps text-[#7e5714] text-xs">
              BLUEPRINT COMPARISON MATRIX
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#1c1b1b]">
              Side-by-Side Architectural Specs
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white border border-[#c4c7c8]/50 flex items-center justify-center text-[#1c1b1b] hover:bg-[#1c1b1b] hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Content Body */}
        {comparedProducts.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[#444748]">No smartphones selected for comparison.</p>
            <p className="text-xs text-[#7e5714] mt-1">
              Click the "Compare" checkbox on product cards to add phones here.
            </p>
          </div>
        ) : (
          <div className="p-6 overflow-y-auto flex-1">
            <div className="grid grid-cols-12 gap-4 divide-y md:divide-y-0 md:divide-x divide-[#c4c7c8]/30">
              
              {/* Left Column Label spacer */}
              <div className="col-span-12 md:col-span-3 space-y-6 hidden md:block pr-4">
                <div className="h-44 flex items-end pb-4 font-bold text-sm text-[#1c1b1b]">
                  Technical Parameters
                </div>
                {specKeys.map((item) => (
                  <div
                    key={item.key}
                    className="h-16 flex items-center font-label-caps text-[11px] text-[#7e5714]"
                  >
                    {item.label}
                  </div>
                ))}
              </div>

              {/* Dynamic Compared Device Columns */}
              <div className="col-span-12 md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {comparedProducts.map((product) => (
                  <div key={product.id} className="space-y-6 bg-white p-4 rounded-xl border border-[#c4c7c8]/30 relative">
                    
                    {/* Remove button */}
                    <button
                      onClick={() => onRemoveCompare(product.id)}
                      className="absolute top-2 right-2 text-gray-400 hover:text-red-600"
                      title="Remove device"
                    >
                      <span className="material-symbols-outlined text-sm">cancel</span>
                    </button>

                    {/* Top Device Header */}
                    <div className="h-44 flex flex-col justify-between items-center text-center">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#f1edec] p-2">
                        <img
                          src={product.heroImage}
                          alt={product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div>
                        <span className="font-label-caps text-[9px] text-[#7e5714]">
                          {product.brand}
                        </span>
                        <h4 className="font-serif font-bold text-sm text-[#1c1b1b]">
                          {product.name}
                        </h4>
                        <span className="text-sm font-bold text-[#7e5714]">
                          ${product.basePrice}
                        </span>
                      </div>

                      <button
                        onClick={() => onAddToCart(product)}
                        className="bg-[#1c1b1b] text-white text-[11px] font-semibold px-4 py-1.5 rounded hover:bg-[#7e5714] transition-colors w-full"
                      >
                        Add to Cart
                      </button>
                    </div>

                    {/* Spec Rows */}
                    {specKeys.map((item) => {
                      const value = (product.specs as unknown as Record<string, string>)[item.key];
                      return (
                        <div
                          key={item.key}
                          className="h-16 flex flex-col justify-center border-t border-[#c4c7c8]/20 text-xs text-[#1c1b1b]"
                        >
                          <span className="md:hidden font-label-caps text-[9px] text-[#7e5714]">
                            {item.label}
                          </span>
                          <span className="font-medium line-clamp-2">{value}</span>
                        </div>
                      );
                    })}

                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
