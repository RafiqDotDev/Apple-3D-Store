import { useState } from "react";
import type { Product } from "../types/mobile";

interface HeroSectionProps {
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onExploreClick: () => void;
}

export function HeroSection({
  featuredProducts,
  onSelectProduct,
  onExploreClick,
}: HeroSectionProps) {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  const heroItem = featuredProducts[activeHeroIndex] || featuredProducts[0];

  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 px-5 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Editorial Headline & Narrative */}
        <div className="lg:col-span-6 space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f1edec] border border-[#c4c7c8]/40">
            <span className="w-2 h-2 rounded-full bg-[#7e5714] animate-ping" />
            <span className="font-label-caps text-[11px] text-[#7e5714]">
              2025/2026 FLAGSHIP COLLECTION
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1c1b1b] leading-[1.08] tracking-tight">
            Architectural <br />
            <span className="italic font-serif font-normal text-[#7e5714]">
              Precision
            </span>{" "}
            in Mobile Tech.
          </h1>

          <p className="font-sans text-base md:text-lg text-[#444748] font-light leading-relaxed max-w-xl">
            Experience the pinnacle of mobile artistry. Explore Grade-5 Titanium chassis, 3nm neural compute engines, continuous periscope optics, and zero-crease foldable architecture.
          </p>

          {/* Quick Model Selector Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {featuredProducts.slice(0, 3).map((prod, idx) => (
              <button
                key={prod.id}
                onClick={() => setActiveHeroIndex(idx)}
                className={`px-4 py-2 text-xs font-medium rounded-full transition-all flex items-center gap-2 ${
                  activeHeroIndex === idx
                    ? "bg-[#1c1b1b] text-white shadow-md"
                    : "bg-[#f1edec] text-[#444748] hover:bg-[#e5e2e1]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#7e5714]" />
                {prod.brand} {prod.name.split(" ").slice(1).join(" ")}
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={onExploreClick}
              className="bg-[#1c1b1b] text-white font-medium text-sm px-8 py-4 rounded hover:bg-[#7e5714] transition-all duration-300 shadow-lg flex items-center gap-2 group"
            >
              <span>Explore Collection</span>
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>

            <a
              href="#3d-inspector"
              className="border border-[#747878] text-[#1c1b1b] font-medium text-sm px-7 py-4 rounded hover:bg-[#1c1b1b] hover:text-white transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg text-[#7e5714]">
                3d_rotation
              </span>
              <span>Inspect 3D Spec</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#c4c7c8]/30 text-xs text-[#444748]">
            <div>
              <span className="font-bold text-[#1c1b1b] block text-sm">100% Original</span>
              <span>Official Global Warranty</span>
            </div>
            <div>
              <span className="font-bold text-[#1c1b1b] block text-sm">Express Shipping</span>
              <span>Insured Global Delivery</span>
            </div>
            <div>
              <span className="font-bold text-[#1c1b1b] block text-sm">Trade-In Vault</span>
              <span>Up to $900 Instant Credit</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Spotlight Image Card */}
        <div className="lg:col-span-6 relative">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-[#7e5714]/10 rounded-3xl blur-3xl transform scale-90 pointer-events-none" />

          {/* Main Card Container */}
          <div className="relative glass-panel rounded-2xl p-6 md:p-8 shadow-2xl border border-white/60 overflow-hidden group">
            {/* Top Badge */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="font-label-caps text-[#7e5714] text-xs font-semibold">
                  FEATURED SPOTLIGHT
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-normal text-[#1c1b1b] mt-1">
                  {heroItem.name}
                </h3>
              </div>
              <span className="font-sans text-xl font-bold text-[#7e5714] bg-[#ffddb1]/40 px-3 py-1 rounded">
                ${heroItem.basePrice}
              </span>
            </div>

            <p className="text-xs text-[#444748] mb-6 italic font-serif">
              "{heroItem.tagline}"
            </p>

            {/* Product Image Frame */}
            <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-gradient-to-b from-transparent to-[#ebe7e7]/50 flex items-center justify-center p-4">
              <img
                src={heroItem.heroImage}
                alt={heroItem.name}
                className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating Spec Pill 1 */}
              <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-full text-xs font-medium text-[#1c1b1b] shadow-md flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#7e5714]">
                  memory
                </span>
                <span>{heroItem.specs.chipset.split("(")[0]}</span>
              </div>

              {/* Floating Spec Pill 2 */}
              <div className="absolute bottom-4 right-4 glass-panel px-3 py-1.5 rounded-full text-xs font-medium text-[#1c1b1b] shadow-md flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#7e5714]">
                  photo_camera
                </span>
                <span>{heroItem.specs.mainCamera.split("+")[0]}</span>
              </div>
            </div>

            {/* Bottom Interactive Spec Bar */}
            <div className="mt-6 pt-4 border-t border-[#c4c7c8]/30 flex items-center justify-between">
              <div className="flex gap-2">
                {heroItem.colors.map((color) => (
                  <span
                    key={color.name}
                    className="w-5 h-5 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>

              <button
                onClick={() => onSelectProduct(heroItem)}
                className="bg-[#1c1b1b] text-white text-xs font-medium px-5 py-2.5 rounded hover:bg-[#7e5714] transition-all flex items-center gap-1.5"
              >
                <span>Inspect Device</span>
                <span className="material-symbols-outlined text-sm">visibility</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
