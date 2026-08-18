import { useState, useMemo } from "react";
import type { Route } from "./+types/home";
import type { Brand, Category, Product, CartItem, ColorVariant, StorageTier } from "../types/mobile";
import { PRODUCTS } from "../data/products";

import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { BrandFilterBar } from "../components/BrandFilterBar";
import { ProductGrid } from "../components/ProductGrid";
import { Device3DInspector } from "../components/Device3DInspector";
import { DeviceComparison } from "../components/DeviceComparison";
import { ProductDetailModal } from "../components/ProductDetailModal";
import { CartDrawer } from "../components/CartDrawer";
import { CheckoutModal } from "../components/CheckoutModal";
import { TradeInEstimator } from "../components/TradeInEstimator";
import { ConciergeForm } from "../components/ConciergeForm";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Nexora | Architectural Precision in Smartphones" },
    {
      name: "description",
      content:
        "Buy latest phones at lowest price online with next day delivery in Pakistan. EMI Available, Fast Delivery, Best Price",
    },
  ];
}

export default function Home() {
  // Filter States
  const [selectedBrand, setSelectedBrand] = useState<Brand>("All");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(1600);
  const [sortBy, setSortBy] = useState("featured");

  // Modal States
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [comparedProductIds, setComparedProductIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Cart & Checkout States
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[0], // Preload iPhone 16 Pro Max for demo
      selectedColor: PRODUCTS[0].colors[0],
      selectedStorage: PRODUCTS[0].storageOptions[0],
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Trade-In & Concierge States
  const [isTradeInOpen, setIsTradeInOpen] = useState(false);

  // Filtered & Sorted Product Database
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Brand filter
      if (selectedBrand !== "All" && product.brand !== selectedBrand) {
        return false;
      }
      // Category filter
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesBrand = product.brand.toLowerCase().includes(q);
        const matchesChipset = product.specs.chipset.toLowerCase().includes(q);
        if (!matchesName && !matchesBrand && !matchesChipset) return false;
      }
      // Max price
      if (product.basePrice > maxPrice) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.basePrice - b.basePrice;
      if (sortBy === "price-desc") return b.basePrice - a.basePrice;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.releaseYear - a.releaseYear;
      // Default: featured first
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedBrand, selectedCategory, searchQuery, maxPrice, sortBy]);

  // Featured Products for Hero
  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);

  // Cart Handlers
  const handleAddToCart = (
    product: Product,
    selectedColor?: ColorVariant,
    selectedStorage?: StorageTier,
    quantity: number = 1
  ) => {
    const color = selectedColor || product.colors[0];
    const storage = selectedStorage || product.storageOptions[0];

    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor.name === color.name &&
          item.selectedStorage.size === storage.size
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          product,
          selectedColor: color,
          selectedStorage: storage,
          quantity,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Compare Handlers
  const handleToggleCompare = (product: Product) => {
    setComparedProductIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        alert("You can compare up to 3 devices simultaneously.");
        return prev;
      }
      return [...prev, product.id];
    });
  };

  const comparedProducts = useMemo(() => {
    return PRODUCTS.filter((p) => comparedProductIds.includes(p.id));
  }, [comparedProductIds]);

  const handleResetFilters = () => {
    setSelectedBrand("All");
    setSelectedCategory("All");
    setSearchQuery("");
    setMaxPrice(1600);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#fcf8f8] text-[#1c1b1b] font-sans antialiased selection:bg-[#ffddb1] selection:text-[#1c1b1b]">
      
      {/* Fixed Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        selectedBrand={selectedBrand}
        onSelectBrand={(brand) => {
          setSelectedBrand(brand);
          const el = document.getElementById("collection");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        compareCount={comparedProductIds.length}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenTradeIn={() => setIsTradeInOpen(true)}
        onOpenConcierge={() => {
          const el = document.getElementById("concierge");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Hero Section */}
      <HeroSection
        featuredProducts={featuredProducts}
        onSelectProduct={(p) => setActiveModalProduct(p)}
        onExploreClick={() => {
          const el = document.getElementById("collection");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Brand & Category Filter Bar */}
      <BrandFilterBar
        selectedBrand={selectedBrand}
        onSelectBrand={setSelectedBrand}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        totalResults={filteredProducts.length}
        onResetFilters={handleResetFilters}
      />

      {/* Product Catalog Grid (Asymmetrical Minimal-Editorial) */}
      <ProductGrid
        products={filteredProducts}
        onSelectProduct={(p) => setActiveModalProduct(p)}
        onAddToCart={(p) => handleAddToCart(p)}
        comparedProductIds={comparedProductIds}
        onToggleCompare={handleToggleCompare}
      />

      {/* 3D Blueprint Interactive Inspector */}
      <Device3DInspector
        products={PRODUCTS}
        onSelectProduct={(p) => setActiveModalProduct(p)}
      />

      {/* VIP Concierge Section */}
      <div id="concierge">
        <ConciergeForm />
      </div>

      {/* Footer */}
      <Footer onSelectBrand={setSelectedBrand} />

      {/* Modals and Drawers */}
      <ProductDetailModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
        onAddToCart={(prod, color, storage, qty) =>
          handleAddToCart(prod, color, storage, qty)
        }
      />

      <DeviceComparison
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        comparedProducts={comparedProducts}
        onRemoveCompare={(id) =>
          setComparedProductIds((prev) => prev.filter((item) => item !== id))
        }
        onAddToCart={(prod) => handleAddToCart(prod)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />

      <TradeInEstimator
        isOpen={isTradeInOpen}
        onClose={() => setIsTradeInOpen(false)}
        onApplyTradeInCredit={(credit) => {
          alert(`Success! $${credit} Trade-In Credit code 'TRADE${credit}' generated for checkout.`);
          setIsCartOpen(true);
        }}
      />

    </div>
  );
}
