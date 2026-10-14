import React from 'react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onNavigateToCheckout }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 5000;
  const isFreeShipping = subtotal >= freeShippingThreshold;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-primary/60 backdrop-blur-sm transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-background border-l border-outline-variant/30 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface">
            <div>
              <h2 className="font-headline-md text-primary text-lg sm:text-xl">Shopping Bag</h2>
              <p className="font-label-caps text-on-surface-variant text-[10px] tracking-widest mt-0.5">
                {cartItems.length} {cartItems.length === 1 ? 'ITEM' : 'ITEMS'}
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
              <p className="font-label-caps text-[10px] text-tertiary-fixed-dim tracking-widest text-center">
                ✨ YOU QUALIFY FOR COMPLIMENTARY SHIPPING
              </p>
            ) : (
              <div className="flex flex-col gap-1.5">
                <p className="font-label-caps text-[10px] text-on-surface-variant tracking-widest">
                  ADD ₹{(freeShippingThreshold - subtotal).toLocaleString()} MORE FOR FREE SHIPPING
                </p>
                <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500" 
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }} 
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-5 sm:gap-6">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center my-auto">
                <span className="material-symbols-outlined text-[48px] text-outline-variant mb-4">shopping_bag</span>
                <h3 className="font-headline-md text-primary text-lg mb-2">Your Bag is Empty</h3>
                <p className="font-body-md text-on-surface-variant text-sm mb-6 max-w-xs">
                  Explore our sarees and heritage jewellery to add pieces to your collection.
                </p>
                <button 
                  onClick={onClose} 
                  className="px-6 py-3 bg-primary text-on-primary font-label-caps text-xs tracking-widest"
                >
                  DISCOVER COLLECTION
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-3 sm:gap-4 border-b border-outline-variant/20 pb-5 sm:pb-6">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-18 sm:w-20 h-24 sm:h-28 object-cover bg-surface-container flex-none"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-body-md text-primary font-medium text-xs sm:text-sm line-clamp-1">{item.name}</h4>
                        <button 
                          onClick={() => onRemoveItem(item.id)} 
                          className="text-on-surface-variant hover:text-error text-xs ml-2 p-1"
                          aria-label="Remove item"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                      <span className="font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant block mt-0.5">
                        {item.fabric || item.category}
                      </span>
                    </div>

                    <div className="flex justify-between items-end mt-3 sm:mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-outline-variant/40 rounded-none">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} 
                          className="w-7 h-7 flex items-center justify-center text-primary hover:bg-surface-container"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-label-caps text-xs text-primary">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} 
                          className="w-7 h-7 flex items-center justify-center text-primary hover:bg-surface-container"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-price-lg text-primary text-xs sm:text-sm font-semibold">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-outline-variant/30 bg-surface flex flex-col gap-3 sm:gap-4">
              <div className="flex justify-between items-center">
                <span className="font-label-caps text-on-surface-variant text-xs">SUBTOTAL</span>
                <span className="font-price-lg text-primary text-base sm:text-lg font-semibold">
                  ₹{subtotal.toLocaleString()}
                </span>
              </div>
              <p className="font-body-md text-on-surface-variant text-[10px] sm:text-[11px]">
                Taxes and complimentary shipping calculated at checkout.
              </p>
              <button 
                onClick={() => {
                  alert("Thank you for your interest! Proceeding to Queens Concierge checkout simulation.");
                  onClose();
                }}
                className="w-full py-3.5 sm:py-4 bg-primary text-on-primary font-label-caps text-xs tracking-[0.2em] hover:bg-surface-tint transition-colors"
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
