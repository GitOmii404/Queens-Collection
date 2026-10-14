import React, { useState } from 'react';
import { buildCompleteLook } from '../utils/stylingMatchEngine';

export default function InteractiveCompleteTheLook({ anchorProduct, onSelectProduct, onAddToCart, onQuickView }) {
  const completeLook = buildCompleteLook(anchorProduct);

  const [activeHotspot, setActiveHotspot] = useState(null);
  const [selectedItemIds, setSelectedItemIds] = useState(
    completeLook.lookItems.map(item => item.id)
  );

  const toggleItemSelection = (id) => {
    setSelectedItemIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const selectedItems = completeLook.lookItems.filter(item => selectedItemIds.includes(item.id));
  const currentTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);

  const handleAddSelectedLook = () => {
    selectedItems.forEach(item => onAddToCart(item));
  };

  return (
    <div className="w-full bg-surface-container-low border border-outline-variant/30 p-4 sm:p-8 lg:p-10 my-4 sm:my-6 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 sm:mb-10 border-b border-outline-variant/20 pb-5 sm:pb-6">
        <div>
          <span className="font-label-caps text-[#8B6508] text-[9.5px] sm:text-[10px] tracking-[0.3em] uppercase block mb-1.5 sm:mb-2 font-semibold">
            CURATED STYLING
          </span>
          <h2 className="font-headline-lg text-primary text-2xl sm:text-4xl">COMPLETE THE LOOK</h2>
          <p className="font-body-md text-on-surface-variant text-xs mt-1 font-light">
            Curated to complement your Queens Collection piece.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6 w-full md:w-auto">
          <div className="text-left sm:text-right flex sm:flex-col justify-between sm:justify-start items-center sm:items-end">
            <span className="font-label-caps text-on-surface-variant text-[10px] block">COMPLETE LOOK TOTAL</span>
            <span className="font-price-lg text-primary text-xl sm:text-2xl font-medium">₹{currentTotal.toLocaleString()}</span>
          </div>
          <button 
            onClick={handleAddSelectedLook}
            disabled={selectedItems.length === 0}
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-primary text-on-primary font-label-caps tracking-widest text-xs hover:bg-[#8B6508] transition-colors disabled:opacity-50 text-center"
          >
            ADD THE COMPLETE LOOK
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Spread with Interactive Champagne Hotspots (6 Cols) */}
        <div className="lg:col-span-6 relative aspect-[3/4] bg-surface-container overflow-hidden border border-outline-variant/20 group">
          <img 
            src={completeLook.anchorProduct.image} 
            alt={completeLook.anchorProduct.name} 
            className="w-full h-full object-cover editorial-img-hover" 
          />
          <div className="absolute inset-0 bg-black/20" />

          {/* Interactive Champagne Gold Hotspots */}
          {completeLook.hotspots.map((hs) => (
            <div 
              key={hs.id}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              onMouseEnter={() => setActiveHotspot(hs.id)}
              onMouseLeave={() => setActiveHotspot(null)}
              onClick={() => onSelectProduct(hs.item)}
            >
              {/* Champagne Gold Point */}
              <div className={`w-5 h-5 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
                activeHotspot === hs.id ? 'scale-125 bg-tertiary-fixed-dim shadow-xl' : 'bg-tertiary-fixed-dim/80 hover:scale-110'
              }`}>
                <span className="w-2 h-2 rounded-full bg-primary block" />
              </div>

              {/* Connecting Gold Card Popover */}
              {activeHotspot === hs.id && (
                <div className="absolute left-6 top-0 w-52 bg-background border border-tertiary-fixed-dim/40 shadow-2xl p-3 z-30 animate-fade-in-up">
                  <div className="flex gap-3 items-center">
                    <img src={hs.item.image} alt={hs.item.name} className="w-12 h-14 object-cover bg-surface" />
                    <div>
                      <span className="font-label-caps text-[9px] text-tertiary-fixed-dim">{hs.item.category}</span>
                      <h4 className="font-body-md text-primary text-xs font-medium truncate">{hs.item.name}</h4>
                      <span className="font-price-lg text-primary text-xs font-bold block mt-0.5">₹{hs.item.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Complementary Items Checklist (6 Cols) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-label-caps text-on-surface-variant text-[10px] tracking-widest uppercase mb-2">
            INCLUDED IN THIS LOOK ({selectedItems.length}/{completeLook.lookItems.length})
          </span>

          <div className="flex flex-col gap-3">
            {completeLook.lookItems.map((item) => {
              const isSelected = selectedItemIds.includes(item.id);
              return (
                <div 
                  key={item.id}
                  className={`p-3 sm:p-4 border transition-all flex items-center justify-between gap-2 sm:gap-4 ${
                    isSelected ? 'bg-surface border-primary/60 shadow-sm' : 'bg-surface-container-low border-outline-variant/20 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-4 flex-1 min-w-0">
                    <input 
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleItemSelection(item.id)}
                      className="w-4 h-4 accent-primary cursor-pointer flex-none"
                    />
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-12 h-16 sm:w-16 sm:h-20 object-cover cursor-pointer bg-surface flex-none" 
                      onClick={() => onSelectProduct(item)}
                    />
                    <div className="min-w-0">
                      <span className="font-label-caps text-[8.5px] sm:text-[9px] text-[#8B6508] uppercase block">{item.category}</span>
                      <h4 
                        onClick={() => onSelectProduct(item)}
                        className="font-body-md text-primary text-xs sm:text-sm font-medium hover:text-[#8B6508] transition-colors cursor-pointer truncate"
                      >
                        {item.name}
                      </h4>
                      <span className="font-price-lg text-primary text-xs sm:text-sm font-semibold block mt-0.5">₹{item.price.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-none">
                    <button 
                      onClick={() => onAddToCart(item)}
                      className="px-2.5 sm:px-4 py-1.5 sm:py-2 border border-primary text-primary font-label-caps text-[9px] sm:text-[10px] tracking-wider hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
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
    </div>
  );
}
