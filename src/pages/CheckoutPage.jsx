import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShopify } from '../context/ShopifyContext';
import { evaluatePromoCode } from '../utils/catalogHelpers';

export default function CheckoutPage({ onOrderSuccess }) {
  const navigate = useNavigate();
  const {
    cartItems,
    formatPrice,
    customerSession,
    addAddress,
    placeOrder,
    appliedPromoCode,
    setAppliedPromoCode,
    createShopifyCheckout
  } = useShopify();

  const savedAddresses = customerSession.addresses || [];
  const [selectedAddressId, setSelectedAddressId] = useState(savedAddresses[0]?.id || 'new');
  const [newAddress, setNewAddress] = useState({
    label: 'Home',
    fullName: customerSession.name !== 'Guest Patron' ? customerSession.name : '',
    phone: customerSession.phone || '',
    line1: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe / Paytm)');
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [promoInput, setPromoInput] = useState(appliedPromoCode || '');
  const [promoMsg, setPromoMsg] = useState('');

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-[#FCF9F8]">
        <span className="material-symbols-outlined text-[52px] text-[#D4AF37] mb-3">shopping_bag</span>
        <h1 className="font-display-xl text-2xl sm:text-3xl text-primary mb-2">Your Shopping Bag is Empty</h1>
        <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mb-6 max-w-md">
          Add homemade sarees, kurtis, or men's kurtas to your bag before checking out.
        </p>
        <Link to="/women" className="px-7 py-3.5 bg-[#121110] text-[#D4AF37] font-label-caps text-xs tracking-widest font-semibold">
          EXPLORE COLLECTIONS
        </Link>
      </div>
    );
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const promoResult = appliedPromoCode ? evaluatePromoCode(appliedPromoCode, subtotal) : { valid: false, discount: 0 };
  const discount = promoResult.valid ? promoResult.discount : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingFee = deliveryMethod === 'express' ? 250 : afterDiscount >= 5000 ? 0 : 199;
  const giftFee = giftWrap ? 150 : 0;
  const grandTotal = afterDiscount + shippingFee + giftFee;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = evaluatePromoCode(promoInput, subtotal);
    setPromoMsg(res.message);
    setAppliedPromoCode(res.valid ? res.code : '');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    let shippingAddress = savedAddresses.find((a) => a.id === selectedAddressId);
    if (!shippingAddress || selectedAddressId === 'new') {
      if (!newAddress.fullName || !newAddress.phone || !newAddress.line1 || !newAddress.pincode) {
        alert('Please complete all required delivery address fields.');
        return;
      }
      shippingAddress = addAddress(newAddress);
    }

    const order = placeOrder({
      shippingAddress,
      deliveryMethod,
      paymentMethod,
      giftWrap,
      giftNote,
      promoCode: appliedPromoCode
    });

    if (onOrderSuccess) onOrderSuccess(order);
    navigate(`/order-confirmation/${order.id}`);
  };

  return (
    <div className="w-full bg-[#FCF9F8] text-primary min-h-screen py-8 sm:py-12 px-4 sm:px-8 lg:px-[2.5cm]">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-8 border-b border-outline-variant/25 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] uppercase font-semibold block">
              QUEENS COLLECTION ATELIER CHECKOUT
            </span>
            <h1 className="font-display-xl text-2xl sm:text-4xl text-primary mt-1">Secure Checkout</h1>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-label-caps text-on-surface-variant">
            <span>🔒 256-BIT ENCRYPTED</span>
            <span>🔄 7-DAY EASY EXCHANGE</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Delivery Address */}
            <div className="bg-white border border-outline-variant/25 p-5 sm:p-7">
              <h2 className="font-cinzel text-lg text-primary font-semibold mb-4">1. Delivery Address</h2>

              {savedAddresses.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {savedAddresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`p-3.5 border cursor-pointer transition-all ${
                        selectedAddressId === addr.id
                          ? 'border-[#8B6508] bg-[#FAF7F4]'
                          : 'border-outline-variant/30 hover:border-black'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-label-caps text-[10px] font-bold text-[#8B6508]">{addr.label || 'SAVED'}</span>
                        <input
                          type="radio"
                          name="addressChoice"
                          checked={selectedAddressId === addr.id}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="accent-[#8B6508]"
                        />
                      </div>
                      <p className="font-body-md text-xs font-semibold text-primary">{addr.fullName}</p>
                      <p className="font-body-md text-[11px] text-on-surface-variant">{addr.line1}, {addr.city}, {addr.state} - {addr.pincode}</p>
                      <p className="font-body-md text-[11px] text-on-surface-variant mt-0.5">{addr.phone}</p>
                    </label>
                  ))}

                  <button
                    type="button"
                    onClick={() => setSelectedAddressId('new')}
                    className={`p-3.5 border border-dashed text-left flex items-center justify-center gap-2 font-label-caps text-[10px] tracking-wider ${
                      selectedAddressId === 'new'
                        ? 'border-[#8B6508] bg-[#FAF7F4] text-[#8B6508] font-bold'
                        : 'border-outline-variant text-on-surface-variant hover:border-black'
                    }`}
                  >
                    + ADD NEW ADDRESS
                  </button>
                </div>
              )}

              {(selectedAddressId === 'new' || savedAddresses.length === 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={newAddress.fullName}
                    onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                    className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number *"
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="House / Flat / Street Address *"
                    value={newAddress.line1}
                    onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                    className="sm:col-span-2 px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City *"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="State *"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                    />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="Pincode *"
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      className="px-3.5 py-2.5 border border-outline-variant/40 bg-[#FAF7F4]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Delivery & Gift Packaging */}
            <div className="bg-white border border-outline-variant/25 p-5 sm:p-7 space-y-4">
              <h2 className="font-cinzel text-lg text-primary font-semibold">2. Delivery & Atelier Packaging</h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {[
                  {
                    id: 'standard',
                    title: 'Standard Courier',
                    sub: '3–5 business days',
                    fee: afterDiscount >= 5000 ? 'FREE' : formatPrice(199)
                  },
                  {
                    id: 'express',
                    title: 'Express Air',
                    sub: '1–2 business days',
                    fee: formatPrice(250)
                  },
                  {
                    id: 'pickup',
                    title: 'Delhi NCR Studio Pickup',
                    sub: 'Ready in 24 hrs',
                    fee: 'FREE'
                  }
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`p-3 border cursor-pointer ${
                      deliveryMethod === opt.id ? 'border-[#8B6508] bg-[#FAF7F4]' : 'border-outline-variant/30'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-label-caps text-[10px] font-bold">{opt.title}</span>
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={deliveryMethod === opt.id}
                        onChange={() => setDeliveryMethod(opt.id)}
                        className="accent-[#8B6508]"
                      />
                    </div>
                    <p className="text-[11px] text-on-surface-variant">{opt.sub}</p>
                    <span className="font-price-lg text-[11px] font-semibold text-[#8B6508] block mt-1">{opt.fee}</span>
                  </label>
                ))}
              </div>

              <div className="pt-2 border-t border-outline-variant/20">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="w-4 h-4 accent-[#8B6508]"
                    />
                    <span className="text-xs font-medium text-primary">Add Royal Muslin Gift Box & Wax-Sealed Card</span>
                  </div>
                  <span className="font-price-lg text-xs text-[#8B6508] font-semibold">+{formatPrice(150)}</span>
                </label>

                {giftWrap && (
                  <textarea
                    rows="2"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write your personalized gift note here..."
                    className="mt-3 w-full px-3.5 py-2 border border-outline-variant/40 bg-[#FAF7F4] text-xs"
                  />
                )}
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className="bg-white border border-outline-variant/25 p-5 sm:p-7 space-y-4">
              <h2 className="font-cinzel text-lg text-primary font-semibold">3. Payment Method</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  'UPI (GPay / PhonePe / Paytm)',
                  'Credit / Debit Card',
                  'Netbanking (All Major Banks)',
                  'Cash on Delivery (COD)'
                ].map((pm) => (
                  <label
                    key={pm}
                    className={`p-3.5 border flex items-center justify-between cursor-pointer ${
                      paymentMethod === pm ? 'border-[#8B6508] bg-[#FAF7F4] font-semibold' : 'border-outline-variant/30'
                    }`}
                  >
                    <span>{pm}</span>
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === pm}
                      onChange={() => setPaymentMethod(pm)}
                      className="accent-[#8B6508]"
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Summary */}
          <div className="lg:col-span-5 bg-white border border-[#D4AF37]/40 p-5 sm:p-7 shadow-lg lg:sticky lg:top-[120px]">
            <h2 className="font-cinzel text-lg text-primary font-semibold border-b border-outline-variant/25 pb-3 mb-4">
              Order Summary ({cartItems.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-5">
              {cartItems.map((item) => (
                <div key={item.cartKey || item.id} className="flex gap-3 items-center border-b border-outline-variant/15 pb-3">
                  <img src={item.image} alt={item.name} className="w-12 h-16 object-cover flex-none" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-primary truncate">{item.name}</p>
                    <p className="text-[10px] font-label-caps text-on-surface-variant">
                      Qty {item.quantity} · {item.selectedSize}
                      {item.selectedBlouse ? ` · ${item.selectedBlouse}` : ''}
                    </p>
                  </div>
                  <span className="font-price-lg text-xs font-semibold text-primary">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo */}
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (WELCOME10, FESTIVE15)"
                className="flex-1 px-3 py-2 border border-outline-variant/40 bg-[#FAF7F4] text-xs uppercase"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 py-2 border border-primary text-primary font-label-caps text-[10px] tracking-widest hover:bg-primary hover:text-on-primary"
              >
                APPLY
              </button>
            </div>
            {promoMsg && <p className="text-[11px] text-[#8B6508] mb-3">{promoMsg}</p>}

            <div className="space-y-2 text-xs border-t border-outline-variant/25 pt-4 mb-5">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Bag Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#2d6a4f] font-medium">
                  <span>Promo ({appliedPromoCode})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Shipping</span>
                <span>{shippingFee === 0 ? 'COMPLIMENTARY' : formatPrice(shippingFee)}</span>
              </div>
              {giftWrap && (
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Royal Gift Box</span>
                  <span>{formatPrice(giftFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold text-primary border-t border-outline-variant/25 pt-3">
                <span className="font-cinzel">Total Payable</span>
                <span className="font-price-lg">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#121110] text-[#F3E5AB] font-label-caps text-xs tracking-[0.2em] font-bold hover:bg-[#D4AF37] hover:text-black transition-colors shadow-lg mb-3"
            >
              PLACE ORDER · {formatPrice(grandTotal)}
            </button>

            <a
              href={createShopifyCheckout(cartItems)}
              target="_blank"
              rel="noreferrer"
              className="block text-center font-label-caps text-[9.5px] text-on-surface-variant hover:text-[#8B6508] underline"
            >
              Or continue via Shopify Storefront Express →
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
