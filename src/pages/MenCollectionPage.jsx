import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';

export default function MenCollectionPage({ 
  onSelectProduct, 
  onQuickView, 
  onToggleWishlist, 
  wishlistItems,
  onAddToCart
}) {
  const navigate = useNavigate();
  const [subCategory, setSubCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');

  const isWishlisted = (id) => wishlistItems.some(item => item.id === id);

  const menProducts = PRODUCTS.filter(p => p.gender === 'Men');

  let filtered = menProducts.filter(p => {
    if (subCategory === 'casual' && !p.subCategory.toLowerCase().includes('everyday')) return false;
    if (subCategory === 'festive' && p.tier !== 'Festive') return false;
    if (subCategory === 'sets' && !p.name.toLowerCase().includes('set')) return false;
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
    <div className="flex flex-col w-full bg-[#FAF7F4] text-primary min-h-screen">
      {/* 1. HERO BANNER */}
      <section className="w-full px-margin-mobile lg:px-margin-desktop pt-8 sm:pt-12 pb-8 sm:pb-14 border-b border-outline-variant/20 relative overflow-hidden bg-background">
        <SectionJharokha variant="jewellery" opacity={0.25} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-on-surface-variant font-label-caps tracking-widest mb-3 overflow-x-auto no-scrollbar whitespace-nowrap max-w-full">
            <Link to="/" className="hover:text-black transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-[#8B6508] font-semibold">MEN'S ETHNIC STUDIO</span>
          </div>

          <span className="font-label-caps text-[#8B6508] tracking-[0.3em] text-[10px] mb-2 block uppercase font-semibold">
            HAND-TAILORED MENSWEAR
          </span>
          <h1 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
            Men's Handcrafted Kurtas & Ethnic Wear
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-xs sm:text-sm md:text-base font-light mb-6 sm:mb-8">
            Engineered for all-day comfort and royal elegance. Pure breathable slub cotton short kurtas, festive linen-cotton kurta sets, and hand-tailored Bundis.
          </p>

          {/* Sub-Category Filter Tabs (Scrollable on mobile) */}
          <div className="w-full flex justify-start sm:justify-center overflow-x-auto no-scrollbar py-1 gap-2">
            {[
              { id: 'ALL', label: `ALL MEN'S (${menProducts.length})` },
              { id: 'casual', label: 'EVERYDAY SHORT KURTAS' },
              { id: 'festive', label: 'FESTIVE COTTON-LINEN' },
              { id: 'sets', label: 'KURTA & CHURIDAR SETS' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSubCategory(tab.id)}
                className={`font-label-caps text-[11px] sm:text-xs px-3 sm:px-4 py-2 transition-all tracking-wider rounded-sm flex-none whitespace-nowrap ${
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

      {/* 2. VALUE CALLOUT STRIP */}
      <div className="w-full bg-[#1A1817] text-[#F3E5AB] py-3.5 px-4 sm:px-8 lg:px-[2.5cm] border-b border-[#333]">
        <div className="max-w-[1840px] mx-auto flex flex-wrap justify-center sm:justify-around text-center text-[10px] sm:text-xs font-label-caps tracking-widest gap-2 sm:gap-4">
          <span className="whitespace-nowrap">🌿 100% PURE BREATHABLE COTTON & LINEN</span>
          <span className="hidden sm:inline">·</span>
          <span className="whitespace-nowrap">✂️ ALL SIZES (36 TO 46) + CUSTOM FIT</span>
          <span className="hidden sm:inline">·</span>
          <span className="whitespace-nowrap">✨ PRE-SHRUNK & GENTLE ON SKIN</span>
        </div>
      </div>

      {/* 2.5 STICKY SORT BAR */}
      <div className="w-full sticky top-[64px] sm:top-[80px] md:top-[112px] z-40 bg-[#FAF7F4]/95 backdrop-blur-md border-b border-outline-variant/20 py-2.5 sm:py-3.5 px-4 sm:px-8 lg:px-[2.5cm] shadow-sm">
        <div className="max-w-[1840px] mx-auto flex justify-between items-center text-xs">
          <span className="font-body-md text-on-surface-variant text-[11px] sm:text-xs">{filtered.length} Kurtas Available</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent font-label-caps text-[10px] sm:text-xs text-primary outline-none cursor-pointer tracking-widest font-semibold"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="price-low">PRICE: LOW TO HIGH</option>
            <option value="price-high">PRICE: HIGH TO LOW</option>
            <option value="rating">HIGHEST RATED</option>
          </select>
        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      <section className="w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {filtered.map((product) => (
            <div 
              key={product.id}
              className="flex flex-col group cursor-pointer relative bg-white p-2.5 sm:p-4 border border-outline-variant/15 hover:border-[#D4AF37]/50 hover:shadow-lg transition-all duration-300"
            >
              <div 
                onClick={() => handleProductClick(product)}
                className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden mb-2.5 sm:mb-4 border border-outline-variant/10"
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
                
                {/* Touch-visible Wishlist heart button */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product);
                  }}
                  className={`absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
                    isWishlisted(product.id) ? 'bg-primary text-on-primary opacity-100' : 'bg-white/85 text-primary opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-primary hover:text-on-primary shadow-sm'
                  }`}
                  aria-label="Save to Wishlist"
                >
                  <span className="material-symbols-outlined text-[15px] sm:text-[17px]">
                    {isWishlisted(product.id) ? 'favorite' : 'favorite_border'}
                  </span>
                </button>

                {/* Quick view button (Desktop hover) */}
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
                  <span className="font-label-caps text-on-surface-variant text-[9px] sm:text-[10px] tracking-widest uppercase block mb-0.5 sm:mb-1">
                    {product.subCategory}
                  </span>
                  <h3 className="font-headline-md text-primary text-xs sm:text-base font-medium group-hover:text-[#8B6508] transition-colors mb-0.5 sm:mb-1 line-clamp-1">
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
                    className="font-label-caps text-[9px] sm:text-[10px] text-[#8B6508] hover:text-black font-semibold border-b border-[#8B6508] pb-0.5 tracking-wider"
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
