import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function MobileBottomNav({ 
  onOpenFindYourLook, 
  onOpenCart, 
  onOpenWishlist, 
  cartCount = 0, 
  wishlistCount = 0 
}) {
  const location = useLocation();

  if (location.pathname.startsWith('/product/')) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <nav 
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0C0B0A]/95 backdrop-blur-lg border-t border-[#D4AF37]/25 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] flex items-center justify-around safe-bottom"
    >
      {/* 1. Home */}
      <Link 
        to="/" 
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-sm transition-colors ${
          isActive('/') ? 'text-[#D4AF37]' : 'text-[#A0A0A0] hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-[20px] leading-none mb-0.5">home</span>
        <span className="font-label-caps text-[9px] tracking-wider uppercase">Home</span>
      </Link>

      {/* 2. Women */}
      <Link 
        to="/women" 
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-sm transition-colors ${
          isActive('/women') || isActive('/sarees') || isActive('/kurtis') ? 'text-[#D4AF37]' : 'text-[#A0A0A0] hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-[20px] leading-none mb-0.5">styler</span>
        <span className="font-label-caps text-[9px] tracking-wider uppercase">Women</span>
      </Link>

      {/* 3. AI Stylist (Center Highlight Pill) */}
      <button 
        onClick={onOpenFindYourLook}
        className="flex flex-col items-center justify-center py-1 px-3 -mt-3.5 bg-gradient-to-t from-[#B38728] via-[#D4AF37] to-[#FBF5B7] text-black rounded-full shadow-[0_2px_12px_rgba(212,175,55,0.4)] border border-[#FFF1D0] group active:scale-95 transition-transform"
        title="AI Stylist"
      >
        <span className="material-symbols-outlined text-[19px] leading-none font-bold">auto_awesome</span>
        <span className="font-label-caps text-[7.5px] font-bold tracking-widest uppercase mt-0.5">Stylist</span>
      </button>

      {/* 4. Men */}
      <Link 
        to="/men" 
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-sm transition-colors ${
          isActive('/men') ? 'text-[#D4AF37]' : 'text-[#A0A0A0] hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-[20px] leading-none mb-0.5">person</span>
        <span className="font-label-caps text-[9px] tracking-wider uppercase">Men</span>
      </Link>

      {/* 5. Wishlist */}
      <button 
        onClick={onOpenWishlist}
        className="relative flex flex-col items-center justify-center py-1 px-2.5 text-[#A0A0A0] hover:text-white transition-colors"
      >
        <span className="material-symbols-outlined text-[20px] leading-none mb-0.5">favorite_border</span>
        <span className="font-label-caps text-[9px] tracking-wider uppercase">Saved</span>
        {wishlistCount > 0 && (
          <span className="absolute top-0 right-1 bg-[#D4AF37] text-black font-bold text-[8.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-md">
            {wishlistCount}
          </span>
        )}
      </button>

      {/* 6. Shopping Bag */}
      <button 
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center py-1 px-2.5 text-[#A0A0A0] hover:text-white transition-colors"
      >
        <span className="material-symbols-outlined text-[20px] leading-none mb-0.5">shopping_bag</span>
        <span className="font-label-caps text-[9px] tracking-wider uppercase">Bag</span>
        {cartCount > 0 && (
          <span className="absolute top-0 right-1 bg-[#D4AF37] text-black font-bold text-[8.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-md">
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
}
