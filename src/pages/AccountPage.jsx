import React from 'react';
import { useShopify } from '../context/ShopifyContext';

export default function AccountPage({ setActivePage }) {
  const { customerSession, recentlyViewed } = useShopify();

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Header */}
      <section className="w-full bg-surface-container-low pt-8 sm:pt-12 pb-8 sm:pb-16 px-4 sm:px-8 lg:px-[2.5cm] border-b border-outline-variant/30">
        <div className="max-w-[1840px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="font-label-caps text-on-surface-variant text-[9px] sm:text-[10px] tracking-[0.3em] uppercase block mb-1.5 sm:mb-2">
              ROYAL PATRON ACCOUNT
            </span>
            <h1 className="font-display-xl text-primary text-2xl sm:text-3xl md:text-5xl">{customerSession.name}</h1>
            <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1">{customerSession.email}</p>
          </div>
          <button 
            onClick={() => {
              setActivePage('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3 bg-primary text-on-primary font-label-caps text-xs tracking-widest hover:bg-surface-tint transition-colors text-center font-semibold"
          >
            NEW STYLING CONSULTATION
          </button>
        </div>
      </section>

      {/* Account Dashboard */}
      <section className="w-full px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-12">
        <div className="max-w-[1840px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          {/* Left Column: Recent Orders */}
          <div className="lg:col-span-8 flex flex-col gap-6 sm:gap-8">
            <h2 className="font-headline-md text-primary text-xl sm:text-2xl border-b border-outline-variant/30 pb-3 sm:pb-4">Order History</h2>
            
            {customerSession.orders.map((order) => (
              <div key={order.id} className="p-4 sm:p-6 bg-surface border border-outline-variant/30 flex flex-col gap-3 sm:gap-4">
                <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                  <div>
                    <span className="font-label-caps text-primary text-xs font-bold block">{order.id}</span>
                    <span className="font-body-md text-on-surface-variant text-xs">{order.date}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-price-lg text-primary text-sm block">₹{order.total.toLocaleString()}</span>
                    <span className="font-label-caps text-tertiary-fixed-dim text-[10px] tracking-widest uppercase">{order.status}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-label-caps text-on-surface-variant text-[10px] tracking-widest mb-1">ITEMS IN ORDER</h4>
                  {order.items.map((item, idx) => (
                    <p key={idx} className="font-body-md text-primary text-sm font-medium">{item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Recently Viewed & Saved Preferences */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <h2 className="font-headline-md text-primary text-2xl border-b border-outline-variant/30 pb-4">Recently Viewed</h2>
            
            {recentlyViewed.length === 0 ? (
              <p className="font-body-md text-on-surface-variant text-xs italic">No recently viewed items yet.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {recentlyViewed.map((prod) => (
                  <div key={prod.id} className="flex gap-4 items-center bg-surface-container-low p-3">
                    <img src={prod.image} alt={prod.name} className="w-14 h-18 object-cover bg-surface" />
                    <div>
                      <h4 className="font-body-md text-primary text-xs font-medium line-clamp-1">{prod.name}</h4>
                      <span className="font-price-lg text-primary text-xs block mt-1">₹{prod.price.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
