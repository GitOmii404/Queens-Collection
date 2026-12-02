import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShopify } from '../context/ShopifyContext';

export default function AccountPage() {
  const navigate = useNavigate();
  const {
    customerSession,
    recentlyViewed,
    wishlistItems,
    formatPrice,
    loginPatron,
    logoutPatron,
    saveMeasurements
  } = useShopify();

  const [authForm, setAuthForm] = useState({ name: '', email: '', phone: '' });
  const [measurements, setMeasurements] = useState(customerSession.measurements);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    loginPatron(authForm);
  };

  const handleSaveMeasurements = (e) => {
    e.preventDefault();
    saveMeasurements(measurements);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Header */}
      <section className="w-full bg-surface-container-low pt-8 sm:pt-12 pb-8 sm:pb-14 px-4 sm:px-8 lg:px-[2.5cm] border-b border-outline-variant/30">
        <div className="max-w-[1840px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="font-label-caps text-[#8B6508] text-[9px] sm:text-[10px] tracking-[0.3em] uppercase block mb-1.5 font-semibold">
              ROYAL PATRON ACCOUNT
            </span>
            <h1 className="font-display-xl text-primary text-2xl sm:text-3xl md:text-5xl">{customerSession.name}</h1>
            <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1">
              {customerSession.email} {customerSession.phone ? `· ${customerSession.phone}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <button
              onClick={() => navigate('/quiz')}
              className="flex-1 sm:flex-none px-6 py-3 bg-[#121110] text-[#D4AF37] font-label-caps text-xs tracking-widest hover:bg-[#8B6508] hover:text-white transition-colors text-center font-semibold"
            >
              NEW STYLING QUIZ
            </button>
            {customerSession.isLoggedIn && (
              <button
                onClick={logoutPatron}
                className="px-5 py-3 border border-primary text-primary font-label-caps text-xs tracking-widest hover:bg-primary hover:text-on-primary transition-colors"
              >
                SIGN OUT
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="w-full px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-12">
        <div className="max-w-[1840px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          {/* Left 8 Cols: Sign In / Orders / Saved Measurements */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {!customerSession.isLoggedIn && (
              <form onSubmit={handleLogin} className="p-6 bg-white border border-[#D4AF37]/40 shadow-sm space-y-4">
                <div>
                  <span className="font-label-caps text-[#8B6508] text-[10px] tracking-widest uppercase font-semibold">
                    PATRON SIGN IN
                  </span>
                  <h2 className="font-headline-md text-xl text-primary mt-0.5">
                    Sign in to Sync Orders, Measurements & Addresses
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                    className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile / WhatsApp"
                    value={authForm.phone}
                    onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                    className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary text-on-primary font-label-caps text-xs tracking-widest font-semibold hover:bg-[#8B6508] transition-colors"
                >
                  SIGN IN / ACTIVATE PROFILE
                </button>
              </form>
            )}

            {/* Order History */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
                <h2 className="font-headline-md text-primary text-xl sm:text-2xl">Order History ({(customerSession.orders || []).length})</h2>
                <Link to="/track-order" className="font-label-caps text-[10px] text-[#8B6508] underline font-semibold">
                  TRACK / EXCHANGE AN ORDER →
                </Link>
              </div>

              {(customerSession.orders || []).map((order) => (
                <div key={order.id} className="p-4 sm:p-6 bg-white border border-outline-variant/30 flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-outline-variant/20 pb-3">
                    <div>
                      <span className="font-label-caps text-primary text-xs font-bold block">{order.id}</span>
                      <span className="font-body-md text-on-surface-variant text-xs">{order.date}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-price-lg text-primary text-sm font-semibold block">{formatPrice(order.total)}</span>
                      <span className="font-label-caps text-[#8B6508] text-[10px] tracking-widest uppercase">{order.status}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="font-body-md text-primary text-xs sm:text-sm font-medium">
                        {typeof item === 'string' ? item : `${item.name} (${item.selectedSize || 'Standard'}) × ${item.quantity || 1}`}
                      </p>
                    ))}
                  </div>
                  <div className="pt-2 flex gap-4">
                    <Link
                      to={`/track-order?id=${order.id}`}
                      className="font-label-caps text-[10px] text-primary underline hover:text-[#8B6508] font-semibold"
                    >
                      VIEW TIMELINE / REQUEST 7-DAY EXCHANGE →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Saved Tailoring Measurements */}
            <form onSubmit={handleSaveMeasurements} className="bg-white border border-outline-variant/30 p-5 sm:p-7 space-y-4">
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-3">
                <div>
                  <h2 className="font-headline-md text-primary text-xl">Saved Tailoring Measurements</h2>
                  <p className="font-body-md text-xs text-on-surface-variant">Auto-applied whenever you select Custom Fit or Stitched Blouse.</p>
                </div>
                {savedNotice && <span className="font-label-caps text-[10px] text-[#2d6a4f] font-bold">✓ SAVED</span>}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { key: 'bust', label: 'Bust / Chest (in)' },
                  { key: 'waist', label: 'Waist (in)' },
                  { key: 'hip', label: 'Hip (in)' },
                  { key: 'shoulder', label: 'Shoulder (in)' },
                  { key: 'blouseLength', label: 'Blouse Len (in)' },
                  { key: 'sleeveLength', label: 'Sleeve Len (in)' },
                  { key: 'kurtaLength', label: 'Kurta Len (in)' }
                ].map((f) => (
                  <div key={f.key}>
                    <label className="font-label-caps text-[9.5px] text-primary font-semibold block mb-1">{f.label}</label>
                    <input
                      type="text"
                      value={measurements[f.key] || ''}
                      onChange={(e) => setMeasurements({ ...measurements, [f.key]: e.target.value })}
                      className="w-full px-3 py-2 border border-outline-variant/40 bg-[#FAF7F4]"
                    />
                  </div>
                ))}
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#121110] text-[#D4AF37] font-label-caps text-[10px] tracking-widest font-semibold hover:bg-[#8B6508] hover:text-white transition-colors"
              >
                SAVE MEASUREMENT PROFILE
              </button>
            </form>
          </div>

          {/* Right 4 Cols: Recently Viewed & Wishlist Summary */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div>
              <h2 className="font-headline-md text-primary text-2xl border-b border-outline-variant/30 pb-3 mb-4">
                Recently Viewed ({recentlyViewed.length})
              </h2>

              {recentlyViewed.length === 0 ? (
                <p className="font-body-md text-on-surface-variant text-xs italic">No recently viewed items yet.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {recentlyViewed.map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/product/${prod.id}`}
                      className="flex gap-3 items-center bg-white border border-outline-variant/20 p-3 hover:border-[#D4AF37] transition-colors"
                    >
                      <img src={prod.image} alt={prod.name} className="w-14 h-18 object-cover bg-surface flex-none" />
                      <div className="min-w-0">
                        <h4 className="font-body-md text-primary text-xs font-medium truncate">{prod.name}</h4>
                        <span className="font-price-lg text-[#8B6508] text-xs font-semibold block mt-1">
                          {formatPrice(prod.price)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {wishlistItems.length > 0 && (
              <div>
                <h2 className="font-headline-md text-primary text-xl border-b border-outline-variant/30 pb-3 mb-4">
                  Saved Wishlist ({wishlistItems.length})
                </h2>
                <div className="flex flex-col gap-3">
                  {wishlistItems.slice(0, 4).map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/product/${prod.id}`}
                      className="flex gap-3 items-center bg-white border border-outline-variant/20 p-3 hover:border-[#D4AF37]"
                    >
                      <img src={prod.image} alt={prod.name} className="w-12 h-16 object-cover flex-none" />
                      <div className="min-w-0">
                        <h4 className="font-body-md text-primary text-xs font-medium truncate">{prod.name}</h4>
                        <span className="font-price-lg text-primary text-xs block mt-1">{formatPrice(prod.price)}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
