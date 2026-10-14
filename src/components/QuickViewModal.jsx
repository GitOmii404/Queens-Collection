import React, { useState } from 'react';

export default function QuickViewModal({ product, onClose, onAddToCart, onToggleWishlist, isWishlisted, onFullDetails }) {
  const [selectedBlouse, setSelectedBlouse] = useState('UNSTITCHED');

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#FCF9F8] text-primary max-w-3xl w-full border border-outline-variant/30 shadow-2xl relative flex flex-col md:flex-row overflow-hidden max-h-[90vh] overflow-y-auto animate-fade-in-up">
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-3 right-3 z-20 w-8 h-8 sm:w-9 sm:h-9 bg-background/80 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined text-[18px] sm:text-[20px]">close</span>
        </button>

        {/* Product Image */}
        <div className="w-full md:w-1/2 aspect-[4/3] sm:aspect-[3/4] bg-surface-container overflow-hidden relative flex-none">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Product Details */}
        <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col justify-between">
          <div>
            <span className="font-label-caps text-on-surface-variant text-[9px] sm:text-[10px] tracking-[0.2em] block mb-1.5 uppercase">
              {product.fabric || product.craft || product.category}
            </span>
            <h2 className="font-headline-md text-primary text-lg sm:text-xl md:text-2xl mb-1.5 sm:mb-2 leading-snug">
              {product.name}
            </h2>
            <p className="font-price-lg text-primary text-base sm:text-lg mb-3 sm:mb-4 font-semibold">
              ₹{product.price.toLocaleString()}
            </p>
            <p className="font-body-md text-on-surface-variant text-xs leading-relaxed mb-4 sm:mb-6 font-light line-clamp-3">
              {product.description}
            </p>

            {/* Optional Colour Swatch Indicator */}
            {product.colourHex && (
              <div className="mb-5 flex items-center gap-3">
                <span className="font-label-caps text-primary text-[10px] tracking-widest uppercase">COLOUR:</span>
                <div 
                  className="w-5 h-5 rounded-full border border-primary/30 shadow-inner" 
                  style={{ backgroundColor: product.colourHex }}
                />
                <span className="font-body-md text-xs text-on-surface-variant capitalize">{product.colour || 'Heritage Shade'}</span>
              </div>
            )}

            {/* Blouse Selection for Sarees */}
            {product.category === 'Sarees' && (
              <div className="mb-6">
                <span className="font-label-caps text-primary text-[10px] tracking-widest block mb-2 uppercase">BLOUSE SELECTION</span>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setSelectedBlouse('UNSTITCHED')}
                    className={`py-2 px-3 font-label-caps text-[10px] tracking-widest border transition-colors ${
                      selectedBlouse === 'UNSTITCHED' ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant/40 text-on-surface-variant'
                    }`}
                  >
                    UNSTITCHED
                  </button>
                  <button 
                    onClick={() => setSelectedBlouse('STITCHED')}
                    className={`py-2 px-3 font-label-caps text-[10px] tracking-widest border transition-colors ${
                      selectedBlouse === 'STITCHED' ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant/40 text-on-surface-variant'
                    }`}
                  >
                    STITCHED TO FIT
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant/20">
            <button 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full py-3.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest hover:bg-surface-tint transition-colors"
            >
              ADD TO BAG
            </button>

            <div className="flex gap-2">
              <button 
                onClick={() => onToggleWishlist(product)}
                className={`flex-1 py-3 border border-primary font-label-caps text-[10px] tracking-widest flex items-center justify-center gap-2 transition-colors ${
                  isWishlisted ? 'bg-primary text-on-primary' : 'text-primary hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isWishlisted ? 'favorite' : 'favorite_border'}
                </span>
                {isWishlisted ? 'WISHLISTED' : 'SAVE TO WISHLIST'}
              </button>

              <button 
                onClick={() => {
                  onFullDetails(product);
                  onClose();
                }}
                className="px-4 py-3 border border-outline-variant text-on-surface-variant font-label-caps text-[10px] tracking-widest hover:text-primary hover:border-primary transition-colors"
              >
                VIEW FULL PRODUCT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
