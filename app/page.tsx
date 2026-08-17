'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { AppleStoreEngine } from '@/components/AppleStoreEngine';
import { AppDetailModal } from '@/components/AppDetailModal';
import { TechSpecsDrawer } from '@/components/TechSpecsDrawer';
import { BagDrawer } from '@/components/BagDrawer';
import { SearchModal } from '@/components/SearchModal';
import { APPLE_PRODUCTS, APPLE_APPS, AppleApp, AppleProduct } from '@/data/appleStoreData';
import { Sparkles, Shield, Cpu, RefreshCw } from 'lucide-react';

export default function Home() {
  const [activeProductId, setActiveProductId] = useState<string>('vision-pro');
  const [selectedApp, setSelectedApp] = useState<AppleApp | null>(null);
  const [specProduct, setSpecProduct] = useState<AppleProduct | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [downloadedApps, setDownloadedApps] = useState<AppleApp[]>([]);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);

  // Default pre-loaded initial app for demonstration
  useEffect(() => {
    const initialApps = [APPLE_APPS[0], APPLE_APPS[4]];
    setDownloadedApps(initialApps);
  }, []);

  // Keyboard shortcut handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSelectedApp(null);
        setIsSearchOpen(false);
        setIsBagOpen(false);
        setIsSpecsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectProduct = (productId: string) => {
    setActiveProductId(productId);
    const prodIdx = APPLE_PRODUCTS.findIndex((p: AppleProduct) => p.id === productId);
    if (prodIdx !== -1) {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = (prodIdx / (APPLE_PRODUCTS.length - 1)) * totalHeight;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handleDownloadApp = (app: AppleApp) => {
    if (!downloadedApps.some((a) => a.id === app.id)) {
      setDownloadedApps((prev) => [...prev, app]);
    }
  };

  const handleRemoveApp = (appId: string) => {
    setDownloadedApps((prev) => prev.filter((a) => a.id !== appId));
  };

  const handleClearBag = () => {
    setDownloadedApps([]);
  };

  const activeProduct = APPLE_PRODUCTS.find((p: AppleProduct) => p.id === activeProductId) || APPLE_PRODUCTS[0];

  return (
    <main className="relative min-h-screen bg-[#f5f5f7] text-[#1d1d1f] selection:bg-blue-600 selection:text-white">
      
      {/* Top Header */}
      <Header
        activeProductId={activeProductId}
        onSelectProduct={handleSelectProduct}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenSpecs={() => {
          setSpecProduct(activeProduct);
          setIsSpecsOpen(true);
        }}
        bagCount={downloadedApps.length}
        isAudioEnabled={isAudioEnabled}
        onToggleAudio={() => setIsAudioEnabled(!isAudioEnabled)}
      />

      {/* 3D Scroll-Driven Diorama Engine & Product Store */}
      <AppleStoreEngine
        onSelectApp={(app: AppleApp) => setSelectedApp(app)}
        onOpenSpecs={(product: AppleProduct) => {
          setSpecProduct(product);
          setIsSpecsOpen(true);
        }}
        downloadedAppIds={downloadedApps.map((a) => a.id)}
        activeProductId={activeProductId}
        onProductChange={(id: string) => setActiveProductId(id)}
      />

      {/* Footer Section */}
      <footer className="relative z-30 border-t border-black/10 bg-[#f5f5f7] py-8 sm:py-12 px-4 sm:px-12 text-zinc-600 text-xs">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-black/10 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-600 border border-blue-500/20 flex items-center justify-center font-bold flex-shrink-0">
                
              </div>
              <div>
                <span className="font-bold text-[#1d1d1f] text-sm">Apple Product App Store</span>
                <p className="text-[11px] text-zinc-500">Spatial Computing • visionOS • iOS • macOS • watchOS</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6 text-zinc-600 font-medium text-xs">
              <button onClick={() => setIsSearchOpen(true)} className="hover:text-black transition-colors">
                Search Apps (⌘K)
              </button>
              <button
                onClick={() => {
                  setSpecProduct(activeProduct);
                  setIsSpecsOpen(true);
                }}
                className="hover:text-black transition-colors"
              >
                Hardware Specs
              </button>
              <button onClick={() => setIsBagOpen(true)} className="hover:text-black transition-colors">
                Bag ({downloadedApps.length})
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px] text-center sm:text-left">
            <p>Copyright © 2026 Apple Inc. All rights reserved. Built with lets-scroll engine & spatial diorama design.</p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <span>Privacy Policy</span>
              <span>Terms of Sale</span>
              <span>Legal</span>
              <span>Site Map</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <AppDetailModal
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
        onDownload={handleDownloadApp}
        isDownloaded={selectedApp ? downloadedApps.some((a) => a.id === selectedApp.id) : false}
      />

      <TechSpecsDrawer
        product={specProduct}
        isOpen={isSpecsOpen}
        onClose={() => setIsSpecsOpen(false)}
      />

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        downloadedApps={downloadedApps}
        onRemoveApp={handleRemoveApp}
        onClearBag={handleClearBag}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectApp={(app: AppleApp) => {
          setIsSearchOpen(false);
          setSelectedApp(app);
        }}
        downloadedAppIds={downloadedApps.map((a) => a.id)}
      />

    </main>
  );
}
