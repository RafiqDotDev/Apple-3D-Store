'use client';

import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { AppleApp } from '@/data/appleStoreData';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  downloadedApps: AppleApp[];
  onRemoveApp: (appId: string) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  onClose,
  downloadedApps,
  onRemoveApp,
  onClearBag
}) => {
  const [isCheckedOut, setIsCheckedOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setIsCheckedOut(true);
    setTimeout(() => {
      setIsCheckedOut(false);
      onClearBag();
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full liquid-glass-panel border-l border-white/80 p-4 sm:p-6 overflow-y-auto flex flex-col justify-between shadow-2xl">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/60">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-extrabold text-[#1d1d1f] tracking-tight">Your App Store Bag</h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full liquid-badge text-blue-700 font-bold">
                {downloadedApps.length} Apps
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full liquid-button-ghost text-zinc-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of downloaded apps */}
          {downloadedApps.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-16 h-16 rounded-full liquid-badge flex items-center justify-center mx-auto text-zinc-400">
                <ShoppingBag className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-base font-extrabold text-[#1d1d1f]">Your Bag is Empty</h3>
              <p className="text-xs text-zinc-500 font-medium max-w-xs mx-auto">
                Explore the 3D scroll world to discover visionOS, iOS, and macOS spatial apps.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {downloadedApps.map((app) => (
                <div
                  key={app.id}
                  className="p-3.5 rounded-2xl liquid-glass-card flex items-center justify-between gap-3 group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={app.icon}
                      alt={app.name}
                      className="w-12 h-12 rounded-xl object-cover border border-white/80 shadow-sm"
                    />
                    <div>
                      <h4 className="text-sm font-extrabold text-[#1d1d1f]">{app.name}</h4>
                      <p className="text-[11px] text-zinc-500 font-medium">{app.category} • {app.size}</p>
                      <span className="text-[10px] text-blue-600 font-bold">{app.price}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveApp(app.id)}
                    className="p-2 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-500/10 transition-all"
                    title="Remove App"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout Actions */}
        {downloadedApps.length > 0 && (
          <div className="pt-4 border-t border-white/60 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-500 font-medium">
              <span>App Store License</span>
              <span className="text-emerald-700 font-bold">Family Sharing Enabled</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isCheckedOut}
              className="w-full py-3.5 rounded-full liquid-button font-bold text-sm flex items-center justify-center gap-2"
            >
              {isCheckedOut ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                  <span>Syncing to All Apple Devices...</span>
                </>
              ) : (
                <>
                  <span>Install All Apps</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
