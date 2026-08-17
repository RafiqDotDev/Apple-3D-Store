'use client';

import React from 'react';
import { X, Cpu, Monitor, Shield, Zap, Sparkles } from 'lucide-react';
import { AppleProduct } from '@/data/appleStoreData';

interface TechSpecsDrawerProps {
  product: AppleProduct | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TechSpecsDrawer: React.FC<TechSpecsDrawerProps> = ({
  product,
  isOpen,
  onClose
}) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full liquid-glass-panel border-l border-white/80 p-4 sm:p-6 overflow-y-auto flex flex-col justify-between shadow-2xl">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/60">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-extrabold text-[#1d1d1f] tracking-tight">Hardware Specs</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full liquid-button-ghost text-zinc-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Product Banner */}
          <div className="mt-6 p-4 rounded-3xl liquid-glass-card flex items-center gap-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-16 h-16 rounded-2xl object-cover border border-white/80 shadow-md"
            />
            <div>
              <span className="text-[10px] font-bold text-purple-700 uppercase tracking-widest">{product.badge}</span>
              <h3 className="text-base font-extrabold text-[#1d1d1f]">{product.name}</h3>
              <p className="text-xs text-blue-600 font-bold">{product.price}</p>
            </div>
          </div>

          {/* Tech Spec Items */}
          <div className="mt-6 space-y-4">
            <div className="p-4 rounded-2xl liquid-badge space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-600">
                <Cpu className="w-4 h-4" />
                <span>Silicon Architecture</span>
              </div>
              <p className="text-sm font-extrabold text-[#1d1d1f]">{product.specs.chip}</p>
            </div>

            <div className="p-4 rounded-2xl liquid-badge space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-600">
                <Monitor className="w-4 h-4" />
                <span>Display Technology</span>
              </div>
              <p className="text-sm font-extrabold text-[#1d1d1f]">{product.specs.display}</p>
            </div>

            <div className="p-4 rounded-2xl liquid-badge space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                <Shield className="w-4 h-4" />
                <span>Enclosure & Materials</span>
              </div>
              <p className="text-sm font-extrabold text-[#1d1d1f]">{product.specs.material}</p>
            </div>

            <div className="p-4 rounded-2xl liquid-badge space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-600">
                <Zap className="w-4 h-4" />
                <span>Engineering Highlight</span>
              </div>
              <p className="text-sm font-extrabold text-[#1d1d1f]">{product.specs.highlight}</p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-white/60 text-center">
          <p className="text-xs text-zinc-500 font-medium">Designed by Apple in California. Tested for maximum spatial computing performance.</p>
        </div>

      </div>
    </div>
  );
};
