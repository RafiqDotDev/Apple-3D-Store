'use client';

import React, { useState, useMemo } from 'react';
import { Search, X, Star, Download, Sparkles, Filter } from 'lucide-react';
import { APPLE_APPS, AppleApp } from '@/data/appleStoreData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectApp: (app: AppleApp) => void;
  downloadedAppIds: string[];
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectApp,
  downloadedAppIds
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Spatial', 'Creativity', 'Productivity', 'Telemetry', 'Developer'];

  const filteredApps = useMemo(() => {
    return APPLE_APPS.filter((app) => {
      const matchesQuery =
        app.name.toLowerCase().includes(query.toLowerCase()) ||
        app.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        app.developer.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 sm:pt-28 px-3 sm:px-4 bg-slate-900/30 backdrop-blur-2xl animate-in fade-in duration-200">
      <div className="w-full max-w-3xl liquid-glass-panel rounded-[32px] overflow-hidden flex flex-col max-h-[82vh] sm:max-h-[80vh] shadow-2xl">
        
        {/* Search Bar Input */}
        <div className="p-4 sm:p-6 border-b border-white/60 flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search visionOS, iOS & macOS spatial apps..."
            className="w-full bg-transparent text-[#1d1d1f] text-base sm:text-lg font-bold placeholder:text-zinc-400 focus:outline-none"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-zinc-500 hover:text-black text-xs font-semibold">
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-full liquid-button-ghost text-zinc-700 transition-all ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Pills Filter */}
        <div className="px-6 py-3 border-b border-white/60 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Filter className="w-4 h-4 text-zinc-500 flex-shrink-0 mr-1" />
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'liquid-button shadow-md'
                    : 'liquid-button-ghost'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search Results List */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {filteredApps.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 font-medium">
              <p>No apps found matching "{query}"</p>
            </div>
          ) : (
            filteredApps.map((app) => {
              const isDownloaded = downloadedAppIds.includes(app.id);
              return (
                <div
                  key={app.id}
                  onClick={() => onSelectApp(app)}
                  className="p-4 rounded-2xl liquid-glass-card cursor-pointer flex items-center justify-between gap-4 group transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={app.icon}
                      alt={app.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-white/80 group-hover:scale-105 transition-transform shadow-sm"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-extrabold text-[#1d1d1f] group-hover:text-blue-600 transition-colors">{app.name}</h4>
                        {app.isEditorChoice && (
                          <span className="px-2.5 py-0.5 rounded-full liquid-badge text-purple-900 text-[10px] font-bold">
                            Choice
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 font-medium line-clamp-1">{app.subtitle}</p>
                      <div className="flex items-center gap-3 text-[11px] text-zinc-500 font-medium mt-1">
                        <span className="text-blue-600 font-bold">{app.category}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <span>{app.rating}</span>
                          <Star className="w-3 h-3 fill-amber-500" />
                        </div>
                        <span>•</span>
                        <span>{app.size}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectApp(app);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex-shrink-0 ${
                      isDownloaded
                        ? 'bg-emerald-500/20 text-emerald-800 border border-emerald-500/40'
                        : 'liquid-button-ghost group-hover:liquid-button'
                    }`}
                  >
                    {isDownloaded ? 'Open' : app.price}
                  </button>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
