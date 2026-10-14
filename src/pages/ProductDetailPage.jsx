import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useShopify } from '../context/ShopifyContext';
import InteractiveCompleteTheLook from '../components/InteractiveCompleteTheLook';

export default function ProductDetailPage({ 
  product, 
  onSelectProduct, 
  onAddToCart, 
  onToggleWishlist, 
  wishlistItems = [], 
  setActivePage, 
  onOpenFindYourLook,
  onOpenAppointment
}) {
  const { id } = useParams();
  const [selectedColor, setSelectedColor] = useState('Crimson Red');
  const [selectedBlouse, setSelectedBlouse] = useState('UNSTITCHED');
  const [selectedSize, setSelectedSize] = useState('M');
  const [activeAccordion, setActiveAccordion] = useState('craft');

  const { trackProductView } = useShopify();
  const currentProduct = (id ? PRODUCTS.find(p => p.id === id) : null) || product || PRODUCTS[0];
  const isWishlisted = wishlistItems?.some(i => i.id === currentProduct.id) ?? false;

  useEffect(() => {
    if (currentProduct) {
      trackProductView(currentProduct);
    }
  }, [currentProduct]);

  const toggleAccordion = (key) => {
    setActiveAccordion(activeAccordion === key ? null : key);
  };

  return (
    <div className="flex flex-col w-full bg-background pb-20 md:pb-0">
      {/* Breadcrumb Navigation */}
      <div className="w-full bg-[#FAF7F4] border-b border-outline-variant/20 py-2 sm:py-3 px-4 sm:px-8 lg:px-[2.5cm]">
        <div className="max-w-[1840px] mx-auto flex items-center gap-2 text-[11px] sm:text-xs font-label-caps tracking-wider sm:tracking-widest text-on-surface-variant overflow-x-auto no-scrollbar whitespace-nowrap">
          <Link to="/" className="hover:text-black transition-colors flex-none">HOME</Link>
          <span className="flex-none">/</span>
          <Link to={currentProduct.gender === 'Men' ? '/men' : '/women'} className="hover:text-black transition-colors flex-none">
            {currentProduct.gender === 'Men' ? "MEN'S ETHNIC" : "WOMEN"}
          </Link>
          <span className="flex-none">/</span>
          <Link 
            to={
              currentProduct.category === 'Sarees' 
                ? '/sarees' 
                : currentProduct.category === 'Kurtis & Suits' 
                ? '/kurtis' 
                : currentProduct.gender === 'Men'
                ? '/men'
                : '/basics'
            } 
            className="hover:text-black transition-colors flex-none"
          >
            {currentProduct.subCategory || currentProduct.category}
          </Link>
          <span className="flex-none">/</span>
          <span className="text-[#8B6508] font-semibold truncate max-w-[150px] sm:max-w-none">{currentProduct.name}</span>
        </div>
      </div>
      <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] pt-6 sm:pt-12 pb-16 sm:pb-section-gap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left Gallery (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4 sticky top-[96px] md:top-[132px]">
            <div className="w-full aspect-[3/4] bg-surface-container-low overflow-hidden group cursor-crosshair">
              <img 
                src={currentProduct.image} 
                alt={currentProduct.name} 
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 ease-out" 
              />
            </div>
            
            {currentProduct.gallery && currentProduct.gallery.length > 1 && (
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {currentProduct.gallery.slice(1).map((img, idx) => (
                  <div key={idx} className="w-full aspect-[3/4] bg-surface-container-low overflow-hidden group cursor-crosshair">
                    <img 
                      src={img} 
                      alt={`${currentProduct.name} detail ${idx + 1}`} 
                      className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 ease-out" 
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Details (4 Cols, Col Start 9) */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col pt-6 lg:pt-0">
            <div className="flex flex-col border-b border-outline-variant/30 pb-6 sm:pb-8 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-label-caps text-[9px] px-2 py-0.5 bg-black text-white tracking-widest uppercase">
                  {currentProduct.gender}
                </span>
                <span className={`font-label-caps text-[8.5px] px-2 py-0.5 tracking-wider uppercase font-semibold ${
                  currentProduct.tier === 'Everyday Basic' ? 'bg-[#52b788] text-white' : 'bg-[#D4AF37] text-black'
                }`}>
                  {currentProduct.tier}
                </span>
                <p className="font-label-caps text-on-surface-variant tracking-widest text-[10px] uppercase ml-1">
                  {currentProduct.subCategory || currentProduct.category}
                </p>
              </div>
              <h1 className="font-headline-lg text-primary text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4">{currentProduct.name}</h1>
              <p className="font-price-lg text-primary text-xl sm:text-2xl font-semibold">{currentProduct.formattedPrice}</p>
              <p className="font-body-md text-on-surface-variant mt-4 sm:mt-6 leading-relaxed text-xs sm:text-sm font-light">
                {currentProduct.description}
              </p>
            </div>

            {/* Selectors */}
            <div className="flex flex-col gap-6 mb-8 border-b border-outline-variant/30 pb-8">
              {/* Kurti & Men's Kurta Size Selector */}
              {(currentProduct.category === 'Kurtis & Suits' || currentProduct.category === "Men's Ethnic") && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-label-caps text-primary text-xs font-semibold">SELECT SIZE</span>
                    <span className="font-label-caps text-[#8B6508] text-[9.5px] sm:text-[10px] tracking-wider font-semibold">CUSTOM SIZING AVAILABLE</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`w-11 h-11 border font-label-caps text-xs flex items-center justify-center transition-all ${
                          selectedSize === sz ? 'bg-primary text-on-primary font-bold border-primary' : 'border-outline-variant hover:border-black text-on-surface'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                    <button
                      onClick={() => setSelectedSize('CUSTOM')}
                      className={`px-3.5 h-11 border font-label-caps text-[10px] flex items-center justify-center transition-all ${
                        selectedSize === 'CUSTOM' ? 'bg-[#8B6508] text-white font-bold border-[#8B6508]' : 'border-outline-variant hover:border-black text-on-surface'
                      }`}
                    >
                      CUSTOM FIT
                    </button>
                  </div>
                </div>
              )}

              {/* Saree Blouse Option */}
              {currentProduct.category === 'Sarees' && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-label-caps text-primary text-xs font-semibold">BLOUSE OPTION</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setSelectedBlouse('UNSTITCHED')}
                      className={`border py-3 px-3 sm:px-4 font-label-caps text-xs text-center transition-colors ${
                        selectedBlouse === 'UNSTITCHED' ? 'border-primary bg-primary text-on-primary font-semibold' : 'border-outline-variant text-on-surface-variant hover:border-primary'
                      }`}
                    >
                      UNSTITCHED (INCL.)
                    </button>
                    <button 
                      onClick={() => setSelectedBlouse('STITCHED')}
                      className={`border py-3 px-3 sm:px-4 font-label-caps text-xs text-center transition-colors ${
                        selectedBlouse === 'STITCHED' ? 'border-[#8B6508] bg-[#8B6508] text-white font-semibold' : 'border-outline-variant text-on-surface-variant hover:border-primary'
                      }`}
                    >
                      STITCHED (+₹650)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* In-Flow CTAs (Visible on all screen sizes) */}
            <div className="flex flex-col gap-3 mb-8 sm:mb-10">
              <button 
                onClick={() => onAddToCart(currentProduct)}
                className="w-full bg-[#121110] text-[#F3E5AB] font-label-caps py-3.5 sm:py-4 tracking-widest text-xs hover:bg-[#D4AF37] hover:text-black transition-colors border border-[#D4AF37]/40 shadow-lg btn-gold-shimmer"
              >
                ADD TO SHOPPING BAG
              </button>

              <button 
                onClick={() => onToggleWishlist(currentProduct)}
                className={`w-full border border-primary font-label-caps py-3 sm:py-3.5 tracking-widest text-xs flex items-center justify-center gap-2 transition-colors ${
                  isWishlisted ? 'bg-primary text-on-primary' : 'text-primary hover:bg-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {isWishlisted ? 'favorite' : 'favorite_border'}
                </span>
                {isWishlisted ? 'WISHLISTED' : 'ADD TO WISHLIST'}
              </button>

              <div className="grid grid-cols-2 gap-2 mt-1">
                <button 
                  onClick={onOpenFindYourLook}
                  className="w-full border border-[#D4AF37]/50 text-[#8B6508] font-label-caps py-2.5 sm:py-3 tracking-widest text-[10px] flex items-center justify-center gap-1.5 hover:bg-[#D4AF37] hover:text-black transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
                  AI STYLING
                </button>

                <button 
                  onClick={onOpenAppointment}
                  className="w-full border border-primary/40 text-primary font-label-caps py-2.5 sm:py-3 tracking-widest text-[10px] flex items-center justify-center gap-1.5 hover:bg-primary hover:text-on-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">calendar_month</span>
                  BOOK ATELIER
                </button>
              </div>
            </div>

            {/* Accordions */}
            <div className="flex flex-col divide-y divide-outline-variant/30 border-t border-outline-variant/30">
              <div className="py-4">
                <button 
                  onClick={() => toggleAccordion('craft')}
                  className="w-full flex justify-between items-center font-label-caps text-primary text-xs tracking-widest text-left"
                >
                  THE CRAFT
                  <span className={`material-symbols-outlined transition-transform ${activeAccordion === 'craft' ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                {activeAccordion === 'craft' && (
                  <div className="pt-3 font-body-md text-on-surface-variant text-xs leading-relaxed animate-fade-in-up font-light">
                    {currentProduct.craftDetail || "Every yard of this piece is handwoven by master artisans using traditional pit looms over weeks of precision craft."}
                  </div>
                )}
              </div>

              <div className="py-4">
                <button 
                  onClick={() => toggleAccordion('details')}
                  className="w-full flex justify-between items-center font-label-caps text-primary text-xs tracking-widest text-left"
                >
                  FABRIC & DETAILS
                  <span className={`material-symbols-outlined transition-transform ${activeAccordion === 'details' ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                {activeAccordion === 'details' && (
                  <div className="pt-3 font-body-md text-on-surface-variant text-xs leading-relaxed animate-fade-in-up font-light">
                    <ul className="list-disc pl-4 space-y-1.5">
                      {currentProduct.fabricDetail 
                        ? currentProduct.fabricDetail.map((detail, i) => <li key={i}>{detail}</li>)
                        : (
                          <>
                            <li>100% Pure Mulberry Silk</li>
                            <li>Tested Gold Zari</li>
                            <li>Dry Clean Only</li>
                          </>
                        )
                      }
                    </ul>
                  </div>
                )}
              </div>

              <div className="py-4">
                <button 
                  onClick={() => toggleAccordion('care')}
                  className="w-full flex justify-between items-center font-label-caps text-primary text-xs tracking-widest text-left"
                >
                  CARE & PRESERVATION
                  <span className={`material-symbols-outlined transition-transform ${activeAccordion === 'care' ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                {activeAccordion === 'care' && (
                  <div className="pt-3 font-body-md text-on-surface-variant text-xs leading-relaxed animate-fade-in-up font-light">
                    Dry clean only. Store wrapped in unbleached muslin fabric in a dry, dark cedar chest.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* INTERACTIVE COMPLETE THE LOOK SECTION */}
        <InteractiveCompleteTheLook 
          anchorProduct={currentProduct}
          onSelectProduct={onSelectProduct}
          onAddToCart={onAddToCart}
          onQuickView={() => {}}
        />
      </div>

      {/* Mobile Sticky Add to Bag Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0C0B0A]/95 backdrop-blur-md border-t border-[#D4AF37]/30 px-3 py-2.5 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <img 
            src={currentProduct.image} 
            alt={currentProduct.name} 
            className="w-9 h-11 object-cover rounded-sm flex-none bg-[#1a1a1a]"
          />
          <div className="min-w-0">
            <h4 className="font-body-md text-[#FCF9F8] font-medium text-xs truncate max-w-[120px] xs:max-w-[150px]">
              {currentProduct.name}
            </h4>
            <span className="font-price-lg text-[#D4AF37] text-xs font-semibold">
              {currentProduct.formattedPrice}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-none">
          <button 
            onClick={() => onToggleWishlist(currentProduct)}
            className={`w-9 h-9 border flex items-center justify-center rounded-sm transition-colors ${
              isWishlisted ? 'border-[#D4AF37] bg-[#D4AF37] text-black' : 'border-white/30 text-white hover:border-[#D4AF37]'
            }`}
            title="Save to Wishlist"
          >
            <span className="material-symbols-outlined text-[18px]">
              {isWishlisted ? 'favorite' : 'favorite_border'}
            </span>
          </button>

          <button 
            onClick={() => onAddToCart(currentProduct)}
            className="px-4 py-2 bg-[#D4AF37] text-black font-label-caps text-xs tracking-wider font-bold rounded-sm shadow-md active:scale-95 transition-transform"
          >
            ADD TO BAG
          </button>
        </div>
      </div>
    </div>
  );
}
