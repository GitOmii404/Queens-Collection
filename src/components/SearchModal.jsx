import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS, EDITS_LIST, JOURNAL_ARTICLES } from '../data/products';
import { useShopify } from '../context/ShopifyContext';

export default function SearchModal({ isOpen, onClose, onSelectProduct, onAddToCart }) {
  const navigate = useNavigate();
  const { formatPrice, recentSearches, addSearchHistory } = useShopify();
  const [query, setQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState('ALL');

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = (trimmed === ''
    ? PRODUCTS.slice(0, 8)
    : PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          (p.fabric && p.fabric.toLowerCase().includes(trimmed)) ||
          p.category.toLowerCase().includes(trimmed) ||
          (p.subCategory && p.subCategory.toLowerCase().includes(trimmed)) ||
          (p.colour && p.colour.toLowerCase().includes(trimmed)) ||
          (p.occasion && p.occasion.toLowerCase().includes(trimmed))
      )
  ).filter((p) => {
    if (quickFilter === 'SAREES') return p.category === 'Sarees';
    if (quickFilter === 'KURTIS') return p.category === 'Kurtis & Suits';
    if (quickFilter === 'MEN') return p.gender === 'Men';
    if (quickFilter === 'UNDER2000') return p.price <= 2000;
    return true;
  });

  const matchingEdits =
    trimmed === ''
      ? []
      : EDITS_LIST.filter(
          (e) =>
            e.title.toLowerCase().includes(trimmed) ||
            e.subtitle.toLowerCase().includes(trimmed) ||
            e.description.toLowerCase().includes(trimmed)
        );

  const matchingArticles =
    trimmed === ''
      ? []
      : JOURNAL_ARTICLES.filter(
          (a) =>
            a.title.toLowerCase().includes(trimmed) ||
            a.category.toLowerCase().includes(trimmed) ||
            a.excerpt.toLowerCase().includes(trimmed)
        );

  const hasNoResults =
    trimmed !== '' && matchingProducts.length === 0 && matchingEdits.length === 0 && matchingArticles.length === 0;

  const handleSelect = (product) => {
    if (query.trim()) addSearchHistory(query.trim());
    onSelectProduct(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#0A0A0A]/98 text-[#F9F6F0] backdrop-blur-lg flex flex-col p-4 sm:p-8 lg:p-12 animate-fade-in-up">
      {/* Search Header */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between border-b border-[#D4AF37]/40 pb-3 sm:pb-4 mt-2 sm:mt-4 mb-4">
        <div className="flex items-center gap-3 sm:gap-4 flex-1">
          <span className="material-symbols-outlined text-[#D4AF37] text-[24px] sm:text-[32px]">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && matchingProducts.length > 0) {
                handleSelect(matchingProducts[0]);
              }
            }}
            placeholder="SEARCH SAREES, KURTIS, MEN'S KURTAS, MULMUL..."
            className="w-full bg-transparent font-headline-md text-base sm:text-2xl text-[#F9F6F0] outline-none placeholder:text-[#666666] placeholder:text-xs sm:placeholder:text-base"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-xs text-[#888888] hover:text-white font-label-caps">
              CLEAR
            </button>
          )}
        </div>
        <button onClick={onClose} className="p-1 sm:p-2 text-[#F9F6F0] hover:text-[#D4AF37] transition-colors" aria-label="Close search">
          <span className="material-symbols-outlined text-[24px] sm:text-[32px]">close</span>
        </button>
      </div>

      {/* Quick Category & Recent Search Chips */}
      <div className="max-w-5xl mx-auto w-full mb-5 space-y-2.5">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <span className="font-label-caps text-[#888888] text-[9px] tracking-widest uppercase flex-none">FILTER:</span>
          {[
            { id: 'ALL', label: 'All' },
            { id: 'SAREES', label: 'Sarees' },
            { id: 'KURTIS', label: 'Kurtis & Suits' },
            { id: 'MEN', label: "Men's Kurtas" },
            { id: 'UNDER2000', label: `Under ${formatPrice(2000)}` }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setQuickFilter(f.id)}
              className={`px-3 py-1 border font-label-caps text-[9.5px] tracking-widest flex-none ${
                quickFilter === f.id
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold'
                  : 'bg-[#181818] border-[#2A2A2A] text-[#F9F6F0] hover:border-[#D4AF37]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <span className="font-label-caps text-[#888888] text-[9px] tracking-widest uppercase flex-none">TRENDING & RECENT:</span>
          {[...new Set([...recentSearches, 'Mulmul', 'Banarasi', 'Kalamkari', 'Festive'])].slice(0, 7).map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-3 py-1 bg-[#141414] border border-[#262626] text-[#F3E5AB] font-label-caps text-[9.5px] tracking-widest hover:border-[#D4AF37] transition-colors flex-none"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results Container */}
      <div className="max-w-5xl mx-auto w-full flex-1 overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
        {hasNoResults ? (
          <div className="text-center py-16 flex flex-col items-center">
            <span className="material-symbols-outlined text-[48px] text-[#D4AF37] mb-4 opacity-70">search_off</span>
            <h3 className="font-display-xl text-2xl md:text-3xl text-[#F9F6F0] mb-3">NOTHING FOUND</h3>
            <p className="font-body-lg text-[#A0A0A0] text-sm max-w-md mb-8 font-light leading-relaxed">
              Try searching for "cotton saree", "kurti", "men kurta", "chanderi", or "mulmul".
            </p>
            <button
              onClick={() => {
                navigate('/women');
                onClose();
              }}
              className="px-8 py-3.5 bg-[#D4AF37] text-black font-label-caps tracking-[0.2em] text-xs hover:bg-[#F9F6F0] transition-colors"
            >
              EXPLORE WOMEN'S COLLECTION
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {matchingProducts.length > 0 && (
              <div>
                <h3 className="font-label-caps text-[#D4AF37] text-xs tracking-[0.25em] uppercase mb-5">
                  {trimmed === '' ? 'TRENDING CREATIONS' : `PRODUCTS (${matchingProducts.length})`}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                  {matchingProducts.map((product) => (
                    <div key={product.id} className="group flex flex-col bg-[#141414] border border-[#262626] p-2.5">
                      <div
                        onClick={() => handleSelect(product)}
                        className="w-full aspect-[3/4] bg-[#181818] overflow-hidden mb-3 cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div onClick={() => handleSelect(product)} className="cursor-pointer flex-1">
                        <span className="font-label-caps text-[9px] text-[#888888] tracking-widest block">
                          {product.fabric || product.subCategory}
                        </span>
                        <h4 className="font-body-md text-[#F9F6F0] text-xs sm:text-sm font-medium truncate group-hover:text-[#D4AF37] transition-colors">
                          {product.name}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#222222]">
                        <span className="font-price-lg text-[#F9F6F0] text-xs sm:text-sm">{formatPrice(product.price)}</span>
                        {onAddToCart && (
                          <button
                            onClick={() => onAddToCart(product)}
                            className="px-2.5 py-1 bg-[#D4AF37] text-black font-label-caps text-[9px] font-bold hover:bg-white transition-colors"
                          >
                            + ADD
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {matchingEdits.length > 0 && (
              <div className="border-t border-[#1F1F1F] pt-8">
                <h3 className="font-label-caps text-[#D4AF37] text-xs tracking-[0.25em] uppercase mb-5">
                  COLLECTIONS ({matchingEdits.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchingEdits.map((edit) => (
                    <div
                      key={edit.id}
                      onClick={() => {
                        navigate('/edits');
                        onClose();
                      }}
                      className="group cursor-pointer relative aspect-[16/9] bg-[#181818] overflow-hidden border border-[#222222]"
                    >
                      <img src={edit.image} alt={edit.title} className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
                        <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-widest">{edit.subtitle}</span>
                        <h4 className="font-headline-md text-xl text-[#F9F6F0]">{edit.title}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {matchingArticles.length > 0 && (
              <div className="border-t border-[#1F1F1F] pt-8">
                <h3 className="font-label-caps text-[#D4AF37] text-xs tracking-[0.25em] uppercase mb-5">
                  CRAFT STORIES ({matchingArticles.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchingArticles.map((art) => (
                    <div
                      key={art.id}
                      onClick={() => {
                        navigate('/journal');
                        onClose();
                      }}
                      className="group cursor-pointer flex flex-col"
                    >
                      <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-widest mb-1">{art.category}</span>
                      <h4 className="font-headline-md text-[#F9F6F0] text-lg group-hover:text-[#D4AF37] transition-colors">{art.title}</h4>
                      <p className="font-body-md text-[#888888] text-xs line-clamp-2 mt-1 font-light">{art.excerpt}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
