import React from 'react';
import { EDITS_LIST, PRODUCTS } from '../data/products';

export default function EditsPage({ onSelectProduct, setActivePage }) {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Header */}
      <section className="w-full bg-surface-container-low pt-8 sm:pt-16 pb-10 sm:pb-20 px-margin-mobile lg:px-margin-desktop text-center border-b border-outline-variant/30">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <span className="font-label-caps text-on-surface-variant text-[10px] tracking-[0.3em] uppercase block mb-2 sm:mb-4">
            CURATED PORTFOLIOS
          </span>
          <h1 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-6xl mb-3 sm:mb-6">The Queens Edits</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto text-xs sm:text-sm md:text-base font-light leading-relaxed">
            Deliberately curated collections designed around iconic themes, celebrations, and heritage drapes.
          </p>
        </div>
      </section>

      {/* Edits Grid */}
      <section className="w-full px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-16">
        <div className="max-w-[1840px] mx-auto flex flex-col gap-12 sm:gap-24">
          {EDITS_LIST.map((edit, idx) => {
            const editProducts = PRODUCTS.filter(p => p.editTag === edit.title || p.occasion === edit.title.replace('The ', '').replace(' Edit', ''));
            
            return (
              <div key={edit.id} className="flex flex-col gap-6 sm:gap-12 border-b border-outline-variant/20 pb-10 sm:pb-20">
                <div className={`flex flex-col lg:flex-row gap-6 sm:gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className="w-full lg:w-1/2 aspect-[4/3] bg-surface-container overflow-hidden">
                    <img src={edit.image} alt={edit.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="w-full lg:w-1/2 flex flex-col items-start">
                    <span className="font-label-caps text-tertiary-fixed-dim text-[11px] sm:text-xs tracking-widest uppercase mb-1.5 sm:mb-2">
                      {edit.subtitle}
                    </span>
                    <h2 className="font-display-xl text-primary text-xl sm:text-3xl md:text-5xl mb-3 sm:mb-6">{edit.title}</h2>
                    <p className="font-body-lg text-on-surface-variant text-xs sm:text-sm md:text-base font-light mb-4 sm:mb-8 leading-relaxed">
                      {edit.description}
                    </p>
                    <button 
                      onClick={() => {
                        setActivePage('sarees');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest hover:bg-surface-tint transition-colors text-center"
                    >
                      EXPLORE {edit.title.toUpperCase()}
                    </button>
                  </div>
                </div>

                {/* Edit Products Horizontal Carousel */}
                {editProducts.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
                    {editProducts.map((prod) => (
                      <div 
                        key={prod.id} 
                        onClick={() => onSelectProduct(prod)}
                        className="group cursor-pointer flex flex-col"
                      >
                        <div className="w-full aspect-[3/4] bg-surface-container overflow-hidden mb-2 sm:mb-3">
                          <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <span className="font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant">{prod.fabric}</span>
                        <h4 className="font-body-md text-primary text-xs sm:text-sm font-medium truncate group-hover:text-tertiary-fixed-dim transition-colors">{prod.name}</h4>
                        <span className="font-price-lg text-primary text-xs sm:text-sm mt-0.5 sm:mt-1 font-semibold">₹{prod.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
