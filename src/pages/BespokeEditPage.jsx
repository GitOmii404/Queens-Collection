import React from 'react';
import { PRODUCTS } from '../data/products';

export default function BespokeEditPage({ quizSelections, onAddToCart, onSelectProduct, setActivePage }) {
  const masterPiece = PRODUCTS[1]; // Emerald Zari Banarasi
  const jewelleryPiece = PRODUCTS[4]; // Temple Heritage Polki Necklace
  const secondarySaree = PRODUCTS[3]; // Champagne Tissue Silk
  const accessory = PRODUCTS[6]; // Antique Ruby Jhumkas

  const occasionName = quizSelections?.occasion || 'Bridal';
  const aestheticName = quizSelections?.aesthetic || 'Heritage Classic';

  return (
    <div className="flex flex-col w-full bg-background">
      {/* Editorial Header */}
      <section className="w-full bg-surface-container-low pt-24 pb-32 px-margin-mobile lg:px-margin-desktop relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-tertiary-fixed-dim/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in-up">
          <div className="font-label-caps text-on-surface-variant tracking-[0.3em] text-xs mb-6 inline-flex items-center gap-4">
            YOUR QUEENS EDIT · {occasionName.toUpperCase()} · {aestheticName.toUpperCase()}
          </div>
          <h1 className="font-display-xl text-primary text-4xl md:text-6xl mb-8">
            Your Bespoke Selection
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-base">
            Based on your styling consultation, our master curators have assembled a private collection that reflects your preference for timeless elegance and artisanal heritage. These pieces have been chosen to harmonize with your vision.
          </p>
        </div>
      </section>

      {/* The Edit Grid */}
      <section className="w-full px-margin-mobile lg:px-margin-desktop -mt-16 relative z-20 pb-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-y-32 md:gap-x-gutter">
          {/* Item 1: Hero Saree */}
          <div className="md:col-span-8 group">
            <div 
              onClick={() => onSelectProduct(masterPiece)}
              className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container mb-8 cursor-pointer"
            >
              <img 
                src={masterPiece.image} 
                alt={masterPiece.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute top-6 left-6 bg-surface/90 backdrop-blur-sm px-4 py-2">
                <span className="font-label-caps text-primary tracking-widest text-[10px]">THE MASTERPIECE</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="font-headline-lg text-primary text-3xl mb-2">{masterPiece.name}</h2>
                <p className="font-price-lg text-on-surface-variant text-xl mb-6">₹{masterPiece.price.toLocaleString()}</p>
                <button 
                  onClick={() => onAddToCart(masterPiece)}
                  className="bg-primary text-on-primary font-label-caps px-8 py-4 text-xs tracking-widest hover:bg-tertiary transition-colors duration-400"
                >
                  ADD TO BAG
                </button>
              </div>

              <div className="bg-surface-container-low p-8 border-l border-primary/20 relative">
                <span className="material-symbols-outlined text-primary/30 absolute -top-4 -left-4 text-4xl bg-surface-container-low rounded-full">
                  format_quote
                </span>
                <h4 className="font-label-caps text-primary text-xs mb-3">WHY WE CHOSE THIS FOR YOU</h4>
                <p className="font-body-md text-on-surface-variant text-xs italic leading-relaxed">
                  "The deep jewel tone aligns perfectly with your preference for {occasionName.toLowerCase()} galas. The density of the gold brocade work on this piece offers that substantial, heirloom quality you mentioned you were seeking, ensuring you stand out with understated grandeur."
                </p>
              </div>
            </div>
          </div>

          {/* Item 2: Complementary Jewellery */}
          <div className="md:col-span-4 md:mt-48 group">
            <div 
              onClick={() => onSelectProduct(jewelleryPiece)}
              className="relative w-full aspect-square overflow-hidden bg-surface-container mb-8 cursor-pointer"
            >
              <img 
                src={jewelleryPiece.image} 
                alt={jewelleryPiece.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-headline-md text-primary text-2xl mb-1">{jewelleryPiece.name}</h3>
                <p className="font-price-lg text-on-surface-variant text-lg">₹{jewelleryPiece.price.toLocaleString()}</p>
              </div>
              <div className="border-t border-outline-variant/30 pt-4 mt-2">
                <h4 className="font-label-caps text-primary mb-2 text-[10px]">CURATOR'S NOTE</h4>
                <p className="font-body-md text-on-surface-variant text-xs leading-relaxed">
                  Selected to echo the emerald hues of your primary drape. The uncut diamonds provide a brilliant contrast against the deep green silk.
                </p>
              </div>
              <button 
                onClick={() => onAddToCart(jewelleryPiece)}
                className="border border-primary text-primary font-label-caps px-6 py-3 text-xs tracking-widest hover:bg-surface-container transition-colors duration-400 self-start"
              >
                ADD TO BAG
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="col-span-full py-12 flex items-center justify-center">
            <div className="w-px h-24 bg-outline-variant/50" />
          </div>

          {/* Item 3: Secondary Saree */}
          <div className="md:col-span-5 md:col-start-2 group">
            <div 
              onClick={() => onSelectProduct(secondarySaree)}
              className="relative w-full aspect-[3/4] overflow-hidden bg-surface-container mb-8 cursor-pointer"
            >
              <img 
                src={secondarySaree.image} 
                alt={secondarySaree.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
            <div>
              <h3 className="font-headline-md text-primary text-2xl mb-2">{secondarySaree.name}</h3>
              <p className="font-price-lg text-on-surface-variant text-lg mb-4">₹{secondarySaree.price.toLocaleString()}</p>
              <div className="bg-surface-container p-6 mb-6">
                <p className="font-body-md text-on-surface-variant text-xs italic">
                  "For daytime events, this tissue-light weave offers breathability without sacrificing luxury. The dual-tone metallic yarn catches sunlight beautifully."
                </p>
              </div>
              <button 
                onClick={() => onAddToCart(secondarySaree)}
                className="border border-primary text-primary font-label-caps px-6 py-3 text-xs tracking-widest hover:bg-surface-container transition-colors duration-400"
              >
                ADD TO BAG
              </button>
            </div>
          </div>

          {/* Item 4: Detail Accessory */}
          <div className="md:col-span-4 md:col-start-8 md:mt-[-80px] group">
            <div 
              onClick={() => onSelectProduct(accessory)}
              className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container mb-8 cursor-pointer"
            >
              <img 
                src={accessory.image} 
                alt={accessory.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
            <div>
              <h3 className="font-headline-md text-primary text-2xl mb-2">{accessory.name}</h3>
              <p className="font-price-lg text-on-surface-variant text-lg mb-4">₹{accessory.price.toLocaleString()}</p>
              <div className="border-l-2 border-tertiary-fixed-dim pl-4 mb-6">
                <p className="font-body-md text-on-surface-variant text-xs">
                  A versatile pair that transitions effortlessly between daytime minimal looks and evening grandeur.
                </p>
              </div>
              <button 
                onClick={() => onAddToCart(accessory)}
                className="border border-primary text-primary font-label-caps px-6 py-3 text-xs tracking-widest hover:bg-surface-container transition-colors duration-400"
              >
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-primary text-on-primary py-section-gap px-margin-mobile lg:px-margin-desktop text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <span className="material-symbols-outlined text-[48px] mb-8 text-tertiary-fixed-dim">support_agent</span>
          <h2 className="font-display-xl text-3xl md:text-5xl mb-6">Refine Your Edit</h2>
          <p className="font-body-lg text-on-primary/80 mb-12 text-base">
            Wish to explore alternative hues, or view these pieces draped? Our senior stylists are available for a private video consultation to finalize your selections.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => {
                setActivePage('concierge');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-surface text-primary font-label-caps px-10 py-5 hover:bg-surface-container-high transition-colors duration-400 tracking-widest text-xs"
            >
              BOOK VIRTUAL CONSULTATION
            </button>
            <button 
              onClick={() => {
                onAddToCart(masterPiece);
                onAddToCart(jewelleryPiece);
                onAddToCart(secondarySaree);
                onAddToCart(accessory);
              }}
              className="border border-on-primary text-on-primary font-label-caps px-10 py-5 hover:bg-on-primary/10 transition-colors duration-400 tracking-widest text-xs"
            >
              ADD ALL TO BAG
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
