'use client';

import React from 'react';
import { Search, ShoppingBag, Volume2, VolumeX, Sparkles, SlidersHorizontal } from 'lucide-react';
import { APPLE_PRODUCTS } from '@/data/appleStoreData';

interface HeaderProps {
  activeProductId: string;
  onSelectProduct: (productId: string) => void;
  onOpenSearch: () => void;
  onOpenBag: () => void;
  onOpenSpecs: () => void;
  bagCount: number;
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeProductId,
  onSelectProduct,
  onOpenSearch,
  onOpenBag,
  onOpenSpecs,
  bagCount,
  isAudioEnabled,
  onToggleAudio
}) => {
  return (
    <header className="fixed top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 z-50 transition-all max-w-7xl mx-auto space-y-2">
      <div className="liquid-glass-panel rounded-full px-3.5 sm:px-4 md:px-7 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group" onClick={() => onSelectProduct('vision-pro')}>
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-0.5 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform flex-shrink-0">
            <div className="w-full h-full bg-white/90 backdrop-blur-md rounded-[14px] flex items-center justify-center">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-[#1d1d1f]" viewBox="0 0 170 170">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.84.13-9.76-1.92-14.75-6.16-3.32-2.88-7.23-7.66-11.75-14.34-6.42-9.52-11.45-20.02-15.08-31.5-3.63-11.48-5.45-22.37-5.45-32.67 0-14.13 3.56-25.75 10.68-34.85 7.12-9.1 16.14-13.75 27.06-13.95 4.84 0 10.02 1.18 15.54 3.54 5.52 2.36 9.38 3.54 11.58 3.54 2.07 0 5.96-1.22 11.68-3.65 5.71-2.43 10.62-3.55 14.73-3.35 10.45.65 18.96 4.75 25.53 12.3 3.86 4.41 6.86 9.4 9 14.97-12.3 7.42-18.3 17.5-18.01 30.25.29 10.02 4.19 18.42 11.69 25.19 5.34 4.88 11.48 8.01 18.43 9.39-2.65 7.82-6.27 15.57-10.87 23.25zM119.22 31.84c0-7.39 2.65-14.47 7.95-21.24 5.3-6.77 12.01-10.6 20.13-11.5.22 1.3.33 2.45.33 3.44 0 7.44-2.73 14.61-8.19 21.51-5.46 6.9-12.24 10.74-20.34 11.52-.06-.87-.1-1.87-.1-3.01z" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-[#1d1d1f] text-sm sm:text-base leading-none">Apple Store</span>
            <span className="text-[9px] sm:text-[10px] text-blue-600 font-semibold tracking-wide flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-cyan-500" /> SPATIAL GLASS
            </span>
          </div>
        </div>

        {/* Product Navigation - Desktop */}
        <nav className="hidden lg:flex items-center bg-white/40 p-1 rounded-full border border-white/60 shadow-inner">
          {APPLE_PRODUCTS.map((prod) => {
            const isActive = activeProductId === prod.id;
            return (
              <button
                key={prod.id}
                onClick={() => onSelectProduct(prod.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'liquid-button scale-105 shadow-md'
                    : 'text-zinc-700 hover:text-black hover:bg-white/60'
                }`}
              >
                <span>{prod.name.replace('Apple ', '')}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Tech Specs Drawer Button */}
          <button
            onClick={onOpenSpecs}
            className="px-2.5 sm:px-3.5 py-1.5 rounded-full liquid-button-ghost text-xs font-semibold flex items-center gap-1.5"
            title="View Hardware Specs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Specs</span>
          </button>

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="p-1.5 sm:p-2 rounded-full liquid-button-ghost text-zinc-800 hover:text-blue-600"
            title="Search Apple Store Apps"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Audio Toggle */}
          <button
            onClick={onToggleAudio}
            className={`p-1.5 sm:p-2 rounded-full transition-all ${
              isAudioEnabled
                ? 'liquid-button text-white'
                : 'liquid-button-ghost text-zinc-700'
            }`}
            title={isAudioEnabled ? 'Spatial Audio Active' : 'Enable Spatial Sound'}
          >
            {isAudioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Bag Drawer Trigger */}
          <button
            onClick={onOpenBag}
            className="relative px-3 sm:px-4 py-1.5 rounded-full liquid-button text-xs font-bold flex items-center gap-1.5 sm:gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            {bagCount > 0 && (
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white text-blue-600 font-extrabold text-[10px] sm:text-[11px] flex items-center justify-center leading-none shadow-sm">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Horizontal Scrollable Product Bar */}
      <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto no-scrollbar px-2 py-1 bg-white/50 backdrop-blur-xl rounded-full border border-white/70 shadow-sm max-w-full">
        {APPLE_PRODUCTS.map((prod) => {
          const isActive = activeProductId === prod.id;
          return (
            <button
              key={prod.id}
              onClick={() => onSelectProduct(prod.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all flex items-center gap-1 flex-shrink-0 ${
                isActive
                  ? 'liquid-button shadow-sm'
                  : 'text-zinc-700 bg-white/40 hover:bg-white/70'
              }`}
            >
              <span>{prod.name.replace('Apple ', '')}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};
