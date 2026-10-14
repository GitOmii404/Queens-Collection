import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';

export default function JewelleryCabinetPage({ 
  onSelectProduct, 
  onQuickView, 
  onToggleWishlist, 
  wishlistItems, 
  setActivePage,
  onOpenFindYourLook,
  onOpenLookDetail
}) {
  const [selectedSub, setSelectedSub] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');

  const jewelleryItems = PRODUCTS.filter(p => p.category === 'Jewellery');
  const isWishlisted = (id) => wishlistItems.some(item => item.id === id);

  let filtered = jewelleryItems.filter(item => {
    if (selectedSub === 'ALL') return true;
    if (selectedSub === 'Necklaces') return item.name.toLowerCase().includes('necklace') || item.subCategory === 'Temple';
    if (selectedSub === 'Earrings') return item.name.toLowerCase().includes('jhumka') || item.name.toLowerCase().includes('earring') || item.subCategory === 'Statement';
    if (selectedSub === 'Bangles') return item.name.toLowerCase().includes('bangle') || item.subCategory === 'Gold Classics';
    return item.subCategory === selectedSub;
  });

  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="flex flex-col w-full bg-[#0E0E0E] text-[#F9F6F0] min-h-screen">
      {/* 1. SHORT EDITORIAL HERO */}
      <section className="w-full pt-12 pb-16 px-margin-mobile lg:px-margin-desktop border-b border-[#222222] relative overflow-hidden text-center">
        <SectionJharokha variant="jewellery" opacity={0.38} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">
          <span className="font-label-caps text-[#D4AF37] tracking-[0.35em] mb-3 block text-[10px] uppercase">
            ROYAL TREASURES
          </span>
          <h1 className="font-display-xl text-[#F9F6F0] text-4xl md:text-5xl mb-4">
            The Jewellery Cabinet
          </h1>
          <p className="font-body-lg text-[#C8C8C8] max-w-xl mx-auto font-light leading-relaxed text-sm md:text-base mb-4">
            “Masterpieces of traditional Indian jewelcraft, forged in precious gold and uncut gemstones.”
          </p>
          <span className="font-label-caps text-[#D4AF37] text-xs tracking-widest uppercase">
            {filtered.length} TREASURES AVAILABLE
          </span>
        </div>
      </section>

      {/* 2. REFINED FILTER & SORT BAR */}
      <div className="w-full sticky top-[112px] z-40 bg-[#0E0E0E]/95 backdrop-blur-md border-b border-[#222222] py-4 px-margin-mobile lg:px-margin-desktop">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="font-label-caps text-[#D4AF37] text-xs tracking-widest">COLLECTION:</span>
            {['ALL', 'Necklaces', 'Earrings', 'Bangles'].map(sub => (
              <button
                key={sub}
                onClick={() => setSelectedSub(sub)}
                className={`font-label-caps text-xs px-3 py-1 border transition-colors ${
                  selectedSub === sub ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/10' : 'border-[#262626] text-[#A0A0A0] hover:text-[#F9F6F0]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <span className="font-body-md text-[#888888] text-xs">{filtered.length} Items</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-label-caps text-xs text-[#D4AF37] outline-none cursor-pointer tracking-widest"
            >
              <option value="featured" className="bg-[#181818] text-[#F9F6F0]">SORT: FEATURED</option>
              <option value="price-low" className="bg-[#181818] text-[#F9F6F0]">PRICE: LOW TO HIGH</option>
              <option value="price-high" className="bg-[#181818] text-[#F9F6F0]">PRICE: HIGH TO LOW</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. PRODUCT GRID WITH MID-GRID EDITORIAL BREAK */}
      <section className="w-full px-margin-mobile lg:px-margin-desktop py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, idx) => (
            <React.Fragment key={item.id}>
              {/* Mid-Grid High Jewellery Suite Feature Break after item #2 */}
              {idx === 2 && (
                <div className="col-span-1 md:col-span-2 lg:col-span-3 py-10 my-4 bg-[#141414] p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#2A2A2A]">
                  <div className="lg:col-span-7 aspect-[16/10] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=2000&q=85" 
                      alt="Temple Choker Suite" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase mb-2">HIGH JEWELLERY SPOTLIGHT</span>
                    <h3 className="font-display-xl text-2xl md:text-3xl text-[#F9F6F0] mb-3">The Temple Heritage Suite</h3>
                    <p className="font-body-md text-[#C8C8C8] text-sm font-light leading-relaxed mb-6">
                      Meticulously hand-carved 22K antique gold featuring traditional South Indian deity motifs and untreated Burmese rubies.
                    </p>
                    <button 
                      onClick={() => onSelectProduct(item)}
                      className="self-start px-8 py-3.5 bg-[#D4AF37] text-black font-label-caps tracking-[0.2em] text-xs hover:bg-[#F9F6F0] transition-colors"
                    >
                      EXPLORE SUITE
                    </button>
                  </div>
                </div>
              )}

              {/* Jewellery Product Card */}
              <div className="flex flex-col group cursor-pointer relative animate-fade-in-up">
                <div 
                  onClick={() => onSelectProduct(item)}
                  className="relative w-full aspect-[4/5] bg-[#181818] overflow-hidden mb-4 border border-[#222222]"
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" 
                  />
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(item);
                    }}
                    className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
                      isWishlisted(item.id) ? 'bg-[#D4AF37] text-black' : 'bg-black/60 text-[#F9F6F0] opacity-0 group-hover:opacity-100 hover:bg-[#D4AF37] hover:text-black'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {isWishlisted(item.id) ? 'favorite' : 'favorite_border'}
                    </span>
                  </button>

                  <div className="absolute bottom-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out bg-gradient-to-t from-black/80 to-transparent">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(item);
                      }}
                      className="w-full py-3 bg-[#1A1A1A] text-[#F9F6F0] font-label-caps tracking-widest text-[10px] hover:bg-[#D4AF37] hover:text-black transition-colors border border-[#333333]"
                    >
                      QUICK VIEW
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-start" onClick={() => onSelectProduct(item)}>
                  <div>
                    <h4 className="font-body-lg text-[#F9F6F0] text-base font-medium group-hover:text-[#D4AF37] transition-colors">
                      {item.name}
                    </h4>
                    <p className="font-label-caps text-[#888888] tracking-widest text-[10px] uppercase mt-0.5">
                      {item.craft || '22K ANTIQUE GOLD'}
                    </p>
                  </div>
                  <span className="font-price-lg text-[#F9F6F0] text-sm">
                    ₹{item.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
    </div>
  );
}
