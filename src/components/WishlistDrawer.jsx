import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShopify } from '../context/ShopifyContext';

export default function WishlistDrawer({ isOpen, onClose, wishlistItems, onRemoveFromWishlist, onMoveToCart }) {
  const navigate = useNavigate();
  const { formatPrice } = useShopify();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div onClick={onClose} className="absolute inset-0 bg-primary/60 backdrop-blur-sm transition-opacity" />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-background border-l border-outline-variant/30 shadow-2xl flex flex-col">
          <div className="p-4 sm:p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface">
            <div>
              <h2 className="font-headline-md text-primary text-lg sm:text-xl">Saved Wishlist</h2>
              <p className="font-label-caps text-on-surface-variant text-[10px] tracking-widest mt-0.5">
                {wishlistItems.length} {wishlistItems.length === 1 ? 'ITEM' : 'ITEMS'}
              </p>
            </div>
            <button onClick={onClose} className="p-2 -mr-1 text-on-surface-variant hover:text-primary transition-colors" aria-label="Close wishlist">
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-5 sm:gap-6">
            {wishlistItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center my-auto">
                <span className="material-symbols-outlined text-[48px] text-outline-variant mb-4">favorite</span>
                <h3 className="font-headline-md text-primary text-lg mb-2">Your Wishlist is Empty</h3>
                <p className="font-body-md text-on-surface-variant text-sm mb-6 max-w-xs">
                  Tap the heart icon on any saree, kurti, or kurta to save it for later.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-primary text-on-primary font-label-caps text-xs tracking-widest"
                >
                  EXPLORE COLLECTION
                </button>
              </div>
            ) : (
              wishlistItems.map((item) => (
                <div key={item.id} className="flex gap-3 sm:gap-4 border-b border-outline-variant/20 pb-5 sm:pb-6">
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
                          onClick={() => onRemoveFromWishlist(item.id)}
                          className="text-on-surface-variant hover:text-error text-xs p-1 flex-none"
                          aria-label="Remove from wishlist"
                        >
                          <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>
                      </div>
                      <span className="font-price-lg text-primary text-xs sm:text-sm font-semibold mt-1 block">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        onMoveToCart(item);
                        onRemoveFromWishlist(item.id);
                      }}
                      className="w-full py-2 bg-primary text-on-primary font-label-caps text-[10px] tracking-widest hover:bg-surface-tint mt-3"
                    >
                      MOVE TO BAG
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
