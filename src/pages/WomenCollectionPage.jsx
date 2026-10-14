import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';

export default function WomenCollectionPage({ 
  onSelectProduct, 
  onQuickView, 
  onToggleWishlist, 
  wishlistItems,
  onAddToCart
}) {
  const navigate = useNavigate();
  const [subCategory, setSubCategory] = useState('ALL');
  const [fabricFilter, setFabricFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');

  const isWishlisted = (id) => wishlistItems.some(item => item.id === id);

  const womenProducts = PRODUCTS.filter(p => p.gender === 'Women');

  let filtered = womenProducts.filter(p => {
    if (subCategory === 'sarees' && p.category !== 'Sarees') return false;
    if (subCategory === 'kurtis' && p.category !== 'Kurtis & Suits') return false;
    if (subCategory === 'basics' && p.tier !== 'Everyday Basic') return false;
    if (subCategory === 'festive' && p.tier !== 'Festive') return false;

    if (fabricFilter !== 'ALL' && !p.fabric.toLowerCase().includes(fabricFilter.toLowerCase())) return false;
    return true;
  });

  if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  const handleProductClick = (product) => {
    if (onSelectProduct) onSelectProduct(product);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="flex flex-col w-full bg-[#FCF9F8] text-primary min-h-screen">
      {/* 1. HERO BANNER */}
      <section className="w-full px-margin-mobile lg:px-margin-desktop pt-12 pb-14 border-b border-outline-variant/20 relative overflow-hidden bg-background">
        <SectionJharokha variant="edits" opacity={0.25} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-on-surface-variant font-label-caps tracking-widest mb-4">
            <Link to="/" className="hover:text-black transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-[#8B6508] font-semibold">WOMEN'S ATELIER</span>
          </div>

          <span className="font-label-caps text-[#8B6508] tracking-[0.35em] text-[10px] mb-2 block uppercase font-semibold">
            HANDMADE HOME STUDIO
          </span>
          <h1 className="font-display-xl text-primary text-3xl md:text-5xl mb-4">
            Women's Sarees, Kurtis & Suit Sets
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-sm md:text-base font-light mb-8">
            Tailored with mindful care in our small home studio — from ultra-soft Mulmul cotton sarees and daily block-print kurtis to festive Anarkalis and Chanderi drapes.
          </p>

          {/* Sub-Category Filter Tabs (Horizontally scrollable on mobile) */}
          <div className="flex overflow-x-auto no-scrollbar items-center gap-2 py-1 px-1 justify-start sm:justify-center w-full">
            {[
              { id: 'ALL', label: `ALL WOMEN (${womenProducts.length})` },
              { id: 'sarees', label: 'HOMEMADE SAREES' },
              { id: 'kurtis', label: 'KURTIS & SUIT SETS' },
              { id: 'basics', label: 'EVERYDAY BASICS (FROM ₹999)' },
              { id: 'festive', label: 'FESTIVE SPECIALS' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSubCategory(tab.id)}
                className={`font-label-caps text-xs px-3.5 sm:px-4 py-2 transition-all tracking-wider rounded-sm whitespace-nowrap flex-none ${
                  subCategory === tab.id
                    ? 'bg-[#121110] text-[#D4AF37] font-semibold border border-[#D4AF37]/50 shadow-md'
                    : 'bg-white text-on-surface-variant border border-outline-variant/30 hover:border-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. REFINED FILTER BAR */}
      <div className="w-full sticky top-[64px] sm:top-[80px] md:top-[112px] z-30 bg-[#FCF9F8]/95 backdrop-blur-md border-b border-outline-variant/20 py-2.5 sm:py-3.5 px-4 sm:px-8 lg:px-[2.5cm] shadow-sm">
        <div className="max-w-[1840px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto py-1">
            <span className="material-symbols-outlined text-primary text-[16px] sm:text-[18px] flex-none">tune</span>
            <span className="font-label-caps text-primary text-[10px] sm:text-xs tracking-widest font-semibold flex-none">FABRIC:</span>
            {['ALL', 'Cotton', 'Mulmul', 'Chanderi', 'Banarasi', 'Organza'].map(fab => (
              <button
                key={fab}
                onClick={() => setFabricFilter(fab)}
                className={`font-label-caps text-[10px] sm:text-[11px] px-2.5 sm:px-3 py-1 rounded-sm transition-all whitespace-nowrap flex-none ${
                  fabricFilter === fab
                    ? 'bg-primary text-on-primary font-bold'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {fab}
              </button>
            ))}
            {fabricFilter !== 'ALL' && (
              <button onClick={() => setFabricFilter('ALL')} className="font-label-caps text-[9.5px] text-[#8B6508] underline ml-1 flex-none">
                CLEAR
              </button>
            )}
          </div>

          <div className="flex items-center justify-between w-full sm:w-auto gap-4 pt-1 sm:pt-0 border-t sm:border-t-0 border-outline-variant/15">
            <span className="font-body-md text-on-surface-variant text-xs">{filtered.length} Items</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-label-caps text-xs text-primary outline-none cursor-pointer tracking-widest"
            >
              <option value="featured">SORT: FEATURED</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="rating">HIGHEST RATED</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. PRODUCT GRID (2 Columns on mobile!) */}
      <section className="w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {filtered.map((product) => (
            <div 
              key={product.id}
              className="flex flex-col group cursor-pointer relative bg-white p-2.5 sm:p-4 border border-outline-variant/15 hover:border-[#D4AF37]/50 hover:shadow-lg transition-all duration-300"
            >
              <div 
                onClick={() => handleProductClick(product)}
                className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden mb-3 sm:mb-4 border border-outline-variant/10"
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />

                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1">
                  <span className={`font-label-caps text-[7.5px] sm:text-[8.5px] px-1.5 sm:px-2 py-0.5 tracking-wider uppercase font-semibold ${
                    product.tier === 'Everyday Basic' ? 'bg-[#52b788] text-white' : 'bg-[#D4AF37] text-black'
                  }`}>
                    {product.tier}
                  </span>
                </div>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product);
                  }}
                  className={`absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 shadow-sm ${
                    isWishlisted(product.id) 
                      ? 'bg-primary text-on-primary opacity-100' 
                      : 'bg-white/90 text-primary opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-primary hover:text-on-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px] sm:text-[17px]">
                    {isWishlisted(product.id) ? 'favorite' : 'favorite_border'}
                  </span>
                </button>

                <div className="hidden sm:block absolute bottom-0 w-full p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 to-transparent">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(product);
                    }}
                    className="w-full py-2 bg-white text-primary font-label-caps tracking-widest text-[10px] hover:bg-[#D4AF37] hover:text-black transition-colors font-semibold"
                  >
                    QUICK VIEW
                  </button>
                </div>
              </div>

              <div className="flex flex-col flex-1 justify-between" onClick={() => handleProductClick(product)}>
                <div>
                  <span className="font-label-caps text-on-surface-variant text-[9px] sm:text-[10px] tracking-widest uppercase block mb-0.5">
                    {product.subCategory}
                  </span>
                  <h3 className="font-headline-md text-primary text-sm sm:text-base font-medium group-hover:text-[#8B6508] transition-colors mb-0.5 sm:mb-1 line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="font-body-md text-on-surface-variant text-[11px] sm:text-xs font-light line-clamp-1 mb-2 sm:mb-3">
                    {product.fabric}
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-outline-variant/15 pt-2 sm:pt-3 mt-auto">
                  <span className="font-price-lg text-primary text-xs sm:text-base font-semibold">
                    {product.formattedPrice}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="font-label-caps text-[9px] sm:text-[10px] text-[#8B6508] hover:text-black font-semibold border-b border-[#8B6508] pb-0.5 whitespace-nowrap"
                  >
                    ADD +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
