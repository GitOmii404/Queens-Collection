import React, { useState } from 'react';
import { useShopify } from '../context/ShopifyContext';
import { getProductSizes, getProductStockMeta } from '../utils/catalogHelpers';

export default function ProductCard({
  product,
  onSelectProduct,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
  onAddToCart,
  accent = 'gold'
}) {
  const { formatPrice } = useShopify();
  const [showQuickSizes, setShowQuickSizes] = useState(false);

  const stockMeta = getProductStockMeta(product);
  const isApparel = product.category === 'Kurtis & Suits' || product.category === "Men's Ethnic";
  const sizes = isApparel ? getProductSizes(product) : [];

  const isGreenAccent = accent === 'green' || product.tier === 'Everyday Basic';

  const handleQuickAddClick = (e) => {
    e.stopPropagation();
    if (isApparel) {
      setShowQuickSizes((prev) => !prev);
    } else {
      onAddToCart(product);
    }
  };

  return (
    <div className="flex flex-col group cursor-pointer relative bg-white p-2.5 sm:p-4 border border-outline-variant/15 hover:border-[#D4AF37]/50 hover:shadow-lg transition-all duration-300">
      {/* Image Box — Always displays this exact product's photo with crisp hover zoom */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden mb-2.5 sm:mb-4 border border-outline-variant/10"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 z-10">
          <span
            className={`font-label-caps text-[7.5px] sm:text-[8.5px] px-1.5 sm:px-2 py-0.5 tracking-wider uppercase font-semibold ${
              isGreenAccent ? 'bg-[#52b788] text-white' : 'bg-[#D4AF37] text-black'
            }`}
          >
            {product.tier}
          </span>
          {product.videoUrl && (
            <span className="font-label-caps text-[7px] sm:text-[8px] px-1.5 py-0.5 bg-[#121110]/85 text-[#F3E5AB] tracking-wider uppercase flex items-center gap-0.5 w-fit">
              <span>▶</span>
              <span>REEL</span>
            </span>
          )}
          {stockMeta.stockCount <= 3 && (
            <span className="font-label-caps text-[7px] sm:text-[8px] px-1.5 py-0.5 bg-[#121110]/85 text-[#F3E5AB] tracking-wider uppercase w-fit">
              {stockMeta.stockCount} LEFT
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
            isWishlisted
              ? 'bg-primary text-on-primary opacity-100'
              : 'bg-white/90 text-primary opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-primary hover:text-on-primary shadow-sm'
          }`}
          aria-label="Save to Wishlist"
        >
          <span className="material-symbols-outlined text-[15px] sm:text-[17px]">
            {isWishlisted ? 'favorite' : 'favorite_border'}
          </span>
        </button>

        {/* Inline Quick-Size Selector Overlay */}
        {showQuickSizes && isApparel && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-20 bg-[#FCF9F8]/95 backdrop-blur-md p-2.5 sm:p-3 border-t border-[#D4AF37]/40 animate-fade-in-up"
          >
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-label-caps text-[9px] text-primary font-semibold tracking-wider">SELECT SIZE</span>
              <button
                onClick={() => setShowQuickSizes(false)}
                className="text-on-surface-variant hover:text-primary text-xs"
                aria-label="Close size picker"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {sizes.slice(0, 6).map((sz) => (
                <button
                  key={sz.label}
                  onClick={() => {
                    onAddToCart(product, { selectedSize: sz.label });
                    setShowQuickSizes(false);
                  }}
                  className="py-1 border border-outline-variant/40 bg-white text-[9.5px] font-label-caps text-primary hover:bg-[#121110] hover:text-[#D4AF37] transition-colors font-semibold"
                >
                  {sz.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Desktop Quick View */}
        {!showQuickSizes && (
          <div className="hidden sm:block absolute bottom-0 w-full p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 to-transparent z-10">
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
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 justify-between" onClick={() => onSelectProduct(product)}>
        <div>
          <div className="flex items-center justify-between gap-1 mb-0.5 sm:mb-1">
            <span className="font-label-caps text-on-surface-variant text-[9px] sm:text-[10px] tracking-widest uppercase truncate">
              {product.subCategory}
            </span>
            {product.rating && (
              <span className="font-label-caps text-[9px] sm:text-[10px] text-[#8B6508] font-semibold flex items-center gap-0.5 flex-none">
                <span>★</span>
                <span>{product.rating}</span>
                {product.reviewsCount && (
                  <span className="text-on-surface-variant font-normal hidden sm:inline">({product.reviewsCount})</span>
                )}
              </span>
            )}
          </div>

          <h3 className="font-headline-md text-primary text-xs sm:text-base font-medium group-hover:text-[#8B6508] transition-colors mb-0.5 sm:mb-1 line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5 mb-2 sm:mb-3">
            {Array.isArray(product.availableColors) && product.availableColors.length > 1 ? (
              <div className="flex items-center gap-1 flex-none">
                {product.availableColors.map((c) => (
                  <span
                    key={c.name}
                    className="w-2.5 h-2.5 rounded-full border border-black/25 flex-none"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            ) : product.colourHex ? (
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/20 flex-none"
                style={{ backgroundColor: product.colourHex }}
                title={product.colour}
              />
            ) : null}
            <p className="font-body-md text-on-surface-variant text-[11px] sm:text-xs font-light line-clamp-1">
              {product.fabric}
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center border-t border-outline-variant/15 pt-2 sm:pt-3 mt-auto">
          <span className="font-price-lg text-primary text-xs sm:text-base font-semibold">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleQuickAddClick}
            className={`px-2.5 sm:px-3 py-1 bg-[#121110] ${
              isGreenAccent ? 'text-[#52b788] hover:bg-[#52b788]' : 'text-[#D4AF37] hover:bg-[#8B6508]'
            } hover:text-white font-label-caps text-[8.5px] sm:text-[9.5px] tracking-wider font-semibold rounded-xs shadow-xs active:scale-95 transition-all whitespace-nowrap`}
          >
            {isApparel ? '+ SIZE / ADD' : '+ ADD'}
          </button>
        </div>
      </div>
    </div>
  );
}
