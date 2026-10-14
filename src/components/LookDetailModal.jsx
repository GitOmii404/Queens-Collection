import React from 'react';
import InteractiveCompleteTheLook from './InteractiveCompleteTheLook';

export default function LookDetailModal({ product, onClose, onSelectProduct, onAddToCart, onQuickView }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md overflow-y-auto flex items-center justify-center p-3 sm:p-6 lg:p-12 animate-fade-in-up">
      <div className="bg-background text-on-background w-full max-w-[1500px] relative border border-outline-variant/40 shadow-2xl p-4 sm:p-6 md:p-10 my-auto max-h-[92vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-6 sm:right-6 z-20 text-on-surface-variant hover:text-primary transition-colors p-1"
          title="Close Look Detail"
          aria-label="Close Look Detail"
        >
          <span className="material-symbols-outlined text-[24px] sm:text-[28px]">close</span>
        </button>

        <InteractiveCompleteTheLook 
          anchorProduct={product}
          onSelectProduct={(p) => {
            onClose();
            onSelectProduct(p);
          }}
          onAddToCart={onAddToCart}
          onQuickView={(p) => {
            onClose();
            onQuickView(p);
          }}
        />
      </div>
    </div>
  );
}
