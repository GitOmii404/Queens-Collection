import React, { useState, useEffect } from 'react';
import { useShopify } from '../context/ShopifyContext';
import { BLOUSE_STITCHING_FEE, getProductSizes } from '../utils/catalogHelpers';

export default function QuickViewModal({ product, onClose, onAddToCart, onToggleWishlist, isWishlisted, onFullDetails }) {
  const { formatPrice } = useShopify();
  const [selectedBlouse, setSelectedBlouse] = useState('UNSTITCHED');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (product) {
      const sizes = getProductSizes(product);
      setSelectedSize(sizes[1]?.label || sizes[0]?.label || 'M');
      setSelectedBlouse('UNSTITCHED');
      setSelectedColor(product.colour || '');
    }
  }, [product?.id]);

  if (!product) return null;

  const isApparel = product.category === 'Kurtis & Suits' || product.category === "Men's Ethnic";
  const isSaree = product.category === 'Sarees';
  const sizes = isApparel ? getProductSizes(product) : [];
  const livePrice = product.price + (isSaree && selectedBlouse === 'STITCHED' ? BLOUSE_STITCHING_FEE : 0);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#FCF9F8] text-primary max-w-3xl w-full border border-outline-variant/30 shadow-2xl relative flex flex-col md:flex-row overflow-hidden max-h-[90vh] overflow-y-auto animate-fade-in-up">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-8 h-8 sm:w-9 sm:h-9 bg-background/80 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined text-[18px] sm:text-[20px]">close</span>
        </button>

        <div className="w-full md:w-1/2 aspect-[4/3] sm:aspect-[3/4] bg-surface-container overflow-hidden relative flex-none">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col justify-between">
          <div>
            <span className="font-label-caps text-on-surface-variant text-[9px] sm:text-[10px] tracking-[0.2em] block mb-1.5 uppercase">
              {product.fabric || product.craft || product.category}
            </span>
            <h2 className="font-headline-md text-primary text-lg sm:text-xl md:text-2xl mb-1.5 sm:mb-2 leading-snug">
              {product.name}
            </h2>
            <p className="font-price-lg text-primary text-base sm:text-lg mb-3 sm:mb-4 font-semibold">
              {formatPrice(livePrice)}
            </p>
            <p className="font-body-md text-on-surface-variant text-xs leading-relaxed mb-4 sm:mb-5 font-light line-clamp-3">
              {product.description}
            </p>

            {Array.isArray(product.availableColors) && product.availableColors.length > 1 ? (
              <div className="mb-4">
                <span className="font-label-caps text-primary text-[10px] tracking-widest block mb-2 uppercase">
                  SHADE: <span className="text-[#8B6508]">{selectedColor}</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.availableColors.map((clr) => (
                    <button
                      key={clr.name}
                      type="button"
                      onClick={() => setSelectedColor(clr.name)}
                      className={`px-2.5 py-1 border flex items-center gap-1.5 font-label-caps text-[9.5px] ${
                        selectedColor === clr.name
                          ? 'bg-primary text-on-primary border-primary font-bold'
                          : 'border-outline-variant/40 text-primary'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full border border-black/20" style={{ backgroundColor: clr.hex }} />
                      <span>{clr.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : product.colourHex ? (
              <div className="mb-4 flex items-center gap-3">
                <span className="font-label-caps text-primary text-[10px] tracking-widest uppercase">COLOUR:</span>
                <div className="w-5 h-5 rounded-full border border-primary/30 shadow-inner" style={{ backgroundColor: product.colourHex }} />
                <span className="font-body-md text-xs text-on-surface-variant capitalize">{product.colour || 'Heritage Shade'}</span>
              </div>
            ) : null}

            {isApparel && (
              <div className="mb-5">
                <span className="font-label-caps text-primary text-[10px] tracking-widest block mb-2 uppercase">SELECT SIZE</span>
                <div className="flex flex-wrap gap-1.5">
                  {sizes.map((sz) => (
                    <button
                      key={sz.label}
                      onClick={() => setSelectedSize(sz.label)}
                      className={`px-3 py-1.5 border font-label-caps text-[10px] transition-colors ${
                        selectedSize === sz.label ? 'bg-primary text-on-primary border-primary font-bold' : 'border-outline-variant/40 text-primary'
                      }`}
                    >
                      {sz.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isSaree && (
              <div className="mb-5">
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
                    STITCHED (+{formatPrice(BLOUSE_STITCHING_FEE)})
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant/20">
            <button
              onClick={() => {
                onAddToCart(product, {
                  selectedSize,
                  selectedBlouse: isSaree ? selectedBlouse : null,
                  selectedColor: selectedColor || product.colour
                });
                onClose();
              }}
              className="w-full py-3.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest hover:bg-surface-tint transition-colors"
            >
              ADD TO BAG · {formatPrice(livePrice)}
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => onToggleWishlist(product)}
                className={`flex-1 py-3 border border-primary font-label-caps text-[10px] tracking-widest flex items-center justify-center gap-2 transition-colors ${
                  isWishlisted ? 'bg-primary text-on-primary' : 'text-primary hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{isWishlisted ? 'favorite' : 'favorite_border'}</span>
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
