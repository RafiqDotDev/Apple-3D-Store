import type { Brand } from "../types/mobile";

interface FooterProps {
  onSelectBrand: (brand: Brand) => void;
}

export function Footer({ onSelectBrand }: FooterProps) {
  return (
    <footer className="bg-[#1c1b1b] text-white pt-16 pb-12 px-5 md:px-12 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-4">
          <span className="font-label-caps text-[10px] tracking-[0.25em] text-[#ffddb1]">
            DIGITAL ATELIER
          </span>
          <h3 className="font-serif text-2xl font-bold text-white">
            Nexora Mobile Store
          </h3>
          <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
            Architectural precision in mobile technology. Curating the world's finest smartphones from Apple, Samsung, Oppo, Google Pixel, Xiaomi, OnePlus, and Sony.
          </p>
          <div className="pt-2 flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Verified Authorized Stock
            </span>
          </div>
        </div>

        {/* Brand Collections Link Column */}
        <div className="md:col-span-3 space-y-3">
          <span className="font-label-caps text-xs text-[#ffddb1] block mb-2">
            BRAND COLLECTIONS
          </span>
          <ul className="space-y-2 text-xs text-gray-300">
            {["Apple", "Samsung", "Oppo", "Google Pixel", "Xiaomi", "OnePlus", "Sony"].map((b) => (
              <li key={b}>
                <button
                  onClick={() => onSelectBrand(b as Brand)}
                  className="hover:text-[#ffddb1] transition-colors"
                >
                  {b} Smartphones
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-2 space-y-3">
          <span className="font-label-caps text-xs text-[#ffddb1] block mb-2">
            ATELIER SERVICES
          </span>
          <ul className="space-y-2 text-xs text-gray-300">
            <li><a href="#3d-inspector" className="hover:text-[#ffddb1]">3D Blueprint Inspector</a></li>
            <li><a href="#collection" className="hover:text-[#ffddb1]">Side-by-Side Compare</a></li>
            <li><span className="cursor-pointer hover:text-[#ffddb1]">Instant Trade-In Vault</span></li>
            <li><span className="cursor-pointer hover:text-[#ffddb1]">VIP Concierge</span></li>
            <li><span className="cursor-pointer hover:text-[#ffddb1]">Global Insured Freight</span></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="md:col-span-3 space-y-3">
          <span className="font-label-caps text-xs text-[#ffddb1] block mb-2">
            THE PRIVATE DISPATCH
          </span>
          <p className="text-xs text-gray-400">
            Subscribe for immediate release notifications on flagship phone drops and limited titanium variants.
          </p>
          <div className="flex gap-2 pt-2">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-white/10 text-xs text-white px-3 py-2 rounded border border-white/20 focus:outline-none flex-1"
            />
            <button className="bg-[#7e5714] text-white text-xs px-4 py-2 rounded hover:bg-[#ffddb1] hover:text-[#1c1b1b] transition-all font-semibold">
              Join
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-[1440px] mx-auto pt-12 mt-12 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 gap-4">
        <span>© 2026 ZIRIUM Mobile Studio. Inspired by Stitch Design System. All rights reserved.</span>
        <div className="flex gap-6">
          <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
          <span className="hover:text-gray-400 cursor-pointer">Security Vault</span>
        </div>
      </div>
    </footer>
  );
}
