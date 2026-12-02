import React, { useState, useEffect } from 'react';
import { buildCompleteLook } from '../utils/stylingMatchEngine';
import { useShopify } from '../context/ShopifyContext';

export default function InteractiveCompleteTheLook({ anchorProduct, onSelectProduct, onAddToCart, onQuickView }) {
  const { formatPrice } = useShopify();
  const completeLook = buildCompleteLook(anchorProduct);

  const [selectedItemIds, setSelectedItemIds] = useState(
    completeLook.lookItems.map((item) => item.id)
  );

  useEffect(() => {
    setSelectedItemIds(completeLook.lookItems.map((item) => item.id));
  }, [anchorProduct?.id]);

  const toggleItemSelection = (id) => {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectedItems = completeLook.lookItems.filter((item) => selectedItemIds.includes(item.id));
  const currentTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);

  const handleAddSelectedLook = () => {
    selectedItems.forEach((item) => onAddToCart(item));
  };

  return (
    <div className="w-full bg-surface-container-low border border-outline-variant/30 p-4 sm:p-8 lg:p-10 my-6 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-7 sm:mb-9 border-b border-outline-variant/20 pb-5 sm:pb-6">
        <div>
          <span className="font-label-caps text-[#8B6508] text-[9.5px] sm:text-[10px] tracking-[0.3em] uppercase block mb-1.5 font-semibold">
            CURATED ATELIER STYLING
          </span>
          <h2 className="font-headline-lg text-primary text-2xl sm:text-4xl">COMPLETE THE LOOK</h2>
          <p className="font-body-md text-on-surface-variant text-xs mt-1 font-light">
            Coordinated pieces & artisan jewels matched to {completeLook.anchorProduct.shortName || completeLook.anchorProduct.name}.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6 w-full md:w-auto">
          <div className="text-left sm:text-right flex sm:flex-col justify-between sm:justify-start items-center sm:items-end">
            <span className="font-label-caps text-on-surface-variant text-[10px] block">SELECTED ENSEMBLE TOTAL</span>
            <span className="font-price-lg text-primary text-xl sm:text-2xl font-medium">{formatPrice(currentTotal)}</span>
          </div>
          <button
            onClick={handleAddSelectedLook}
            disabled={selectedItems.length === 0}
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-[#121110] text-[#F3E5AB] border border-[#D4AF37]/40 font-label-caps tracking-widest text-xs hover:bg-[#D4AF37] hover:text-black transition-colors disabled:opacity-50 text-center font-semibold"
          >
            ADD SELECTED ({selectedItems.length}) TO BAG
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Anchor Portrait (5 Cols) — Clean & Unobstructed */}
        <div
          onClick={() => onSelectProduct(completeLook.anchorProduct)}
          className="lg:col-span-5 relative aspect-[3/4] bg-surface-container overflow-hidden border border-outline-variant/20 group cursor-pointer"
        >
          <img
            src={completeLook.anchorProduct.image}
            alt={completeLook.anchorProduct.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
            <span className="font-label-caps text-[#D4AF37] text-[9px] tracking-[0.25em] uppercase font-semibold">
              ANCHOR PIECE · {completeLook.anchorProduct.colour || completeLook.anchorProduct.category}
            </span>
            <h3 className="font-cinzel text-base sm:text-lg font-medium mt-0.5 line-clamp-1">
              {completeLook.anchorProduct.name}
            </h3>
          </div>
        </div>

        {/* Right Curated Pairing Checklist (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <span className="font-label-caps text-on-surface-variant text-[10px] tracking-widest uppercase mb-1">
            INCLUDED IN THIS LOOK ({selectedItems.length}/{completeLook.lookItems.length})
          </span>

          {completeLook.lookItems.map((item, idx) => {
            const isSelected = selectedItemIds.includes(item.id);
            const isAnchor = item.id === completeLook.anchorProduct.id;
            return (
              <div
                key={item.id}
                className={`p-3 sm:p-4 border transition-all flex items-center justify-between gap-3 sm:gap-4 ${
                  isSelected ? 'bg-white border-[#D4AF37]/60 shadow-sm' : 'bg-surface-container-low border-outline-variant/20 opacity-65'
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleItemSelection(item.id)}
                    aria-label={`Include ${item.name}`}
                    className="w-4 h-4 accent-[#8B6508] cursor-pointer flex-none"
                  />
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-18 sm:w-16 sm:h-20 object-cover object-top cursor-pointer bg-surface flex-none border border-outline-variant/15"
                    onClick={() => onSelectProduct(item)}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-label-caps text-[8.5px] sm:text-[9px] text-[#8B6508] uppercase font-semibold">
                        {isAnchor ? 'SELECTED PIECE' : idx === 1 && completeLook.anchorProduct.matchingPairId === item.id ? 'MATCHING PARTNER' : item.category}
                      </span>
                    </div>
                    <h4
                      onClick={() => onSelectProduct(item)}
                      className="font-body-md text-primary text-xs sm:text-sm font-medium hover:text-[#8B6508] transition-colors cursor-pointer truncate"
                    >
                      {item.name}
                    </h4>
                    <span className="font-price-lg text-primary text-xs sm:text-sm font-semibold block mt-0.5">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-none">
                  {onQuickView && (
                    <button
                      onClick={() => onQuickView(item)}
                      className="hidden sm:inline-block px-2.5 py-1.5 border border-outline-variant/40 text-on-surface-variant font-label-caps text-[9px] tracking-wider hover:border-black hover:text-primary transition-colors"
                    >
                      VIEW
                    </button>
                  )}
                  <button
                    onClick={() => onAddToCart(item)}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#121110] text-[#D4AF37] font-label-caps text-[9px] sm:text-[10px] tracking-wider hover:bg-[#8B6508] hover:text-white transition-colors whitespace-nowrap font-semibold"
                  >
                    ADD +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
