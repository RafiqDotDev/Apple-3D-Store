import { useState } from "react";
import type { Brand } from "../types/mobile";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  selectedBrand: Brand;
  onSelectBrand: (brand: Brand) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  compareCount: number;
  onOpenCompare: () => void;
  onOpenTradeIn: () => void;
  onOpenConcierge: () => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onSearchChange,
  compareCount,
  onOpenCompare,
  onOpenTradeIn,
  onOpenConcierge,
}: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const brandNavItems: Brand[] = [
    "Apple",
    "Samsung",
    "Oppo",
    "Google Pixel",
    "Xiaomi",
    "OnePlus",
    "Sony",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#fcf8f8]/80 backdrop-blur-xl border-b border-[#c4c7c8]/30 shadow-[0px_20px_50px_rgba(0,0,0,0.03)] transition-all">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 py-3 md:py-4 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => onSelectBrand("All")}
          className="flex flex-col items-start text-left group"
        >
          <span className="font-label-caps text-[10px] tracking-[0.25em] text-[#7e5714]">
            DIGITAL ATELIER
          </span>
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-[#1c1b1b] group-hover:text-[#7e5714] transition-colors">
            Nexora Mobile Store
          </span>
        </button>

        {/* Navigation Items (Desktop) */}
        <div className="hidden lg:flex items-center gap-8">
          <button
            onClick={() => onSelectBrand("All")}
            className={`font-sans text-sm font-medium transition-colors pb-0.5 ${
              selectedBrand === "All"
                ? "text-[#1c1b1b] font-semibold border-b-2 border-[#7e5714]"
                : "text-[#444748] hover:text-[#1c1b1b]"
            }`}
          >
            All Collections
          </button>
          
          {brandNavItems.slice(0, 5).map((brand) => (
            <button
              key={brand}
              onClick={() => onSelectBrand(brand)}
              className={`font-sans text-sm font-medium transition-colors pb-0.5 ${
                selectedBrand === brand
                  ? "text-[#1c1b1b] font-semibold border-b-2 border-[#7e5714]"
                  : "text-[#444748] hover:text-[#1c1b1b]"
              }`}
            >
              {brand}
            </button>
          ))}

          <a
            href="#3d-inspector"
            className="font-sans text-sm font-medium text-[#444748] hover:text-[#1c1b1b] flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-lg text-[#7e5714]">3d_rotation</span>
            3D Inspector
          </a>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Search bar expandable */}
          <div className="relative flex items-center">
            {isSearchOpen ? (
              <div className="flex items-center bg-[#f1edec] rounded-full px-3 py-1.5 border border-[#c4c7c8]/50 animate-in fade-in duration-200">
                <span className="material-symbols-outlined text-gray-500 text-lg mr-1.5">search</span>
                <input
                  type="text"
                  placeholder="Search iPhone, S25, Oppo..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="bg-transparent text-xs md:text-sm text-[#1c1b1b] focus:outline-none w-36 md:w-56"
                  autoFocus
                />
                {searchQuery && (
                  <button onClick={() => onSearchChange("")} className="text-gray-400 hover:text-gray-600">
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                )}
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="ml-2 text-xs text-[#7e5714] font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="w-10 h-10 rounded-full border border-[#c4c7c8]/50 flex items-center justify-center text-[#1c1b1b] hover:bg-[#f1edec] transition-colors"
                title="Search collection"
              >
                <span className="material-symbols-outlined text-xl">search</span>
              </button>
            )}
          </div>

          {/* Trade-In button */}
          <button
            onClick={onOpenTradeIn}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-label-caps text-[#7e5714] border border-[#7e5714]/40 rounded-md hover:bg-[#7e5714] hover:text-white transition-all"
          >
            <span className="material-symbols-outlined text-base">sync_alt</span>
            Trade-In
          </button>

          {/* Device Compare Button */}
          {compareCount > 0 && (
            <button
              onClick={onOpenCompare}
              className="relative px-3 py-2 text-xs font-label-caps bg-[#1c1b1b] text-white rounded-md flex items-center gap-1.5 hover:bg-[#7e5714] transition-all"
            >
              <span className="material-symbols-outlined text-base">compare_arrows</span>
              Compare ({compareCount})
            </button>
          )}

          {/* Shopping Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative w-10 h-10 rounded-full bg-[#1c1b1b] text-white flex items-center justify-center hover:bg-[#7e5714] transition-all shadow-sm active:scale-95"
            title="Shopping Cart"
          >
            <span className="material-symbols-outlined text-xl">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#7e5714] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#fcf8f8]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Concierge Button */}
          <button
            onClick={onOpenConcierge}
            className="hidden md:block bg-[#5f5e5e] text-white text-xs font-medium px-4 py-2.5 rounded hover:bg-[#7e5714] transition-all"
          >
            VIP Concierge
          </button>
        </div>
      </div>

      {/* Mobile Brand Selector Bar */}
      <div className="lg:hidden flex items-center gap-4 px-5 py-2 overflow-x-auto no-scrollbar border-t border-[#c4c7c8]/20 bg-[#f6f3f2]">
        <button
          onClick={() => onSelectBrand("All")}
          className={`text-xs font-semibold whitespace-nowrap px-3 py-1 rounded-full ${
            selectedBrand === "All" ? "bg-[#1c1b1b] text-white" : "text-[#444748]"
          }`}
        >
          All
        </button>
        {brandNavItems.map((brand) => (
          <button
            key={brand}
            onClick={() => onSelectBrand(brand)}
            className={`text-xs font-medium whitespace-nowrap px-3 py-1 rounded-full ${
              selectedBrand === brand ? "bg-[#7e5714] text-white" : "text-[#444748]"
            }`}
          >
            {brand}
          </button>
        ))}
      </div>
    </nav>
  );
}
