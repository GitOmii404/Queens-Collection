import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShopify } from '../context/ShopifyContext';
import { evaluatePromoCode } from '../utils/catalogHelpers';
import { PRODUCTS } from '../data/products';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onAddToCart,
  onNavigateToCheckout
}) {
  const navigate = useNavigate();
  const {
    formatPrice,
    appliedPromoCode,
    setAppliedPromoCode,
    savedForLater,
    moveToSavedForLater,
    moveSavedToCart
  } = useShopify();

  const [promoInput, setPromoInput] = useState(appliedPromoCode || '');
  const [promoFeedback, setPromoFeedback] = useState(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const promoResult = appliedPromoCode ? evaluatePromoCode(appliedPromoCode, subtotal) : { valid: false, discount: 0 };
  const discount = promoResult.valid ? promoResult.discount : 0;
  const finalSubtotal = Math.max(0, subtotal - discount);

  const freeShippingThreshold = 5000;
  const isFreeShipping = finalSubtotal >= freeShippingThreshold;

  const upsellCandidates = PRODUCTS.filter(
    (p) => !cartItems.some((c) => c.id === p.id) && (p.category === 'Jewellery' || p.price <= 1500)
  ).slice(0, 2);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = evaluatePromoCode(promoInput, subtotal);
    setPromoFeedback(res);
    if (res.valid) {
      setAppliedPromoCode(res.code);
    } else {
      setAppliedPromoCode('');
    }
  };

  const handleCheckout = () => {
    onClose();
    if (onNavigateToCheckout) {
      onNavigateToCheckout();
    } else {
      navigate('/checkout');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div onClick={onClose} className="absolute inset-0 bg-primary/60 backdrop-blur-sm transition-opacity" />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-background border-l border-outline-variant/30 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface">
            <div>
              <h2 className="font-headline-md text-primary text-lg sm:text-xl">Shopping Bag</h2>
              <p className="font-label-caps text-on-surface-variant text-[10px] tracking-widest mt-0.5">
                {cartItems.reduce((s, i) => s + i.quantity, 0)} {cartItems.length === 1 ? 'ITEM' : 'ITEMS'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 -mr-1 text-on-surface-variant hover:text-primary transition-colors"
              aria-label="Close bag"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>

          {/* Shipping Threshold Progress */}
          <div className="bg-surface-container-low px-6 py-3 border-b border-outline-variant/20">
            {isFreeShipping ? (
              <p className="font-label-caps text-[10px] text-[#2d6a4f] font-semibold tracking-widest text-center">
                ✨ YOU QUALIFY FOR COMPLIMENTARY SHIPPING
              </p>
            ) : (
              <div className="flex flex-col gap-1.5">
                <p className="font-label-caps text-[10px] text-on-surface-variant tracking-widest">
                  ADD {formatPrice(freeShippingThreshold - finalSubtotal)} MORE FOR FREE SHIPPING
                </p>
                <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${Math.min(100, (finalSubtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-5">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center my-8">
                <span className="material-symbols-outlined text-[48px] text-outline-variant mb-4">shopping_bag</span>
                <h3 className="font-headline-md text-primary text-lg mb-2">Your Bag is Empty</h3>
                <p className="font-body-md text-on-surface-variant text-sm mb-6 max-w-xs">
                  Explore our homemade sarees, kurtis, and men's ethnic kurtas to add pieces to your bag.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    navigate('/women');
                  }}
                  className="px-6 py-3 bg-primary text-on-primary font-label-caps text-xs tracking-widest"
                >
                  DISCOVER COLLECTION
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const key = item.cartKey || item.id;
                return (
                  <div key={key} className="flex gap-3 sm:gap-4 border-b border-outline-variant/20 pb-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      onClick={() => {
                        onClose();
                        navigate(`/product/${item.id}`);
                      }}
                      className="w-18 sm:w-20 h-24 sm:h-28 object-cover bg-surface-container flex-none cursor-pointer"
                    />
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4
                            onClick={() => {
                              onClose();
                              navigate(`/product/${item.id}`);
                            }}
                            className="font-body-md text-primary font-medium text-xs sm:text-sm line-clamp-1 cursor-pointer hover:text-[#8B6508]"
                          >
                            {item.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(key)}
                            className="text-on-surface-variant hover:text-error text-xs p-0.5 flex-none"
                            aria-label="Remove item"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>

                        {/* Variant Details */}
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {item.selectedColor && (
                            <span className="font-label-caps text-[9px] px-1.5 py-0.5 bg-[#FAF7F4] border border-outline-variant/30 text-primary">
                              {item.selectedColor}
                            </span>
                          )}
                          {item.selectedSize && (
                            <span className="font-label-caps text-[9px] px-1.5 py-0.5 bg-[#FAF7F4] border border-outline-variant/30 text-primary">
                              SIZE: {item.selectedSize}
                            </span>
                          )}
                          {item.selectedBlouse && (
                            <span className="font-label-caps text-[9px] px-1.5 py-0.5 bg-[#FAF7F4] border border-outline-variant/30 text-[#8B6508]">
                              BLOUSE: {item.selectedBlouse}
                            </span>
                          )}
                          {item.includeFallPico && (
                            <span className="font-label-caps text-[9px] px-1.5 py-0.5 bg-[#FAF7F4] border border-outline-variant/30 text-primary">
                              + FALL & PICO
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => moveToSavedForLater(item)}
                          className="font-label-caps text-[9px] text-on-surface-variant hover:text-[#8B6508] underline mt-1.5"
                        >
                          SAVE FOR LATER
                        </button>
                      </div>

                      <div className="flex justify-between items-end mt-3">
                        <div className="flex items-center border border-outline-variant/40">
                          <button
                            onClick={() => onUpdateQuantity(key, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-primary hover:bg-surface-container"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-label-caps text-xs text-primary">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(key, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-primary hover:bg-surface-container"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-price-lg text-primary text-xs sm:text-sm font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Smart Bag Upsells */}
            {upsellCandidates.length > 0 && (
              <div className="pt-2 border-t border-outline-variant/20">
                <span className="font-label-caps text-[9.5px] text-[#8B6508] tracking-[0.2em] font-semibold block mb-3 uppercase">
                  PAIR WITH YOUR BAG
                </span>
                <div className="space-y-2.5">
                  {upsellCandidates.map((up) => (
                    <div key={up.id} className="flex items-center gap-3 p-2.5 bg-[#FAF7F4] border border-outline-variant/20">
                      <img src={up.image} alt={up.name} className="w-11 h-14 object-cover flex-none" />
                      <div className="flex-1 min-w-0">
                        <p className="font-body-md text-xs text-primary font-medium truncate">{up.name}</p>
                        <span className="font-price-lg text-[11px] text-[#8B6508] font-semibold">{formatPrice(up.price)}</span>
                      </div>
                      <button
                        onClick={() => onAddToCart && onAddToCart(up)}
                        className="px-2.5 py-1.5 bg-[#121110] text-[#D4AF37] font-label-caps text-[9px] tracking-wider hover:bg-[#8B6508] hover:text-white transition-colors"
                      >
                        + ADD
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Saved For Later */}
            {savedForLater.length > 0 && (
              <div className="pt-2 border-t border-outline-variant/20">
                <span className="font-label-caps text-[9.5px] text-on-surface-variant tracking-[0.2em] font-semibold block mb-3 uppercase">
                  SAVED FOR LATER ({savedForLater.length})
                </span>
                <div className="space-y-2.5">
                  {savedForLater.map((saved) => (
                    <div key={saved.cartKey || saved.id} className="flex items-center gap-3 p-2.5 bg-white border border-outline-variant/20">
                      <img src={saved.image} alt={saved.name} className="w-11 h-14 object-cover flex-none" />
                      <div className="flex-1 min-w-0">
                        <p className="font-body-md text-xs text-primary font-medium truncate">{saved.name}</p>
                        <span className="font-price-lg text-[11px] text-primary">{formatPrice(saved.price)}</span>
                      </div>
                      <button
                        onClick={() => moveSavedToCart(saved)}
                        className="px-2.5 py-1.5 border border-primary text-primary font-label-caps text-[9px] hover:bg-primary hover:text-on-primary transition-colors"
                      >
                        MOVE TO BAG
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Checkout */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-outline-variant/30 bg-surface flex flex-col gap-3">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (e.g. WELCOME10, FESTIVE15)"
                  className="flex-1 px-3 py-2 bg-white border border-outline-variant/40 text-xs uppercase focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 border border-primary text-primary font-label-caps text-[10px] tracking-widest hover:bg-primary hover:text-on-primary transition-colors"
                >
                  APPLY
                </button>
              </form>
              {promoFeedback && (
                <p className={`text-[11px] ${promoFeedback.valid ? 'text-[#2d6a4f] font-medium' : 'text-red-700'}`}>
                  {promoFeedback.message}
                </p>
              )}

              <div className="space-y-1 pt-1">
                <div className="flex justify-between items-center text-xs text-on-surface-variant">
                  <span className="font-label-caps">SUBTOTAL</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between items-center text-xs text-[#2d6a4f] font-medium">
                    <span className="font-label-caps">PROMO ({appliedPromoCode})</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-1">
                  <span className="font-label-caps text-primary text-xs font-semibold">ESTIMATED TOTAL</span>
                  <span className="font-price-lg text-primary text-base sm:text-lg font-semibold">
                    {formatPrice(finalSubtotal)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 sm:py-4 bg-[#121110] text-[#F3E5AB] font-label-caps text-xs tracking-[0.2em] hover:bg-[#D4AF37] hover:text-black transition-colors border border-[#D4AF37]/40 font-semibold"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
