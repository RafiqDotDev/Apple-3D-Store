import type { Brand, Category } from "../types/mobile";

interface BrandFilterBarProps {
  selectedBrand: Brand;
  onSelectBrand: (brand: Brand) => void;
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  sortBy: string;
  onSortByChange: (sort: string) => void;
  totalResults: number;
  onResetFilters: () => void;
}

export function BrandFilterBar({
  selectedBrand,
  onSelectBrand,
  selectedCategory,
  onSelectCategory,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortByChange,
  totalResults,
  onResetFilters,
}: BrandFilterBarProps) {
  const brands: Brand[] = [
    "All",
    "Apple",
    "Samsung",
    "Oppo",
    "Google Pixel",
    "Xiaomi",
    "OnePlus",
    "Sony",
  ];

  const categories: Category[] = [
    "All",
    "Flagship",
    "Foldable",
    "Pro Camera",
    "Performance",
  ];

  return (
    <section id="collection" className="pt-8 pb-6 px-5 md:px-12 max-w-[1440px] mx-auto border-t border-[#c4c7c8]/30">
      <div className="flex flex-col gap-6">
        
        {/* Top Header & Brand Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-label-caps text-[#7e5714] text-xs">FILTER BY BRAND</span>
            <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#1c1b1b]">
              The Smartphone Atelier
            </h2>
          </div>

          {/* Brand Buttons Scrollable */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {brands.map((b) => (
              <button
                key={b}
                onClick={() => onSelectBrand(b)}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-all whitespace-nowrap ${
                  selectedBrand === b
                    ? "bg-[#1c1b1b] text-white shadow"
                    : "bg-[#f1edec] text-[#444748] hover:bg-[#e5e2e1]"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Filter Controls Bar */}
        <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 border border-white/80 shadow-sm">
          
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-label-caps text-gray-500 mr-1 hidden sm:inline">
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-[#7e5714] text-white"
                    : "bg-white text-[#444748] hover:bg-[#f6f3f2] border border-[#c4c7c8]/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Price Range & Sorting Controls */}
          <div className="flex flex-wrap items-center gap-6 ml-auto">
            {/* Price Slider */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-label-caps text-gray-500">
                Max Price: <strong className="text-[#1c1b1b]">${maxPrice}</strong>
              </span>
              <input
                type="range"
                min="800"
                max="1600"
                step="50"
                value={maxPrice}
                onChange={(e) => onMaxPriceChange(Number(e.target.value))}
                className="w-28 md:w-36 accent-[#7e5714] cursor-pointer"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-label-caps text-gray-500 hidden sm:inline">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => onSortByChange(e.target.value)}
                className="bg-white border border-[#c4c7c8]/60 text-xs font-medium text-[#1c1b1b] rounded px-3 py-1.5 focus:outline-none focus:border-[#7e5714]"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="year">Newest (2025/2026)</option>
              </select>
            </div>

            {/* Reset Filters */}
            {(selectedBrand !== "All" || selectedCategory !== "All" || maxPrice < 1600) && (
              <button
                onClick={onResetFilters}
                className="text-xs text-[#7e5714] underline font-medium hover:text-[#1c1b1b]"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center text-xs text-[#444748] px-1">
          <span>
            Showing <strong className="text-[#1c1b1b]">{totalResults}</strong> smartphones
          </span>
          <span className="font-label-caps text-[#7e5714] text-[11px]">
            MINIMAL EDITORIAL DISPLAY
          </span>
        </div>

      </div>
    </section>
  );
}
