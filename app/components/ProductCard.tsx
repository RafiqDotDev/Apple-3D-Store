import type { Product } from "../types/mobile";

interface ProductCardProps {
  product: Product;
  isWide?: boolean;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isCompared: boolean;
  onToggleCompare: (product: Product) => void;
}

export function ProductCard({
  product,
  isWide = false,
  onSelectProduct,
  onAddToCart,
  isCompared,
  onToggleCompare,
}: ProductCardProps) {
  return (
    <div
      className={`product-card group relative overflow-hidden rounded-xl bg-white border border-[#c4c7c8]/40 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col ${
        isWide ? "md:col-span-8 aspect-video md:aspect-auto md:h-[460px]" : "md:col-span-4 aspect-square md:h-[460px]"
      }`}
    >
      {/* Background & Device Image Frame */}
      <div className="relative w-full h-full bg-gradient-to-b from-[#fcf8f8] to-[#f1edec]/80 flex items-center justify-center p-6 overflow-hidden">
        <img
          src={product.heroImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 rounded-lg"
        />

        {/* Top Floating Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <span className="font-label-caps text-[10px] bg-[#1c1b1b]/90 text-white px-3 py-1 rounded-full backdrop-blur-md">
            {product.brand}
          </span>

          {/* Compare Checkbox pill */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product);
            }}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 transition-all ${
              isCompared
                ? "bg-[#7e5714] text-white"
                : "bg-white/80 backdrop-blur-md text-[#1c1b1b] hover:bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-xs">
              {isCompared ? "check_circle" : "add_circle"}
            </span>
            <span>{isCompared ? "Compared" : "Compare"}</span>
          </button>
        </div>

        {/* Permanent Bottom Specs Snippet (Visible on default) */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end z-10 group-hover:opacity-0 transition-opacity duration-300">
          <div className="glass-panel px-4 py-2 rounded-lg backdrop-blur-md">
            <h3 className="font-serif text-lg font-bold text-[#1c1b1b]">
              {product.name}
            </h3>
            <span className="font-sans text-sm font-bold text-[#7e5714]">
              ${product.basePrice}
            </span>
          </div>
        </div>
      </div>

      {/* Slide-Up Glassmorphic Info Plate (Signature Stitch Pattern) */}
      <div className="absolute bottom-0 left-0 w-full info-plate glass-panel p-6 flex flex-col justify-between z-20 shadow-2xl border-t border-white/60">
        <div>
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-[10px] text-[#7e5714]">
              {product.category}
            </span>
            <div className="flex items-center text-xs text-[#7e5714] gap-1">
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="font-bold">{product.rating}</span>
              <span className="text-gray-400">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#1c1b1b] mt-1">
            {product.name}
          </h3>

          <p className="text-xs text-[#444748] mt-1 line-clamp-2">
            {product.description}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-lg font-bold text-[#7e5714]">
              ${product.basePrice}
            </span>
            <span className="text-[11px] text-[#5f5e5e] font-medium">
              {product.specs.chipset.split("(")[0]}
            </span>
          </div>
        </div>

        {/* Action Buttons inside Info Plate */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#c4c7c8]/30">
          <button
            onClick={() => onSelectProduct(product)}
            className="flex-1 border border-[#1c1b1b] text-[#1c1b1b] text-xs font-semibold py-2.5 rounded hover:bg-[#1c1b1b] hover:text-white transition-colors flex items-center justify-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">visibility</span>
            <span>Quick View</span>
          </button>

          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-[#1c1b1b] text-white text-xs font-semibold py-2.5 rounded hover:bg-[#7e5714] transition-colors flex items-center justify-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-sm">shopping_bag</span>
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
