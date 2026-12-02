import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useShopify } from '../context/ShopifyContext';

const STAGES = [
  { step: 1, label: 'Order Confirmed', icon: 'receipt_long' },
  { step: 2, label: 'Atelier QA & Tailoring', icon: 'content_cut' },
  { step: 3, label: 'Dispatched via Courier', icon: 'local_shipping' },
  { step: 4, label: 'Delivered', icon: 'verified' }
];

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const { customerSession, formatPrice, requestOrderExchange } = useShopify();

  const orders = customerSession.orders || [];
  const [orderIdInput, setOrderIdInput] = useState(searchParams.get('id') || orders[0]?.id || 'QC-2026-8891');
  const [activeOrder, setActiveOrder] = useState(() =>
    orders.find((o) => o.id === (searchParams.get('id') || orders[0]?.id)) || orders[0] || null
  );
  const [notFound, setNotFound] = useState(false);

  const [showExchangeForm, setShowExchangeForm] = useState(false);
  const [exchangeType, setExchangeType] = useState('Size Exchange (7-Day)');
  const [exchangeReason, setExchangeReason] = useState('Need a different size');
  const [exchangeNotes, setExchangeNotes] = useState('');

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setOrderIdInput(paramId);
      const match = orders.find((o) => o.id.toLowerCase() === paramId.toLowerCase());
      setActiveOrder(match || null);
      setNotFound(!match);
    }
  }, [searchParams, orders]);

  const handleLookup = (e) => {
    e.preventDefault();
    const match = orders.find((o) => o.id.toLowerCase() === orderIdInput.trim().toLowerCase());
    if (match) {
      setActiveOrder(match);
      setNotFound(false);
    } else {
      setActiveOrder(null);
      setNotFound(true);
    }
  };

  const handleSubmitExchange = (e) => {
    e.preventDefault();
    if (!activeOrder) return;
    requestOrderExchange(activeOrder.id, {
      type: exchangeType,
      reason: exchangeReason,
      notes: exchangeNotes
    });
    setShowExchangeForm(false);
    setExchangeNotes('');
  };

  return (
    <div className="w-full bg-[#FCF9F8] text-primary min-h-screen py-8 sm:py-14 px-4 sm:px-8 lg:px-[2.5cm]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.3em] uppercase font-semibold block mb-1">
            PATRON CONCIERGE
          </span>
          <h1 className="font-display-xl text-2xl sm:text-4xl text-primary mb-2">
            Track Order & 7-Day Exchange
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant font-light">
            Enter your Queens Collection Order ID (e.g. <span className="font-mono font-semibold text-primary">QC-2026-8891</span>) to check live status or schedule an exchange.
          </p>
        </div>

        {/* Lookup Form */}
        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto mb-8">
          <input
            type="text"
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="Enter Order ID (e.g. QC-2026-8891)"
            className="flex-1 px-4 py-3 bg-white border border-outline-variant/40 text-xs uppercase focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[#121110] text-[#D4AF37] font-label-caps text-xs tracking-widest font-semibold hover:bg-[#8B6508] hover:text-white transition-colors"
          >
            TRACK ORDER
          </button>
        </form>

        {/* Quick Order Pills */}
        {orders.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <span className="font-label-caps text-[10px] text-on-surface-variant self-center">YOUR ORDERS:</span>
            {orders.map((ord) => (
              <button
                key={ord.id}
                onClick={() => {
                  setOrderIdInput(ord.id);
                  setActiveOrder(ord);
                  setNotFound(false);
                }}
                className={`px-3 py-1 border font-label-caps text-[10px] ${
                  activeOrder?.id === ord.id
                    ? 'bg-primary text-on-primary border-primary font-bold'
                    : 'bg-white border-outline-variant/30 text-primary hover:border-black'
                }`}
              >
                {ord.id}
              </button>
            ))}
          </div>
        )}

        {notFound && (
          <div className="bg-white border border-outline-variant/30 p-8 text-center">
            <p className="font-headline-md text-lg text-primary mb-2">Order ID "{orderIdInput}" Not Found</p>
            <p className="text-xs text-on-surface-variant mb-4">
              Double-check your confirmation ID or reach out directly to our WhatsApp Atelier concierge.
            </p>
          </div>
        )}

        {activeOrder && (
          <div className="bg-white border border-[#D4AF37]/40 p-5 sm:p-8 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-outline-variant/25 pb-4">
              <div>
                <span className="font-label-caps text-[10px] text-[#8B6508] font-bold block">ORDER {activeOrder.id}</span>
                <h2 className="font-cinzel text-lg sm:text-xl text-primary font-semibold">{activeOrder.status}</h2>
                <p className="text-xs text-on-surface-variant">Placed on {activeOrder.date} · Tracking: {activeOrder.trackingNumber || 'Pending Dispatch'}</p>
              </div>
              <div className="sm:text-right">
                <span className="font-price-lg text-base font-bold text-primary block">{formatPrice(activeOrder.total)}</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant">{activeOrder.paymentMethod || 'Prepaid'}</span>
              </div>
            </div>

            {/* 4-Step Timeline */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
              {STAGES.map((st) => {
                const completed = (activeOrder.timelineStep || 1) >= st.step;
                return (
                  <div
                    key={st.step}
                    className={`p-3 border text-center ${
                      completed ? 'border-[#D4AF37] bg-[#FAF7F4]' : 'border-outline-variant/20 opacity-50'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[22px] ${completed ? 'text-[#8B6508]' : 'text-on-surface-variant'}`}>
                      {st.icon}
                    </span>
                    <p className="font-label-caps text-[9.5px] text-primary font-semibold mt-1">{st.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Items */}
            <div className="space-y-2 border-t border-outline-variant/20 pt-4">
              <span className="font-label-caps text-[10px] text-on-surface-variant block">ITEMS IN SHIPMENT</span>
              {activeOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs py-1">
                  <span className="font-medium text-primary">
                    {typeof item === 'string' ? item : `${item.name} (${item.selectedSize || 'Std'}) × ${item.quantity || 1}`}
                  </span>
                  {typeof item !== 'string' && <span className="font-price-lg">{formatPrice(item.price * (item.quantity || 1))}</span>}
                </div>
              ))}
            </div>

            {/* Exchange / Return Status or Action */}
            <div className="border-t border-outline-variant/25 pt-5">
              {activeOrder.exchangeRequest ? (
                <div className="p-4 bg-[#52b788]/10 border border-[#52b788]/40 text-xs space-y-1">
                  <span className="font-label-caps text-[10px] text-[#2d6a4f] font-bold block">
                    ✓ {activeOrder.exchangeRequest.type.toUpperCase()} REQUESTED
                  </span>
                  <p className="text-primary">Status: {activeOrder.exchangeRequest.status}</p>
                  <p className="text-on-surface-variant">Reason: {activeOrder.exchangeRequest.reason}</p>
                </div>
              ) : (
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <p className="text-xs text-on-surface-variant">
                    Need a different size or complimentary alteration within 7 days of delivery?
                  </p>
                  <button
                    onClick={() => setShowExchangeForm((prev) => !prev)}
                    className="px-4 py-2 border border-primary text-primary font-label-caps text-[10px] tracking-widest hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    {showExchangeForm ? 'CANCEL' : 'REQUEST 7-DAY EXCHANGE / ALTERATION'}
                  </button>
                </div>
              )}

              {showExchangeForm && (
                <form onSubmit={handleSubmitExchange} className="mt-4 p-4 bg-[#FAF7F4] border border-outline-variant/30 space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={exchangeType}
                      onChange={(e) => setExchangeType(e.target.value)}
                      className="px-3 py-2 bg-white border border-outline-variant/40"
                    >
                      <option value="Size Exchange (7-Day)">Size Exchange (7-Day)</option>
                      <option value="Free Atelier Alteration">Free Atelier Alteration</option>
                      <option value="Store Credit / Return">Store Credit / Return</option>
                    </select>
                    <select
                      value={exchangeReason}
                      onChange={(e) => setExchangeReason(e.target.value)}
                      className="px-3 py-2 bg-white border border-outline-variant/40"
                    >
                      <option value="Need a different size">Need a different size</option>
                      <option value="Sleeve / length alteration">Sleeve / length alteration</option>
                      <option value="Colour / style preference">Colour / style preference</option>
                    </select>
                  </div>
                  <textarea
                    rows="2"
                    value={exchangeNotes}
                    onChange={(e) => setExchangeNotes(e.target.value)}
                    placeholder="Specify requested size (e.g. L instead of M) or pickup time..."
                    className="w-full px-3 py-2 bg-white border border-outline-variant/40"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#121110] text-[#D4AF37] font-label-caps text-[10px] tracking-widest font-semibold"
                  >
                    SCHEDULE REVERSE PICKUP
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <Link to="/policies/returns" className="font-label-caps text-[10px] text-[#8B6508] underline">
            READ OUR FULL 7-DAY RETURN & EXCHANGE POLICY
          </Link>
        </div>
      </div>
    </div>
  );
}
