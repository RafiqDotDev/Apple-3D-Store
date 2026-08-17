'use client';

import React, { useEffect, useRef, useState } from 'react';
import { APPLE_PRODUCTS, APPLE_APPS, AppleApp, AppleProduct } from '@/data/appleStoreData';
import { Star, Download, Sparkles, ChevronRight, SlidersHorizontal, Eye, Shield, Check } from 'lucide-react';

interface AppleStoreEngineProps {
  onSelectApp: (app: AppleApp) => void;
  onOpenSpecs: (product: AppleProduct) => void;
  downloadedAppIds: string[];
  activeProductId: string;
  onProductChange: (productId: string) => void;
}

export const AppleStoreEngine: React.FC<AppleStoreEngineProps> = ({
  onSelectApp,
  onOpenSpecs,
  downloadedAppIds,
  activeProductId,
  onProductChange
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  // Sync scroll position with sections
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = window.scrollY / totalHeight;

      const sectionIndex = Math.min(
        APPLE_PRODUCTS.length - 1,
        Math.floor(progress * APPLE_PRODUCTS.length)
      );
      if (sectionIndex !== currentSectionIndex) {
        setCurrentSectionIndex(sectionIndex);
        onProductChange(APPLE_PRODUCTS[sectionIndex].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSectionIndex, onProductChange]);

  const activeProduct = APPLE_PRODUCTS[currentSectionIndex];

  const scrollToSection = (idx: number) => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = (idx / (APPLE_PRODUCTS.length - 1)) * totalHeight;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative min-h-[600vh] w-full bg-[#f0f2f7]">
      
      {/* Liquid Ambient Background Fluid Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-Left Cyan/Blue Morphing Blob */}
        <div className="absolute top-[10%] left-[15%] w-[550px] h-[550px] bg-gradient-to-tr from-cyan-400/25 via-blue-500/20 to-purple-400/15 animate-liquid-blob blur-[80px]" />
        
        {/* Bottom-Right Purple/Pink Morphing Blob */}
        <div className="absolute bottom-[20%] right-[15%] w-[650px] h-[650px] bg-gradient-to-br from-purple-500/25 via-pink-400/20 to-indigo-400/15 animate-liquid-blob-reverse blur-[100px]" />
        
        {/* Center Accent Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-300/15 rounded-full blur-[140px] animate-pulse-slow" />
      </div>

      {/* Fixed 3D Diorama Stage Display */}
      <div className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center p-3 sm:p-8 pt-24 sm:pt-20">
        <div className="relative w-full max-w-6xl aspect-[4/3] sm:aspect-[16/9] rounded-3xl sm:rounded-[36px] overflow-hidden shadow-2xl shadow-blue-900/15 border border-white/80 group bg-white/40 backdrop-blur-md">
          
          {/* Diorama Stills with Smooth Fade Transitions */}
          {APPLE_PRODUCTS.map((prod, idx) => {
            const isActive = idx === currentSectionIndex;
            return (
              <div
                key={prod.id}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#f0f2f7] via-transparent to-[#f0f2f7]/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#f0f2f7] via-[#f0f2f7]/40 to-transparent" />
              </div>
            );
          })}

          {/* Spatial Holographic Badge on Top Corner */}
          <div className="absolute top-3 sm:top-6 right-3 sm:right-6 z-20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full liquid-badge text-[10px] sm:text-xs font-bold text-[#1d1d1f] flex items-center gap-1.5 sm:gap-2">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-blue-600 animate-ping" />
            <span className="truncate max-w-[120px] sm:max-w-none">{activeProduct.badge}</span>
          </div>

          {/* Interactive Hardware Specs Trigger on Diorama */}
          <button
            onClick={() => onOpenSpecs(activeProduct)}
            className="absolute bottom-3 sm:bottom-6 right-3 sm:right-6 z-20 px-3.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full liquid-button-ghost text-[#1d1d1f] font-bold text-[11px] sm:text-xs flex items-center gap-1.5 sm:gap-2 transition-all hover:scale-105 pointer-events-auto shadow-md"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
            <span className="hidden xs:inline sm:inline">Specs ({activeProduct.price})</span>
            <span className="xs:hidden sm:hidden">Specs</span>
          </button>
        </div>
      </div>

      {/* Floating Spatial App Cards & Copy Overlay */}
      <div className="relative z-20 pointer-events-none">
        {APPLE_PRODUCTS.map((prod, idx) => {
          const isActive = idx === currentSectionIndex;
          const apps = APPLE_APPS.filter((a) => prod.featuredAppIds.includes(a.id));

          return (
            <section
              key={prod.id}
              className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center md:justify-between px-4 sm:px-10 lg:px-20 py-24 sm:py-0 max-w-7xl mx-auto gap-6 md:gap-8"
            >
              {/* Left Column: Copy & Section Info */}
              <div
                className={`max-w-xl space-y-4 sm:space-y-5 transition-all duration-700 pointer-events-auto ${
                  isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full liquid-badge">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600" />
                  <span className="text-[10px] sm:text-[11px] font-bold text-purple-900 tracking-wider uppercase">
                    {prod.eyebrow}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1d1d1f] tracking-tight leading-tight">
                  {prod.title}
                </h1>

                <p className="text-xs sm:text-base text-[#424245] font-medium leading-relaxed">
                  {prod.body}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                  {prod.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full liquid-badge text-[11px] sm:text-xs font-semibold text-[#1d1d1f]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hardware Spec Quick Link */}
                <div className="pt-2 flex items-center gap-3 sm:gap-4">
                  <button
                    onClick={() => onOpenSpecs(prod)}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full liquid-button font-bold text-xs flex items-center gap-1.5 sm:gap-2"
                  >
                    <span>Explore {prod.name}</span>
                    <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <span className="text-[11px] sm:text-xs font-bold text-zinc-600">From {prod.price}</span>
                </div>

                {/* Mobile Featured Apps Horizontal Strip */}
                <div className="flex md:hidden flex-col gap-2 pt-4 w-full">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                      Featured Apps ({apps.length})
                    </span>
                    <span className="text-[9px] text-blue-600 font-bold">Swipe to view</span>
                  </div>
                  <div className="flex overflow-x-auto gap-3 pb-2 w-full no-scrollbar snap-x">
                    {apps.map((app) => {
                      const isDownloaded = downloadedAppIds.includes(app.id);
                      return (
                        <div
                          key={app.id}
                          onClick={() => onSelectApp(app)}
                          className="min-w-[240px] p-3 rounded-2xl liquid-glass-card cursor-pointer flex items-center justify-between gap-2 snap-start flex-shrink-0"
                        >
                          <div className="flex items-center gap-2.5">
                            <img
                              src={app.icon}
                              alt={app.name}
                              className="w-10 h-10 rounded-xl object-cover border border-white/80"
                            />
                            <div className="overflow-hidden">
                              <h4 className="text-xs font-bold text-[#1d1d1f] truncate">{app.name}</h4>
                              <p className="text-[10px] text-zinc-600 truncate">{app.subtitle}</p>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectApp(app);
                            }}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex-shrink-0 ${
                              isDownloaded
                                ? 'bg-emerald-500/20 text-emerald-800'
                                : 'liquid-button-ghost'
                            }`}
                          >
                            {isDownloaded ? 'Open' : app.price}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Featured App Store Cards Grid - Tablet & Desktop */}
              <div
                className={`hidden md:flex flex-col gap-4 w-80 lg:w-96 transition-all duration-700 pointer-events-auto ${
                  isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
              >
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                    Featured {prod.name} Apps
                  </h3>
                  <span className="text-[10px] text-blue-600 font-bold">Tap for Spatial Preview</span>
                </div>

                {apps.map((app) => {
                  const isDownloaded = downloadedAppIds.includes(app.id);
                  return (
                    <div
                      key={app.id}
                      onClick={() => onSelectApp(app)}
                      className="p-4 rounded-3xl liquid-glass-card cursor-pointer flex items-center justify-between gap-3 group transition-all"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={app.icon}
                          alt={app.name}
                          className="w-13 h-13 rounded-2xl object-cover border border-white/80 group-hover:scale-105 transition-transform shadow-md"
                        />
                        <div className="overflow-hidden">
                          <h4 className="text-sm font-bold text-[#1d1d1f] group-hover:text-blue-600 transition-colors truncate">
                            {app.name}
                          </h4>
                          <p className="text-[11px] text-zinc-600 truncate">{app.subtitle}</p>
                          <div className="flex items-center gap-2 mt-0.5 text-[10px]">
                            <span className="text-amber-500 font-bold flex items-center gap-0.5">
                              <Star className="w-2.5 h-2.5 fill-amber-500" /> {app.rating}
                            </span>
                            <span className="text-zinc-400">•</span>
                            <span className="text-zinc-600 font-medium">{app.size}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectApp(app);
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex-shrink-0 ${
                          isDownloaded
                            ? 'bg-emerald-500/20 text-emerald-800 border border-emerald-500/40'
                            : 'liquid-button-ghost group-hover:liquid-button'
                        }`}
                      >
                        {isDownloaded ? 'Open' : app.price}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Right-Side Route Navigation Rail */}
      <div className="fixed right-2 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 sm:gap-4">
        {APPLE_PRODUCTS.map((prod, idx) => {
          const isActive = idx === currentSectionIndex;
          return (
            <button
              key={prod.id}
              onClick={() => scrollToSection(idx)}
              className="group relative flex items-center justify-end"
            >
              <span className="absolute right-7 sm:right-8 px-3 py-1 rounded-full liquid-badge text-xs font-bold text-[#1d1d1f] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
                {prod.name}
              </span>
              <div
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full transition-all duration-300 border ${
                  isActive
                    ? 'bg-blue-600 border-white scale-125 shadow-lg shadow-blue-600/50'
                    : 'bg-white/60 border-white/80 hover:bg-white'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Scroll Down Hint Indicator */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none opacity-80 animate-bounce">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-600">
          Scroll to Fly Through Apple Store
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-zinc-400 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-blue-600" />
        </div>
      </div>

    </div>
  );
};
