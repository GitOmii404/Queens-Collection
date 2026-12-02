import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShopify } from '../context/ShopifyContext';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { customerSession, formatPrice } = useShopify();

  const order =
    (customerSession.orders || []).find((o) => o.id === orderId) ||
    (customerSession.orders || [])[0];

  if (!order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-headline-lg text-2xl text-primary mb-2">Order Not Found</h1>
        <Link to="/" className="px-6 py-3 bg-primary text-on-primary font-label-caps text-xs">
          RETURN HOME
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FCF9F8] min-h-screen py-10 sm:py-16 px-4 sm:px-8 lg:px-[2.5cm]">
      <div className="max-w-3xl mx-auto bg-white border border-[#D4AF37]/40 p-6 sm:p-10 shadow-xl">
        <div className="text-center border-b border-outline-variant/25 pb-6 mb-6">
          <span className="inline-flex w-14 h-14 rounded-full bg-[#FAF7F4] border border-[#D4AF37] items-center justify-center text-2xl mb-3">
            👑
          </span>
          <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.3em] uppercase font-bold block">
            THANK YOU FOR YOUR PATRONAGE
          </span>
          <h1 className="font-display-xl text-2xl sm:text-4xl text-primary mt-1">Order Confirmed</h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-2">
            Order <strong className="text-primary">{order.id}</strong> placed on {order.date}. Tracking ID:{' '}
            <strong className="text-primary">{order.trackingNumber}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#FAF7F4] p-4 border border-outline-variant/20 mb-6">
          <div>
            <span className="font-label-caps text-[9.5px] text-[#8B6508] font-bold block mb-1">DELIVERING TO</span>
            <p className="font-semibold text-primary">{order.shippingAddress?.fullName}</p>
            <p className="text-on-surface-variant">
              {order.shippingAddress?.line1}, {order.shippingAddress?.city}, {order.shippingAddress?.state} -{' '}
              {order.shippingAddress?.pincode}
            </p>
            <p className="text-on-surface-variant">{order.shippingAddress?.phone}</p>
          </div>
          <div>
            <span className="font-label-caps text-[9.5px] text-[#8B6508] font-bold block mb-1">PAYMENT & STATUS</span>
            <p className="font-semibold text-primary">{order.paymentMethod}</p>
            <p className="text-[#2d6a4f] font-medium mt-0.5">{order.status}</p>
            {order.giftWrap && <p className="text-on-surface-variant mt-1">🎁 Includes Royal Gift Box</p>}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <h2 className="font-label-caps text-xs text-primary font-semibold tracking-wider">ATELIER ITEMS</h2>
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 border-b border-outline-variant/15 pb-3">
              <img src={item.image} alt={item.name} className="w-12 h-16 object-cover flex-none" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-primary truncate">{item.name}</p>
                <p className="text-[10px] font-label-caps text-on-surface-variant">
                  Qty {item.quantity} · {item.selectedSize}
                  {item.selectedBlouse ? ` · Blouse: ${item.selectedBlouse}` : ''}
                </p>
              </div>
              <span className="font-price-lg text-xs font-semibold">{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center border-t border-outline-variant/25 pt-4 mb-8">
          <span className="font-cinzel text-base font-semibold text-primary">Total Paid</span>
          <span className="font-price-lg text-lg font-bold text-primary">{formatPrice(order.total)}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to={`/track-order?id=${order.id}`}
            className="py-3.5 bg-[#121110] text-[#D4AF37] font-label-caps text-xs tracking-widest text-center font-semibold hover:bg-[#8B6508] hover:text-white transition-colors"
          >
            TRACK THIS ORDER
          </Link>
          <Link
            to="/women"
            className="py-3.5 border border-primary text-primary font-label-caps text-xs tracking-widest text-center hover:bg-primary hover:text-on-primary transition-colors"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    </div>
  );
}
