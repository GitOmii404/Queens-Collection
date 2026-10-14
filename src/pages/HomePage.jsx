import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';
import InteractiveCompleteTheLook from '../components/InteractiveCompleteTheLook';

export default function HomePage({ 
  onSelectProduct, 
  onQuickView, 
  onAddToCart, 
  onToggleWishlist, 
  wishlistItems, 
  onOpenFindYourLook, 
  onOpenLookModal,
  onOpenLookDetail
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bestsellers');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const isWishlisted = (id) => wishlistItems.some(item => item.id === id);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  // High-intent product filtering for the direct sales engine
  const getFilteredProducts = () => {
    switch (activeTab) {
      case 'basics':
        return PRODUCTS.filter(p => p.tier === 'Everyday Basic').slice(0, 4);
      case 'festive':
        return PRODUCTS.filter(p => p.tier === 'Festive').slice(0, 4);
      case 'men':
        return PRODUCTS.filter(p => p.gender === 'Men').slice(0, 4);
      case 'bestsellers':
      default:
        return PRODUCTS.filter(p => p.isBestseller).slice(0, 4);
    }
  };

  const displayedProducts = getFilteredProducts();

  return (
    <div className="flex flex-col w-full bg-background text-primary">
      {/* 01 — HERO (COMPACT CINEMATIC LUXURY + IMMEDIATE SHOPPING HOOK) */}
      <section className="relative w-full min-h-[75vh] md:min-h-[85vh] -mt-[80px] sm:-mt-[96px] md:-mt-[112px] overflow-hidden flex items-center justify-center group bg-primary pt-24 pb-16 md:pb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-landscape.jpg" 
            alt="Queens Collection Homemade Ethnic Wear Campaign"
            className="w-full h-full object-cover object-center opacity-90 transform scale-100 group-hover:scale-105 transition-transform duration-[25s] ease-out" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/30 pointer-events-none" />
        </div>
        
        <SectionJharokha variant="hero" opacity={0.3} />

        <div className="relative z-30 w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] text-center animate-fade-in-up">
          <span className="font-label-caps text-[#F3E5AB] tracking-[0.25em] sm:tracking-[0.35em] text-[10px] sm:text-[11px] mb-2 sm:mb-4 block uppercase opacity-90">
            HOMEMADE ATELIER · SMALL-BATCH AUTHENTICITY
          </span>
          <h1 className="font-display-xl text-white text-3xl sm:text-5xl md:text-6xl mb-3 sm:mb-5 leading-[1.2] font-normal tracking-wide max-w-5xl mx-auto">
            HOMEMADE SAREES, KURTIS & MEN'S ETHNIC WEAR
          </h1>
          <p className="font-body-lg text-white/90 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto font-light leading-relaxed px-2">
            Tailored in our small home design studio — from pure breathable cotton everyday comfort to radiant festive handloom drapes.
          </p>
          
          {/* High-Intent Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full px-2 max-w-xl mx-auto">
            <button 
              onClick={() => navigate('/women')}
              className="px-5 sm:px-7 py-3 bg-white text-black font-label-caps tracking-[0.16em] sm:tracking-[0.2em] text-xs hover:bg-[#D4AF37] hover:text-black transition-all duration-300 font-semibold shadow-xl"
            >
              SHOP SAREES & KURTIS
            </button>
            <button 
              onClick={() => navigate('/men')}
              className="px-5 sm:px-7 py-3 bg-[#D4AF37] text-black font-label-caps tracking-[0.16em] sm:tracking-[0.2em] text-xs hover:bg-white transition-all duration-300 font-semibold shadow-xl"
            >
              MEN'S ETHNIC KURTAS
            </button>
            <button 
              onClick={() => navigate('/basics')}
              className="px-5 sm:px-7 py-3 border border-white/70 text-white font-label-caps tracking-[0.16em] sm:tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all duration-300 font-medium"
            >
              DAILY BASICS (₹999+)
            </button>
          </div>
        </div>
      </section>

      {/* 02 — SOCIAL PROOF & TRUST STRIP (IMMEDIATELY BUILDS BUYER CONFIDENCE) */}
      <div className="w-full bg-[#0F0E0D] text-[#F9F6F0] border-y border-[#D4AF37]/25 py-3.5 sm:py-4 px-4 sm:px-8 lg:px-[2.5cm] z-20 relative">
        <div className="max-w-[1840px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-6 text-center">
          <div className="flex items-center justify-center gap-2 py-1">
            <span className="text-[#D4AF37] text-sm">★</span>
            <div className="text-left">
              <span className="font-cinzel text-[11px] sm:text-xs text-white block font-semibold leading-tight">4.9/5 RATING</span>
              <span className="font-label-caps text-[8px] sm:text-[9px] text-[#A0A0A0] tracking-wider">FROM 2,800+ PATRONS</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 py-1">
            <span className="text-[#52b788] text-sm">🌿</span>
            <div className="text-left">
              <span className="font-cinzel text-[11px] sm:text-xs text-white block font-semibold leading-tight">100% PURE COTTONS</span>
              <span className="font-label-caps text-[8px] sm:text-[9px] text-[#A0A0A0] tracking-wider">MULMUL & HANDLOOMS</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 py-1">
            <span className="text-[#D4AF37] text-sm">✂️</span>
            <div className="text-left">
              <span className="font-cinzel text-[11px] sm:text-xs text-white block font-semibold leading-tight">CUSTOM BLOUSE SIZING</span>
              <span className="font-label-caps text-[8px] sm:text-[9px] text-[#A0A0A0] tracking-wider">TAILORED TO YOUR FIT</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 py-1">
            <span className="text-[#D4AF37] text-sm">🚚</span>
            <div className="text-left">
              <span className="font-cinzel text-[11px] sm:text-xs text-white block font-semibold leading-tight">FREE SHIPPING & EXCHANGE</span>
              <span className="font-label-caps text-[8px] sm:text-[9px] text-[#A0A0A0] tracking-wider">ON ORDERS OVER ₹5,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* 03 — SHOP BY CATEGORY (THE 4 PILLARS - FAST VISUAL NAVIGATION) */}
      <section className="w-full py-10 sm:py-14 bg-[#FAF7F4] border-b border-outline-variant/20 relative overflow-hidden">
        <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
            <div>
              <span className="font-label-caps text-[#8B6508] text-[9.5px] sm:text-[10px] tracking-[0.25em] uppercase block mb-1 font-semibold">
                CURATED COLLECTIONS
              </span>
              <h2 className="font-display-xl text-primary text-xl sm:text-3xl">
                Explore By Category
              </h2>
            </div>
            <span className="font-body-md text-on-surface-variant text-xs font-light">
              Small-batch designs crafted for women & men
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {/* 1. Homemade Sarees */}
            <div 
              onClick={() => navigate('/sarees')}
              className="group cursor-pointer bg-white p-2 sm:p-3 border border-outline-variant/20 hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface-container mb-2.5 sm:mb-3 relative">
                <img 
                  src="/images/womens-daily-saree.jpg" 
                  alt="Homemade Sarees" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 left-2 bg-black/80 text-[#F3E5AB] font-label-caps text-[8px] sm:text-[9px] px-2 py-0.5 tracking-widest uppercase">
                  FROM ₹1,850
                </span>
              </div>
              <h3 className="font-cinzel text-xs sm:text-base text-primary mb-0.5 group-hover:text-[#8B6508] transition-colors flex items-center justify-between">
                <span>Homemade Sarees</span>
                <span className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </h3>
              <p className="font-body-md text-on-surface-variant text-[11px] font-light line-clamp-1">
                Soft mulmul cotton, handlooms & silks
              </p>
            </div>

            {/* 2. Kurtis & Suits */}
            <div 
              onClick={() => navigate('/kurtis')}
              className="group cursor-pointer bg-white p-2 sm:p-3 border border-outline-variant/20 hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface-container mb-2.5 sm:mb-3 relative">
                <img 
                  src="/images/womens-indigo-kurti.jpg" 
                  alt="Kurtis & Suit Sets" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 left-2 bg-black/80 text-[#F3E5AB] font-label-caps text-[8px] sm:text-[9px] px-2 py-0.5 tracking-widest uppercase">
                  FROM ₹999
                </span>
              </div>
              <h3 className="font-cinzel text-xs sm:text-base text-primary mb-0.5 group-hover:text-[#8B6508] transition-colors flex items-center justify-between">
                <span>Kurtis & Sets</span>
                <span className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </h3>
              <p className="font-body-md text-on-surface-variant text-[11px] font-light line-clamp-1">
                Jaipur hand-block prints & Anarkalis
              </p>
            </div>

            {/* 3. Men's Ethnic Kurtas */}
            <div 
              onClick={() => navigate('/men')}
              className="group cursor-pointer bg-white p-2 sm:p-3 border border-outline-variant/20 hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface-container mb-2.5 sm:mb-3 relative">
                <img 
                  src="/images/mens-festive-kurta.jpg" 
                  alt="Men's Ethnic Kurtas" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 left-2 bg-black/80 text-[#F3E5AB] font-label-caps text-[8px] sm:text-[9px] px-2 py-0.5 tracking-widest uppercase">
                  FROM ₹1,299
                </span>
              </div>
              <h3 className="font-cinzel text-xs sm:text-base text-primary mb-0.5 group-hover:text-[#8B6508] transition-colors flex items-center justify-between">
                <span>Men's Kurtas</span>
                <span className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </h3>
              <p className="font-body-md text-on-surface-variant text-[11px] font-light line-clamp-1">
                Slub cotton & festive linen-cotton sets
              </p>
            </div>

            {/* 4. Everyday Basics */}
            <div 
              onClick={() => navigate('/basics')}
              className="group cursor-pointer bg-white p-2 sm:p-3 border border-outline-variant/20 hover:border-[#52b788] transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface-container mb-2.5 sm:mb-3 relative">
                <img 
                  src="/images/mens-casual-kurta.jpg" 
                  alt="Everyday Basics" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 left-2 bg-[#52b788] text-white font-label-caps text-[8px] sm:text-[9px] px-2 py-0.5 tracking-widest uppercase font-semibold">
                  UNDER ₹1,999
                </span>
              </div>
              <h3 className="font-cinzel text-xs sm:text-base text-primary mb-0.5 group-hover:text-[#52b788] transition-colors flex items-center justify-between">
                <span>Everyday Basics</span>
                <span className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </h3>
              <p className="font-body-md text-on-surface-variant text-[11px] font-light line-clamp-1">
                Ultra-breathable daily wear for women & men
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — DIRECT SALES ENGINE: TRENDING BESTSELLERS WITH ONE-CLICK BUY */}
      <section className="w-full py-12 sm:py-16 bg-[#FCF9F8] overflow-hidden relative">
        <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 sm:mb-8 gap-4">
            <div>
              <span className="font-label-caps text-[#8B6508] text-[9.5px] sm:text-[10px] tracking-[0.25em] uppercase block mb-1 font-semibold">
                MOST LOVED CREATIONS
              </span>
              <h2 className="font-headline-lg text-primary text-xl sm:text-3xl md:text-4xl">
                Trending in Our Home Atelier
              </h2>
            </div>

            {/* Conversion Tab Switcher */}
            <div className="flex overflow-x-auto no-scrollbar items-center gap-1.5 bg-[#EEE7DE] p-1 rounded-sm w-full sm:w-auto">
              <button 
                onClick={() => setActiveTab('bestsellers')}
                className={`font-label-caps text-xs px-3.5 py-2 whitespace-nowrap transition-all rounded-xs ${
                  activeTab === 'bestsellers' 
                    ? 'bg-primary text-on-primary font-bold shadow-sm' 
                    : 'text-[#666] hover:text-black'
                }`}
              >
                ★ BESTSELLERS
              </button>
              <button 
                onClick={() => setActiveTab('basics')}
                className={`font-label-caps text-xs px-3.5 py-2 whitespace-nowrap transition-all rounded-xs ${
                  activeTab === 'basics' 
                    ? 'bg-primary text-on-primary font-bold shadow-sm' 
                    : 'text-[#666] hover:text-black'
                }`}
              >
                🌿 DAILY BASICS (₹999+)
              </button>
              <button 
                onClick={() => setActiveTab('festive')}
                className={`font-label-caps text-xs px-3.5 py-2 whitespace-nowrap transition-all rounded-xs ${
                  activeTab === 'festive' 
                    ? 'bg-primary text-on-primary font-bold shadow-sm' 
                    : 'text-[#666] hover:text-black'
                }`}
              >
                ✨ FESTIVE SILKS
              </button>
              <button 
                onClick={() => setActiveTab('men')}
                className={`font-label-caps text-xs px-3.5 py-2 whitespace-nowrap transition-all rounded-xs ${
                  activeTab === 'men' 
                    ? 'bg-primary text-on-primary font-bold shadow-sm' 
                    : 'text-[#666] hover:text-black'
                }`}
              >
                👑 MEN'S ETHNIC
              </button>
            </div>
          </div>

          {/* High-Converting 4-Column Product Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {displayedProducts.map((prod) => (
              <div 
                key={prod.id}
                onClick={() => navigate(`/product/${prod.id}`)}
                className="group cursor-pointer flex flex-col bg-white border border-outline-variant/15 p-2 sm:p-3.5 hover:border-[#D4AF37]/60 hover:shadow-xl transition-all duration-300"
              >
                {/* Image & Quick Action Overlay */}
                <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden mb-2.5 sm:mb-3">
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                    <span className="font-label-caps text-[7.5px] sm:text-[8px] px-1.5 py-0.5 bg-black/80 text-[#F3E5AB] font-semibold tracking-wider uppercase">
                      ★ {prod.rating} ({prod.reviewsCount})
                    </span>
                    <span className={`font-label-caps text-[7px] sm:text-[8px] px-1.5 py-0.5 tracking-wider uppercase font-semibold ${
                      prod.tier === 'Everyday Basic' ? 'bg-[#52b788] text-white' : 'bg-[#D4AF37] text-black'
                    }`}>
                      {prod.tier}
                    </span>
                  </div>

                  {/* Wishlist Heart Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(prod);
                    }}
                    className={`absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full transition-all duration-200 z-10 ${
                      isWishlisted(prod.id) 
                        ? 'bg-primary text-on-primary' 
                        : 'bg-white/90 text-primary hover:bg-primary hover:text-on-primary'
                    }`}
                    aria-label="Wishlist"
                  >
                    <span className="material-symbols-outlined text-[15px] sm:text-[16px]">
                      {isWishlisted(prod.id) ? 'favorite' : 'favorite_border'}
                    </span>
                  </button>

                  {/* Quick View Trigger on Hover (Desktop) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(prod);
                    }}
                    className="hidden sm:block absolute inset-x-2 bottom-2 py-1.5 bg-black/75 hover:bg-black text-white font-label-caps text-[9px] tracking-widest text-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    QUICK PREVIEW
                  </button>
                </div>

                {/* Details & Quick Add */}
                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <span className="font-label-caps text-on-surface-variant text-[8.5px] sm:text-[9.5px] tracking-widest uppercase block mb-0.5">
                      {prod.subCategory}
                    </span>
                    <h3 className="font-headline-md text-primary text-xs sm:text-sm font-medium group-hover:text-[#8B6508] transition-colors line-clamp-1 mb-0.5">
                      {prod.name}
                    </h3>
                    <p className="font-body-md text-on-surface-variant text-[11px] line-clamp-1 mb-2 font-light">
                      {prod.fabric}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-outline-variant/15 pt-2 mt-auto">
                    <span className="font-price-lg text-primary text-xs sm:text-base font-semibold">
                      {prod.formattedPrice}
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(prod);
                      }}
                      className="px-2.5 sm:px-3 py-1 bg-primary text-white hover:bg-[#8B6508] font-label-caps text-[9px] sm:text-[9.5px] tracking-widest font-semibold transition-colors"
                      title="Add to Shopping Bag"
                    >
                      + ADD
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-10">
            <button 
              onClick={() => navigate('/women')}
              className="px-8 sm:px-10 py-3 bg-primary text-on-primary font-label-caps tracking-[0.2em] text-xs hover:bg-[#8B6508] transition-colors"
            >
              VIEW ALL {PRODUCTS.length} CREATIONS →
            </button>
          </div>
        </div>
      </section>

      {/* 05 — STYLING LOUNGE & AI LOOK DISCOVERY (CONSOLIDATED INTO 1 LUXURY SECTION) */}
      <section className="w-full py-12 sm:py-16 bg-[#F5EFE8] border-y border-outline-variant/20 relative overflow-hidden">
        <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Outfit Pairing (7 cols) */}
            <div className="lg:col-span-8">
              <InteractiveCompleteTheLook 
                anchorProduct={PRODUCTS[0]} 
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                onOpenLookModal={onOpenLookModal || onOpenLookDetail} 
              />
            </div>

            {/* AI Personal Stylist Invitation Card (4 cols) */}
            <div className="lg:col-span-4 bg-[#121110] text-[#F9F6F0] p-6 sm:p-8 border border-amber-500/25 rounded-sm shadow-xl flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-[24px] text-[#D4AF37]">auto_awesome</span>
                  <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase font-bold">
                    AI PERSONAL STYLIST
                  </span>
                </div>
                <h3 className="font-cinzel text-xl sm:text-2xl text-white mb-2 leading-snug">
                  Unsure What Suits Your Occasion?
                </h3>
                <p className="font-body-md text-[#C8C8C8] text-xs leading-relaxed font-light mb-6">
                  Select your occasion, preferred colors, and budget — let our styling engine curate matching sarees, kurtis, and men's kurtas for you in seconds.
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-[#D8D8D8]">
                    <span className="text-[#52b788]">✓</span>
                    <span>Daily Office & College Comfort Wear</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#D8D8D8]">
                    <span className="text-[#D4AF37]">✓</span>
                    <span>Poojas, Haldi & Family Celebrations</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#D8D8D8]">
                    <span className="text-[#D4AF37]">✓</span>
                    <span>Custom Blouse Stitching & Sizing Available</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={onOpenFindYourLook}
                className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#AA771C] text-black font-label-caps text-xs tracking-widest font-bold hover:from-white hover:to-white transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                <span>FIND YOUR LOOK NOW</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — SOCIAL PROOF & VERIFIED PATRON TESTIMONIALS (THE #1 SALES CONVERTER) */}
      <section className="w-full py-12 sm:py-16 bg-[#FAF7F4] border-b border-outline-variant/20 relative">
        <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm]">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="font-label-caps text-[#8B6508] text-[9.5px] sm:text-[10px] tracking-[0.25em] uppercase block mb-1 font-semibold">
              TRUSTED ACROSS INDIA
            </span>
            <h2 className="font-display-xl text-primary text-xl sm:text-3xl">
              Loved by Women & Men
            </h2>
            <p className="font-body-md text-on-surface-variant text-xs mt-1 font-light">
              Real stories and feedback from verified Queens Collection patrons
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* Review 1 */}
            <div className="bg-white p-5 sm:p-6 border border-outline-variant/20 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-2.5">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  <span className="font-label-caps text-[9px] text-[#52b788] ml-2 font-semibold bg-[#52b788]/15 px-1.5 py-0.2 border border-[#52b788]/30">VERIFIED BUYER</span>
                </div>
                <p className="font-body-md text-primary text-xs sm:text-sm leading-relaxed mb-4 italic font-light">
                  "The mulmul cotton saree is impossibly soft and breathable. The custom blouse stitching fit like a glove on the first try — I didn't even need a single alteration!"
                </p>
              </div>
              <div className="border-t border-outline-variant/15 pt-3">
                <span className="font-cinzel text-xs text-primary font-semibold block">Pooja Sharma</span>
                <span className="font-label-caps text-[9px] text-[#888] tracking-wider">JAIPUR · HOMEMADE MULMUL SAREE</span>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-5 sm:p-6 border border-outline-variant/20 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-2.5">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  <span className="font-label-caps text-[9px] text-[#52b788] ml-2 font-semibold bg-[#52b788]/15 px-1.5 py-0.2 border border-[#52b788]/30">VERIFIED BUYER</span>
                </div>
                <p className="font-body-md text-primary text-xs sm:text-sm leading-relaxed mb-4 italic font-light">
                  "Finding breathable men's kurtas under ₹1,500 that don't shrink is rare. The slub short kurta has deep pockets and genuine wooden buttons. Highly recommended!"
                </p>
              </div>
              <div className="border-t border-outline-variant/15 pt-3">
                <span className="font-cinzel text-xs text-primary font-semibold block">Arjun Mehta</span>
                <span className="font-label-caps text-[9px] text-[#888] tracking-wider">BANGALORE · CASUAL SLUB KURTA</span>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-5 sm:p-6 border border-outline-variant/20 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-2.5">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  <span className="font-label-caps text-[9px] text-[#52b788] ml-2 font-semibold bg-[#52b788]/15 px-1.5 py-0.2 border border-[#52b788]/30">VERIFIED BUYER</span>
                </div>
                <p className="font-body-md text-primary text-xs sm:text-sm leading-relaxed mb-4 italic font-light">
                  "Ordered 2 kurti sets for daily office wear. The natural vegetable indigo dye didn't fade, and the cotton feels luxurious on the skin. Outstanding value."
                </p>
              </div>
              <div className="border-t border-outline-variant/15 pt-3">
                <span className="font-cinzel text-xs text-primary font-semibold block">Ananya Deshmukh</span>
                <span className="font-label-caps text-[9px] text-[#888] tracking-wider">NEW DELHI · INDIGO KURTI SET</span>
              </div>
            </div>
          </div>

          {/* Sizing & WhatsApp Concierge Strip */}
          <div className="mt-8 bg-[#141312] text-[#F9F6F0] p-4 sm:p-6 border border-[#2b2b2b] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✂️</span>
              <div>
                <span className="font-cinzel text-xs sm:text-sm text-white block font-semibold">
                  Need Custom Blouse Stitching or Sizing Alterations?
                </span>
                <span className="font-body-md text-[#A0A0A0] text-xs">
                  We hand-tailor blouse sleeves, neckline depth, and kurta lengths for you in our Delhi NCR studio.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button 
                onClick={() => navigate('/custom-stitching')}
                className="flex-1 sm:flex-none px-4 py-2 bg-white text-black font-label-caps text-[10px] tracking-wider font-semibold hover:bg-[#D4AF37] transition-colors whitespace-nowrap"
              >
                CUSTOM SIZING
              </button>
              <a 
                href="https://wa.me/?text=Hello%20Queens%20Collection,%20I%20would%20like%20to%20inquire%20about%20custom%20stitching%20and%20sizing."
                target="_blank" 
                rel="noreferrer"
                className="flex-1 sm:flex-none px-4 py-2 bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] font-label-caps text-[10px] tracking-wider font-semibold hover:bg-[#25D366]/30 transition-colors whitespace-nowrap flex items-center justify-center gap-1"
              >
                <span>💬</span>
                <span>WHATSAPP HELP</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — VIP ATELIER CLUB & FIRST-ORDER INCENTIVE (CLOSES THE SALE) */}
      <section className="w-full py-10 sm:py-14 bg-[#100F0E] text-[#F9F6F0] text-center border-t border-[#222222]">
        <div className="max-w-xl mx-auto px-4 sm:px-margin-mobile">
          <span className="text-[#D4AF37] text-xl mb-1 block">👑</span>
          <span className="font-label-caps text-[#D4AF37] text-[9.5px] tracking-[0.25em] uppercase block mb-1 font-semibold">
            QUEENS ATELIER CIRCLE
          </span>
          <h3 className="font-cinzel text-lg sm:text-2xl text-white mb-2">
            Enjoy ₹250 Off Your First Order
          </h3>
          <p className="font-body-md text-[#A0A0A0] text-xs mb-5">
            Use code <span className="text-[#D4AF37] font-mono font-bold bg-[#D4AF37]/15 px-1.5 py-0.5 border border-[#D4AF37]/30">WELCOME250</span> at checkout. Subscribe to receive early notice of new handmade saree drops & limited cotton batches.
          </p>

          {newsletterSubscribed ? (
            <div className="p-3 bg-[#52b788]/20 border border-[#52b788]/40 text-[#52b788] font-label-caps text-xs tracking-widest">
              ✨ Coupon WELCOME250 is active! Welcome to the Queens family.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input 
                type="email" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address" 
                required
                className="flex-1 px-3.5 py-2.5 bg-[#1C1B1A] border border-white/20 text-white text-xs focus:outline-none focus:border-[#D4AF37] rounded-sm"
              />
              <button 
                type="submit"
                className="px-6 py-2.5 bg-[#D4AF37] text-black font-label-caps text-xs tracking-widest font-semibold hover:bg-white transition-colors rounded-sm"
              >
                CLAIM ₹250
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
