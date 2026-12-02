import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShopify } from '../context/ShopifyContext';
import { CURRENCIES } from '../utils/catalogHelpers';

export default function Header({ 
  cartCount, 
  wishlistCount, 
  onOpenCart, 
  onOpenWishlist, 
  onOpenSearch,
  onOpenFindYourLook,
  atmosphereEnabled,
  onToggleAtmosphere
}) {
  const location = useLocation();
  const { currency, setCurrency, customerSession } = useShopify();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  };

  // Auto close menus and reset scroll lock on route change
  useEffect(() => {
    closeMenus();
    document.body.style.overflow = '';
  }, [location.pathname]);

  const isHeroOverlay = location.pathname === '/' && !isScrolled;
  const headerBgClass = isHeroOverlay
    ? 'bg-gradient-to-b from-black/90 via-black/50 to-transparent text-white border-white/10'
    : 'bg-[#FCF9F8]/95 backdrop-blur-md text-[#1c1b1b] border-amber-900/10 shadow-sm';

  const linkColorClass = (path) => {
    const isActive = location.pathname === path;
    if (isActive) return 'text-[#D4AF37] font-semibold border-b border-[#D4AF37]';
    return isHeroOverlay 
      ? 'text-white/85 hover:text-[#D4AF37]' 
      : 'text-[#333333] hover:text-[#AA771C]';
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${headerBgClass}`}>
      {/* Top Homemade Boutique Announcement Strip — Infinite Left-to-Right Gliding Marquee */}
      <div className="bg-[#0C0B0A] text-[#F3E5AB] py-1.5 sm:py-2 w-full overflow-hidden border-b border-amber-500/20 ticker-mask select-none">
        <div className="animate-ticker-ltr flex items-center whitespace-nowrap">
          {/* Loop Group 1 */}
          <div className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 font-label-caps text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em]">
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#FCF9F8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
              HANDMADE SAREES, KURTIS & MEN'S ETHNIC KURTAS · DAILY BASICS TO FESTIVE CELEBRATIONS
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#F3E5AB]">
              <span className="text-[#D4AF37]">👑</span>
              HOMEMADE ATELIER · PURE BREATHABLE COTTONS & MULMUL
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#FCF9F8]">
              <span className="text-[#52b788]">✂️</span>
              CUSTOM BLOUSE STITCHING & SIZING ALTERATIONS AVAILABLE
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#F3E5AB]">
              <span className="text-[#D4AF37]">🚚</span>
              COMPLIMENTARY SHIPPING ACROSS INDIA OVER ₹5,000
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#FCF9F8]">
              <span className="text-[#D4AF37]">✨</span>
              EVERYDAY COTTON ESSENTIALS STARTING FROM ₹999
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#F3E5AB]">
              <span>💬</span>
              DIRECT WHATSAPP ATELIER SUPPORT · PERSONALIZED SERVICE
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
          </div>

          {/* Loop Group 2 (Identical twin for seamless infinite loop) */}
          <div className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 font-label-caps text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em]" aria-hidden="true">
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#FCF9F8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
              HANDMADE SAREES, KURTIS & MEN'S ETHNIC KURTAS · DAILY BASICS TO FESTIVE CELEBRATIONS
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#F3E5AB]">
              <span className="text-[#D4AF37]">👑</span>
              HOMEMADE ATELIER · PURE BREATHABLE COTTONS & MULMUL
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#FCF9F8]">
              <span className="text-[#52b788]">✂️</span>
              CUSTOM BLOUSE STITCHING & SIZING ALTERATIONS AVAILABLE
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#F3E5AB]">
              <span className="text-[#D4AF37]">🚚</span>
              COMPLIMENTARY SHIPPING ACROSS INDIA OVER ₹5,000
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#FCF9F8]">
              <span className="text-[#D4AF37]">✨</span>
              EVERYDAY COTTON ESSENTIALS STARTING FROM ₹999
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#F3E5AB]">
              <span>💬</span>
              DIRECT WHATSAPP ATELIER SUPPORT · PERSONALIZED SERVICE
            </span>
            <span className="text-[#D4AF37]/50">✦</span>
          </div>
        </div>
      </div>

      {/* Main Header Container - 3-Track Grid guaranteeing mathematical centering and physical zero-overlap */}
      <div className="max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-[2.5cm] header-nav-grid h-16 md:h-20 gap-3 sm:gap-6 relative">
        {/* Column 1: Mobile Menu Hamburger Button OR Desktop Left Nav */}
        <div className="flex items-center justify-start min-w-0">
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className={`p-2 -ml-1 transition-colors lg:hidden ${isHeroOverlay ? 'text-white hover:text-[#D4AF37]' : 'text-[#333] hover:text-[#AA771C]'}`}
            aria-label="Open Navigation Menu"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>

          {/* Left Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6 whitespace-nowrap">
            {/* WOMEN */}
            <div 
              className="relative group h-full flex items-center" 
              onMouseEnter={() => setActiveMegaMenu('women')} 
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <Link 
                to="/women" 
                onClick={closeMenus}
                className={`font-label-caps tracking-[0.18em] xl:tracking-[0.2em] text-xs transition-colors py-2 flex items-center gap-1 ${linkColorClass('/women')}`}
              >
                WOMEN
                <span className="material-symbols-outlined text-[14px] opacity-60 group-hover:rotate-180 transition-transform">expand_more</span>
              </Link>

              {activeMegaMenu === 'women' && (
                <div className="absolute top-full left-0 w-[720px] bg-[#FAF8F5] text-[#1c1b1b] border border-amber-900/15 shadow-2xl p-7 z-50 animate-fade-in-up">
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] mb-3 border-b border-amber-900/15 pb-1 uppercase font-semibold">
                        HOMEMADE SAREES
                      </h4>
                      <ul className="space-y-2">
                        <li><Link to="/sarees?sub=mulmul" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Soft Mulmul Cotton Sarees</Link></li>
                        <li><Link to="/sarees?sub=mulmul" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Everyday Handloom Drapes</Link></li>
                        <li><Link to="/sarees?sub=chanderi" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Chanderi Silk & Zari Borders</Link></li>
                        <li><Link to="/sarees?sub=banarasi" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Festive Banarasi Silks</Link></li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] mb-3 border-b border-amber-900/15 pb-1 uppercase font-semibold">
                        KURTIS & SUITS
                      </h4>
                      <ul className="space-y-2">
                        <li><Link to="/kurtis?sub=daily" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Jaipur Hand-Block Kurtis</Link></li>
                        <li><Link to="/kurtis?sub=daily" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Everyday Pure Cotton Sets</Link></li>
                        <li><Link to="/kurtis?sub=anarkali" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Festive Anarkali Suits</Link></li>
                        <li><Link to="/custom-stitching" onClick={closeMenus} className="font-body-md text-[#D4AF37] font-medium hover:text-black text-xs transition-colors block">Custom Blouse Tailoring</Link></li>
                      </ul>
                    </div>

                    <div className="bg-[#121110] p-5 text-center flex flex-col justify-center items-center border border-amber-500/20 text-white">
                      <span className="font-label-caps text-[#D4AF37] text-[9px] tracking-widest mb-1 block uppercase">HOME ATELIER SPECIAL</span>
                      <p className="font-cinzel text-base mb-2 text-white">Hand-Block Indigo Set</p>
                      <span className="text-[#D4AF37] text-xs font-semibold mb-3">₹ 1,499</span>
                      <Link to="/kurtis" onClick={closeMenus} className="font-label-caps text-[#D4AF37] text-[9px] tracking-widest border-b border-[#D4AF37] pb-0.5 hover:text-white hover:border-white transition-colors">
                        EXPLORE KURTIS
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* MEN */}
            <div 
              className="relative group h-full flex items-center" 
              onMouseEnter={() => setActiveMegaMenu('men')} 
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <Link 
                to="/men" 
                onClick={closeMenus}
                className={`font-label-caps tracking-[0.18em] xl:tracking-[0.2em] text-xs transition-colors py-2 flex items-center gap-1 ${linkColorClass('/men')}`}
              >
                MEN
                <span className="material-symbols-outlined text-[14px] opacity-60 group-hover:rotate-180 transition-transform">expand_more</span>
              </Link>

              {activeMegaMenu === 'men' && (
                <div className="absolute top-full left-0 w-[640px] bg-[#FAF8F5] text-[#1c1b1b] border border-amber-900/15 shadow-2xl p-7 z-50 animate-fade-in-up">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] mb-3 border-b border-amber-900/15 pb-1 uppercase font-semibold">
                        MEN'S ETHNIC STUDIO
                      </h4>
                      <ul className="space-y-2">
                        <li><Link to="/men?sub=casual" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Everyday Slub Short Kurtas</Link></li>
                        <li><Link to="/men?sub=festive" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Festive Cotton-Linen Kurtas</Link></li>
                        <li><Link to="/men?sub=sets" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Kurta & Churidar Sets</Link></li>
                        <li><Link to="/men?sub=festive" onClick={closeMenus} className="font-body-md text-[#555] hover:text-black text-xs transition-colors block">Handcrafted Bundis & Nehru Jackets</Link></li>
                        <li><Link to="/basics?sub=men" onClick={closeMenus} className="font-body-md text-[#8B6508] font-medium hover:text-black text-xs transition-colors block">Casual Kurtas Under ₹1,499</Link></li>
                      </ul>
                    </div>

                    <div className="bg-[#121110] p-5 text-center text-[#F9F6F0] flex flex-col justify-center items-center border border-amber-500/20">
                      <span className="font-label-caps text-[#D4AF37] text-[9px] tracking-widest mb-1 block uppercase">MEN'S HIGHLIGHT</span>
                      <h4 className="font-cinzel text-base mb-1">Textured Linen Kurta</h4>
                      <span className="text-[#D4AF37] text-xs font-semibold mb-3">₹ 2,450</span>
                      <Link to="/men" onClick={closeMenus} className="font-label-caps text-[#D4AF37] text-[9px] tracking-widest border-b border-[#D4AF37] pb-0.5 hover:text-white hover:border-white transition-colors">
                        VIEW MEN'S EDIT
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* SAREES */}
            <Link 
              to="/sarees" 
              onClick={closeMenus}
              className={`font-label-caps tracking-[0.18em] xl:tracking-[0.2em] text-xs transition-colors py-2 ${linkColorClass('/sarees')}`}
            >
              SAREES
            </Link>

            {/* KURTIS */}
            <Link 
              to="/kurtis" 
              onClick={closeMenus}
              className={`font-label-caps tracking-[0.18em] xl:tracking-[0.2em] text-xs transition-colors py-2 ${linkColorClass('/kurtis')}`}
            >
              KURTIS
            </Link>

            {/* EVERYDAY BASICS */}
            <Link 
              to="/basics" 
              onClick={closeMenus}
              className={`font-label-caps tracking-[0.16em] xl:tracking-[0.2em] text-xs transition-colors py-2 flex items-center gap-1.5 ${linkColorClass('/basics')}`}
            >
              <span>EVERYDAY BASICS</span>
              <span className="text-[9px] px-1.5 py-0.2 bg-[#52b788]/20 text-[#52b788] font-mono border border-[#52b788]/40">₹999+</span>
            </Link>
          </nav>
        </div>

        {/* Column 2: Brand Centerpiece — Centered in Normal Flow via 3-Track Grid (No Overlap Possible) */}
        <div className="flex justify-center items-center px-4 text-center shrink-0">
          <Link to="/" onClick={closeMenus} className="flex flex-col items-center group py-1 text-center select-none">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[#D4AF37] text-sm sm:text-base group-hover:scale-110 transition-transform">👑</span>
              <span className="font-cinzel text-base sm:text-lg md:text-xl xl:text-2xl tracking-[0.16em] sm:tracking-[0.22em] font-medium leading-none whitespace-nowrap">
                QUEENS COLLECTION
              </span>
            </div>
            <span className="font-label-caps text-[7px] sm:text-[8px] tracking-[0.2em] sm:tracking-[0.28em] text-[#D4AF37] opacity-90 block whitespace-nowrap">
              HOMEMADE SAREES, KURTIS & MEN'S ETHNIC
            </span>
          </Link>
        </div>

        {/* Column 3: Right Navigation & Utility Actions */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 xl:gap-4 min-w-0">
          {/* FESTIVE */}
          <Link 
            to="/festive" 
            onClick={closeMenus}
            className={`hidden lg:inline-block font-label-caps tracking-[0.18em] text-xs transition-colors py-2 whitespace-nowrap ${linkColorClass('/festive')}`}
          >
            FESTIVE
          </Link>

          {/* Currency Switcher */}
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Currency selector"
            className={`hidden xl:block bg-transparent font-label-caps text-[10px] tracking-wider outline-none cursor-pointer border px-1.5 py-1 ${
              isHeroOverlay ? 'border-white/30 text-white' : 'border-outline-variant/40 text-primary'
            }`}
          >
            {Object.values(CURRENCIES).map((c) => (
              <option key={c.code} value={c.code} className="text-black bg-white">
                {c.code} {c.symbol}
              </option>
            ))}
          </select>

          {/* AI Stylist Button */}
          <button 
            onClick={onOpenFindYourLook} 
            className="hidden sm:flex items-center gap-1.5 font-label-caps text-[10px] xl:text-[10.5px] px-2.5 xl:px-3.5 py-1.5 tracking-widest transition-all duration-300 border border-[#D4AF37]/60 bg-gradient-to-r from-[#D4AF37]/15 to-[#B38728]/25 hover:from-[#D4AF37] hover:to-[#B38728] text-inherit hover:text-black shadow-sm group whitespace-nowrap"
            title="Start Personal Styling Curation for Women & Men"
          >
            <span className="material-symbols-outlined text-[14px] xl:text-[15px] text-[#D4AF37] group-hover:text-black">auto_awesome</span>
            <span className="font-semibold tracking-[0.12em] xl:tracking-[0.15em]">FIND YOUR LOOK</span>
          </button>

          {/* Search Icon */}
          <button 
            onClick={onOpenSearch} 
            className={`p-1.5 sm:p-2 transition-colors ${isHeroOverlay ? 'text-white/90 hover:text-[#D4AF37]' : 'text-[#333] hover:text-[#AA771C]'}`}
            title="Search Sarees, Kurtis & Men's Kurtas"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[22px]">search</span>
          </button>

          {/* Account Icon */}
          <Link
            to="/account"
            onClick={closeMenus}
            className={`hidden sm:flex p-1.5 sm:p-2 transition-colors items-center gap-1 ${isHeroOverlay ? 'text-white/90 hover:text-[#D4AF37]' : 'text-[#333] hover:text-[#AA771C]'}`}
            title={customerSession.isLoggedIn ? customerSession.name : 'Patron Account'}
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[22px]">person</span>
          </Link>

          {/* Wishlist */}
          <button 
            onClick={onOpenWishlist} 
            className={`relative p-1.5 sm:p-2 transition-colors ${isHeroOverlay ? 'text-white/90 hover:text-[#D4AF37]' : 'text-[#333] hover:text-[#AA771C]'}`}
            title="Wishlist"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[22px]">favorite_border</span>
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 bg-[#D4AF37] text-black text-[8.5px] w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center font-bold shadow-md">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart */}
          <button 
            onClick={onOpenCart} 
            className={`relative p-1.5 sm:p-2 transition-colors ${isHeroOverlay ? 'text-white/90 hover:text-[#D4AF37]' : 'text-[#333] hover:text-[#AA771C]'}`}
            title="Shopping Bag"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[22px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 bg-[#D4AF37] text-black text-[8.5px] w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center font-bold shadow-md">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-in Drawer with Backdrop */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            onClick={closeMenus}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
          />

          {/* Side Drawer */}
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm bg-[#0D0C0B] text-[#FCF9F8] border-r border-[#D4AF37]/30 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              {/* Header inside Drawer */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-[#D4AF37] text-lg">👑</span>
                  <span className="font-cinzel text-base tracking-[0.2em] font-medium text-white">
                    QUEENS COLLECTION
                  </span>
                </div>
                <button 
                  onClick={closeMenus}
                  className="p-1.5 text-white/70 hover:text-[#D4AF37] transition-colors"
                  aria-label="Close menu"
                >
                  <span className="material-symbols-outlined text-[24px]">close</span>
                </button>
              </div>

              {/* AI Stylist Banner inside Drawer */}
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFindYourLook();
                }} 
                className="w-full text-center font-label-caps text-black py-3 px-4 bg-gradient-to-r from-[#FBF5B7] via-[#D4AF37] to-[#AA771C] text-xs flex items-center justify-center gap-2 tracking-[0.2em] font-bold shadow-lg mb-6 rounded-sm active:scale-98 transition-transform"
              >
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                FIND YOUR LOOK (AI STYLIST)
              </button>

              {/* Categorised Navigation Links */}
              <nav className="flex flex-col gap-1 text-sm font-label-caps tracking-[0.16em]">
                <Link 
                  to="/" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-white/90 hover:text-[#D4AF37]"
                >
                  <span>HOME</span>
                  <span className="material-symbols-outlined text-[16px] text-[#A0A0A0]">chevron_right</span>
                </Link>

                <Link 
                  to="/women" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-[#D4AF37] font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <span>WOMEN'S ATELIER</span>
                    <span className="text-[9px] px-1.5 py-0.2 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">ALL</span>
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-[#D4AF37]">chevron_right</span>
                </Link>

                <div className="pl-4 pb-2 pt-1 flex flex-col gap-2 border-b border-white/10">
                  <Link to="/sarees" onClick={closeMenus} className="text-xs text-white/75 hover:text-[#D4AF37] py-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                    Homemade Sarees
                  </Link>
                  <Link to="/kurtis" onClick={closeMenus} className="text-xs text-white/75 hover:text-[#D4AF37] py-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                    Kurtis & Suit Sets
                  </Link>
                </div>

                <Link 
                  to="/men" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-[#D4AF37] font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <span>MEN'S ETHNIC STUDIO</span>
                    <span className="text-[9px] px-1.5 py-0.2 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">NEW</span>
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-[#D4AF37]">chevron_right</span>
                </Link>

                <Link 
                  to="/basics" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-white/90 hover:text-[#52b788]"
                >
                  <span className="flex items-center gap-2">
                    <span>EVERYDAY BASICS</span>
                    <span className="text-[9px] px-1.5 py-0.2 bg-[#52b788]/20 text-[#52b788] border border-[#52b788]/40">₹999+</span>
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-[#A0A0A0]">chevron_right</span>
                </Link>

                <Link 
                  to="/festive" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-white/90 hover:text-[#D4AF37]"
                >
                  <span>FESTIVE CELEBRATIONS</span>
                  <span className="material-symbols-outlined text-[16px] text-[#A0A0A0]">chevron_right</span>
                </Link>

                <Link 
                  to="/custom-stitching" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-white/90 hover:text-[#D4AF37]"
                >
                  <span>CUSTOM SIZING & TAILORING</span>
                  <span className="material-symbols-outlined text-[16px] text-[#A0A0A0]">chevron_right</span>
                </Link>

                <Link 
                  to="/journal" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-white/90 hover:text-[#D4AF37]"
                >
                  <span>OUR HOME ATELIER STORY</span>
                  <span className="material-symbols-outlined text-[16px] text-[#A0A0A0]">chevron_right</span>
                </Link>

                <Link 
                  to="/track-order" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 border-b border-white/10 text-white/90 hover:text-[#D4AF37]"
                >
                  <span>TRACK ORDER & EXCHANGES</span>
                  <span className="material-symbols-outlined text-[16px] text-[#A0A0A0]">chevron_right</span>
                </Link>

                <Link 
                  to="/account" 
                  onClick={closeMenus} 
                  className="flex items-center justify-between py-3 text-white/90 hover:text-[#D4AF37]"
                >
                  <span>PATRON ACCOUNT & SIZES</span>
                  <span className="material-symbols-outlined text-[16px] text-[#A0A0A0]">chevron_right</span>
                </Link>
              </nav>
            </div>

            {/* Bottom Help Strip in Drawer */}
            <div className="pt-6 border-t border-white/10 mt-6">
              <a 
                href="https://wa.me/?text=Hello%20Queens%20Collection,%20I%20have%20an%20inquiry%20about%20your%20homemade%20ethnic%20wear." 
                target="_blank" 
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-label-caps tracking-wider flex items-center justify-center gap-2 rounded-sm hover:bg-[#25D366]/30 transition-colors"
              >
                <span>💬</span>
                <span>WHATSAPP ATELIER HELP</span>
              </a>
              <p className="text-[10px] text-[#888888] text-center mt-3 font-label-caps tracking-widest">
                HOMEMADE WITH CARE · DELHI NCR
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
