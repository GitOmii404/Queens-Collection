import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-[#080808] text-[#F9F6F0] border-t border-[#1C1C1C] pt-12 sm:pt-20 pb-24 md:pb-12">
      <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm]">
        {/* Brand Lockup */}
        <div className="flex flex-col items-center mb-8 sm:mb-14 text-center group">
          <Link to="/" className="flex flex-col items-center">
            <span className="text-[#D4AF37] text-2xl mb-1.5 sm:mb-2 group-hover:scale-110 transition-transform">👑</span>
            <h2 className="font-cinzel text-xl sm:text-2xl md:text-3xl tracking-[0.25em] font-medium text-white mb-1">
              QUEENS COLLECTION
            </h2>
            <span className="font-label-caps text-[#D4AF37] text-[8.5px] sm:text-[9px] tracking-[0.3em] sm:tracking-[0.38em] uppercase max-w-sm sm:max-w-none text-center">
              HOMEMADE SAREES, KURTIS & MEN'S ETHNIC WEAR · HANDMADE WITH CARE
            </span>
          </Link>
          <div className="w-16 h-px bg-[#D4AF37]/40 mt-3 sm:mt-4"></div>
        </div>

        {/* 4-Column Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 border-t border-[#1A1A1A] pt-8 sm:pt-14">
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <h4 className="font-label-caps text-[#D4AF37] text-[11px] sm:text-xs tracking-[0.2em] mb-1 sm:mb-2 uppercase font-semibold">SHOP WOMEN</h4>
            <Link to="/women" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">All Women's Collection</Link>
            <Link to="/sarees" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Homemade Sarees</Link>
            <Link to="/kurtis" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Hand-Block Daily Kurtis</Link>
            <Link to="/kurtis" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Festive Anarkali Suits</Link>
            <Link to="/basics" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Everyday Basics (Under ₹1,999)</Link>
          </div>

          <div className="flex flex-col gap-2 sm:gap-2.5">
            <h4 className="font-label-caps text-[#D4AF37] text-[11px] sm:text-xs tracking-[0.2em] mb-1 sm:mb-2 uppercase font-semibold">SHOP MEN</h4>
            <Link to="/men" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">All Men's Ethnic Studio</Link>
            <Link to="/men" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Casual Slub Short Kurtas</Link>
            <Link to="/men" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Festive Cotton-Linen Kurtas</Link>
            <Link to="/men" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Silk Blend Kurta & Churidar Sets</Link>
            <Link to="/basics" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Daily Casuals Under ₹1,499</Link>
          </div>

          <div className="flex flex-col gap-2 sm:gap-2.5">
            <h4 className="font-label-caps text-[#D4AF37] text-[11px] sm:text-xs tracking-[0.2em] mb-1 sm:mb-2 uppercase font-semibold">OUR ATELIER & CARE</h4>
            <Link to="/journal" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Home Studio Story</Link>
            <Link to="/custom-stitching" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Custom Sizing & Tailoring</Link>
            <Link to="/track-order" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Track Order & 7-Day Exchange</Link>
            <Link to="/account" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Patron Account & Measurements</Link>
            <Link to="/policies/shipping" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">Shipping & Return Policies</Link>
            <Link to="/faq" className="text-left font-body-md text-[#A0A0A0] hover:text-[#F9F6F0] text-xs transition-colors">FAQs & Care Guide</Link>
          </div>

          <div className="flex flex-col gap-2 sm:gap-2.5">
            <h4 className="font-label-caps text-[#D4AF37] text-[11px] sm:text-xs tracking-[0.2em] mb-1 sm:mb-2 uppercase font-semibold">CONNECT WITH US</h4>
            <p className="font-body-md text-[#A0A0A0] text-xs leading-relaxed">
              Small-batch home design studio based in Delhi NCR, shipping lovingly across India.
            </p>
            <p className="font-body-md text-[#A0A0A0] text-xs leading-relaxed">
              orders@queenscollection.in
            </p>
            <a 
              href="https://wa.me/?text=Hello%20Queens%20Collection,%20I%20have%20an%20inquiry%20about%20your%20homemade%20ethnic%20wear." 
              target="_blank" 
              rel="noreferrer"
              className="font-body-md text-[#D4AF37] hover:underline text-xs tracking-wider inline-flex items-center gap-1 mt-1"
            >
              <span>💬 WhatsApp Atelier Help</span>
            </a>
          </div>
        </div>

        {/* Legal Footer */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-[#181818] flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-center md:text-left text-[#888888]">
          <p className="font-label-caps text-[9px] sm:text-[9.5px] tracking-widest">© 2024 QUEENS COLLECTION HOME DESIGN ATELIER. HANDMADE WITH CARE.</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
            <span className="font-label-caps text-[9px] sm:text-[9.5px]">ALL SIZES (XS TO 3XL)</span>
            <span className="font-label-caps text-[9px] sm:text-[9.5px]">CUSTOM STITCHING</span>
            <span className="font-label-caps text-[9px] sm:text-[9.5px]">EASY 7-DAY EXCHANGE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
