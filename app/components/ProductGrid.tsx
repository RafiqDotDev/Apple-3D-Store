import type { Product } from "../types/mobile";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  comparedProductIds: string[];
  onToggleCompare: (product: Product) => void;
}

export function ProductGrid({
  products,
  onSelectProduct,
  onAddToCart,
  comparedProductIds,
  onToggleCompare,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="py-20 px-5 text-center max-w-lg mx-auto">
        <span className="material-symbols-outlined text-5xl text-[#7e5714] mb-3">
          search_off
        </span>
        <h3 className="font-serif text-2xl font-bold text-[#1c1b1b]">
          No smartphones found
        </h3>
        <p className="text-sm text-[#444748] mt-2">
          Try expanding your price range or selecting another brand like Apple, Samsung, or Oppo.
        </p>
      </div>
    );
  }

  return (
    <section className="px-5 md:px-12 max-w-[1440px] mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {products.map((product, index) => {
          // Asymmetric layout: Make index 0 and index 3 wide 8-col cards if featured
          const isWideCard = (index === 0 || index === 3) && product.featured;

          return (
            <ProductCard
              key={product.id}
              product={product}
              isWide={isWideCard}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              isCompared={comparedProductIds.includes(product.id)}
              onToggleCompare={onToggleCompare}
            />
          );
        })}
      </div>
    </section>
  );
}
