'use client';

import React, { useState } from 'react';
import { X, Star, Download, ShieldCheck, Check, Sparkles, Share2 } from 'lucide-react';
import { AppleApp } from '@/data/appleStoreData';

interface AppDetailModalProps {
  app: AppleApp | null;
  onClose: () => void;
  onDownload: (app: AppleApp) => void;
  isDownloaded: boolean;
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({
  app,
  onClose,
  onDownload,
  isDownloaded
}) => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);

  if (!app) return null;

  const handleGetClick = () => {
    if (isDownloaded) return;
    setIsAuthenticating(true);
    setTimeout(() => {
      setAuthSuccess(true);
      setTimeout(() => {
        setIsAuthenticating(false);
        setAuthSuccess(false);
        onDownload(app);
      }, 1000);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-2xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl max-h-[90vh] liquid-glass-panel rounded-[32px] overflow-hidden flex flex-col shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full liquid-button-ghost text-[#1d1d1f]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Banner / Hero Header */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-gradient-to-r from-blue-100 via-purple-100 to-slate-100">
          <img
            src={app.banner}
            alt={app.name}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/30 to-transparent" />
          
          {app.isEditorChoice && (
            <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full liquid-badge text-purple-900 text-xs font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              Editors' Choice
            </div>
          )}
        </div>

        {/* App Info Header */}
        <div className="px-4 sm:px-6 -mt-10 sm:-mt-14 relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-white/60">
          <div className="flex items-end gap-3 sm:gap-4">
            <img
              src={app.icon}
              alt={app.name}
              className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl border-2 border-white shadow-xl object-cover flex-shrink-0"
            />
            <div className="flex flex-col">
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#1d1d1f] tracking-tight leading-tight">{app.name}</h2>
              <p className="text-xs sm:text-sm text-zinc-600 font-medium">{app.subtitle}</p>
              <p className="text-[10px] sm:text-[11px] text-blue-600 font-bold mt-0.5 sm:mt-1">{app.developer}</p>
            </div>
          </div>

          {/* GET / Download Button */}
          <button
            onClick={handleGetClick}
            disabled={isDownloaded || isAuthenticating}
            className={`w-full sm:w-auto justify-center px-6 sm:px-7 py-2 sm:py-2.5 rounded-full font-extrabold text-xs sm:text-sm transition-all flex items-center gap-2 ${
              isDownloaded
                ? 'bg-emerald-500/20 text-emerald-800 border border-emerald-500/40 cursor-default'
                : isAuthenticating
                ? 'bg-blue-600 text-white animate-pulse'
                : 'liquid-button'
            }`}
          >
            {isDownloaded ? (
              <>
                <Check className="w-4 h-4" /> Downloaded
              </>
            ) : isAuthenticating ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <Download className="w-4 h-4" /> {app.price}
              </>
            )}
          </button>
        </div>

        {/* Scrollable Content Details */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1 text-xs sm:text-sm text-[#424245]">
          
          {/* Key App Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 sm:p-4 rounded-2xl liquid-badge text-center">
            <div className="flex flex-col items-center p-1">
              <span className="text-[9px] sm:text-[10px] text-zinc-500 font-bold uppercase">Rating</span>
              <div className="flex items-center gap-1 font-extrabold text-[#1d1d1f] mt-0.5">
                <span>{app.rating}</span>
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              </div>
              <span className="text-[9px] sm:text-[10px] text-zinc-500">({(app.reviewsCount / 1000).toFixed(1)}k)</span>
            </div>
            <div className="flex flex-col items-center p-1 border-l border-black/10">
              <span className="text-[9px] sm:text-[10px] text-zinc-500 font-bold uppercase">Age</span>
              <span className="font-extrabold text-[#1d1d1f] mt-0.5">{app.ageRating}</span>
              <span className="text-[9px] sm:text-[10px] text-zinc-500">Years Old</span>
            </div>
            <div className="flex flex-col items-center p-1 sm:border-l border-black/10">
              <span className="text-[9px] sm:text-[10px] text-zinc-500 font-bold uppercase">Category</span>
              <span className="font-extrabold text-blue-600 mt-0.5 truncate max-w-[80px]">{app.category}</span>
              <span className="text-[9px] sm:text-[10px] text-zinc-500">Pro</span>
            </div>
            <div className="flex flex-col items-center p-1 border-l border-black/10">
              <span className="text-[9px] sm:text-[10px] text-zinc-500 font-bold uppercase">Size</span>
              <span className="font-extrabold text-[#1d1d1f] mt-0.5">{app.size}</span>
              <span className="text-[9px] sm:text-[10px] text-zinc-500">Universal</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-zinc-500 mb-2">Description</h3>
            <p className="leading-relaxed text-[#1d1d1f] font-medium">{app.description}</p>
          </div>

          {/* Pro Features */}
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-zinc-500 mb-2.5">Key Pro Capabilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {app.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-2xl liquid-badge text-xs font-semibold text-[#1d1d1f]">
                  <div className="w-5 h-5 rounded-full bg-blue-600/20 text-blue-700 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Security Badge */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 backdrop-blur-md">
            <ShieldCheck className="w-8 h-8 text-emerald-700 flex-shrink-0" />
            <div>
              <h4 className="text-xs font-extrabold text-emerald-900">Apple Silicon Security Verified</h4>
              <p className="text-[11px] text-emerald-800 mt-0.5">App does not track personal data. Sandboxed with Secure Enclave hardware verification.</p>
            </div>
          </div>
        </div>

        {/* Face ID Modal Overlay Animation */}
        {isAuthenticating && (
          <div className="absolute inset-0 z-30 bg-white/90 backdrop-blur-3xl flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
            <div className="relative w-24 h-24 rounded-3xl border-2 border-blue-500/50 flex items-center justify-center overflow-hidden bg-blue-50 shadow-2xl shadow-blue-500/30">
              <div className="w-14 h-14 border-2 border-blue-600 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm0 0v8m-4-4h8" />
                </svg>
              </div>
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent animate-scan" />
            </div>
            <h3 className="text-lg font-bold text-[#1d1d1f] mt-4">{authSuccess ? 'Face ID Confirmed' : 'Double Click to Pay / Get'}</h3>
            <p className="text-xs text-zinc-500 mt-1">Apple Pay & Secure Enclave Verification</p>
          </div>
        )}

      </div>
    </div>
  );
};
