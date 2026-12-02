import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { buildCartItem, evaluatePromoCode, formatCurrency } from '../utils/catalogHelpers';

const ShopifyContext = createContext();

const STORAGE_KEYS = {
  CART: 'qc_cart_v2',
  WISHLIST: 'qc_wishlist_v2',
  SAVED_LATER: 'qc_saved_later_v2',
  CUSTOMER: 'qc_customer_v2',
  RECENT_VIEWED: 'qc_recent_viewed_v2',
  RECENT_SEARCHES: 'qc_recent_searches_v2',
  CURRENCY: 'qc_currency_v2',
  REVIEWS: 'qc_user_reviews_v2',
  VIP_CODE: 'qc_vip_code_v2'
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

const DEFAULT_CUSTOMER = {
  isLoggedIn: false,
  name: 'Guest Patron',
  email: 'guest@queenscollection.in',
  phone: '',
  addresses: [
    {
      id: 'addr-default',
      label: 'Home',
      fullName: 'Ananya Sharma',
      phone: '+91 98110 45210',
      line1: 'B-42, Greater Kailash Part I',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110048',
      isDefault: true
    }
  ],
  measurements: {
    bust: '36',
    waist: '30',
    hip: '39',
    shoulder: '14.5',
    blouseLength: '14.5',
    sleeveLength: '10',
    kurtaLength: '42',
    neckStyle: 'Sweetheart / Boat Neck',
    notes: ''
  },
  orders: [
    {
      id: 'QC-2026-8891',
      date: '14 Oct 2026',
      total: 6450,
      subtotal: 6450,
      discount: 0,
      shippingFee: 0,
      paymentMethod: 'UPI (Verified)',
      status: 'Delivered',
      timelineStep: 4,
      trackingNumber: 'BD-IN-99284102',
      shippingAddress: {
        fullName: 'Ananya Sharma',
        line1: 'B-42, Greater Kailash Part I',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110048',
        phone: '+91 98110 45210'
      },
      items: [
        {
          id: 'saree-7',
          name: 'The Royal Rani Berry Silk Brocade Saree',
          price: 6450,
          quantity: 1,
          selectedSize: 'Free Size',
          selectedBlouse: 'UNSTITCHED',
          image: '/images/saree-magenta-plum.jpg'
        }
      ],
      exchangeRequest: null
    }
  ]
};

export function ShopifyProvider({ children }) {
  const [shopifyConfig] = useState({
    storeDomain: 'queens-collection.myshopify.com',
    apiVersion: '2024-04',
    isReady: true
  });

  const [currency, setCurrency] = useState(() => readStorage(STORAGE_KEYS.CURRENCY, 'INR'));
  const [cartItems, setCartItems] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlistItems, setWishlistItems] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, []));
  const [savedForLater, setSavedForLater] = useState(() => readStorage(STORAGE_KEYS.SAVED_LATER, []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => readStorage(STORAGE_KEYS.RECENT_VIEWED, []));
  const [recentSearches, setRecentSearches] = useState(() => readStorage(STORAGE_KEYS.RECENT_SEARCHES, ['Banarasi Saree', 'Cotton Kurti', 'Couple Twinnings']));
  const [customerSession, setCustomerSession] = useState(() => readStorage(STORAGE_KEYS.CUSTOMER, DEFAULT_CUSTOMER));
  const [userReviews, setUserReviews] = useState(() => readStorage(STORAGE_KEYS.REVIEWS, {}));
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [vipClubCode, setVipClubCode] = useState(() => readStorage(STORAGE_KEYS.VIP_CODE, ''));

  useEffect(() => writeStorage(STORAGE_KEYS.CURRENCY, currency), [currency]);
  useEffect(() => writeStorage(STORAGE_KEYS.CART, cartItems), [cartItems]);
  useEffect(() => writeStorage(STORAGE_KEYS.WISHLIST, wishlistItems), [wishlistItems]);
  useEffect(() => writeStorage(STORAGE_KEYS.SAVED_LATER, savedForLater), [savedForLater]);
  useEffect(() => writeStorage(STORAGE_KEYS.RECENT_VIEWED, recentlyViewed), [recentlyViewed]);
  useEffect(() => writeStorage(STORAGE_KEYS.RECENT_SEARCHES, recentSearches), [recentSearches]);
  useEffect(() => writeStorage(STORAGE_KEYS.CUSTOMER, customerSession), [customerSession]);
  useEffect(() => writeStorage(STORAGE_KEYS.REVIEWS, userReviews), [userReviews]);
  useEffect(() => writeStorage(STORAGE_KEYS.VIP_CODE, vipClubCode), [vipClubCode]);

  const formatPrice = (inrAmount) => formatCurrency(inrAmount, currency);

  const trackProductView = (product) => {
    if (!product || !product.id) return;
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  const addSearchHistory = (term) => {
    const clean = (term || '').trim();
    if (!clean || clean.length < 2) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  };

  // Cart Actions with full variant support
  const addToCart = (product, options = {}) => {
    const lineItem = buildCartItem(product, options);
    setCartItems((prev) => {
      const existing = prev.find((item) => (item.cartKey || item.id) === lineItem.cartKey);
      if (existing) {
        return prev.map((item) =>
          (item.cartKey || item.id) === lineItem.cartKey
            ? { ...item, quantity: item.quantity + lineItem.quantity }
            : item
        );
      }
      return [...prev, lineItem];
    });
    return lineItem;
  };

  const updateCartQuantity = (cartKeyOrId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartKeyOrId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        (item.cartKey || item.id) === cartKeyOrId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const updateCartItemSize = (cartKeyOrId, newSize) => {
    setCartItems((prev) =>
      prev.map((item) =>
        (item.cartKey || item.id) === cartKeyOrId ? { ...item, selectedSize: newSize } : item
      )
    );
  };

  const removeFromCart = (cartKeyOrId) => {
    setCartItems((prev) => prev.filter((item) => (item.cartKey || item.id) !== cartKeyOrId));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedPromoCode('');
  };

  const moveToSavedForLater = (item) => {
    removeFromCart(item.cartKey || item.id);
    setSavedForLater((prev) => {
      const exists = prev.some((s) => (s.cartKey || s.id) === (item.cartKey || item.id));
      return exists ? prev : [item, ...prev];
    });
  };

  const moveSavedToCart = (item) => {
    setSavedForLater((prev) => prev.filter((s) => (s.cartKey || s.id) !== (item.cartKey || item.id)));
    addToCart(item, {
      selectedSize: item.selectedSize,
      selectedBlouse: item.selectedBlouse,
      includeFallPico: item.includeFallPico,
      selectedColor: item.selectedColor,
      customMeasurements: item.customMeasurements,
      quantity: 1
    });
  };

  const toggleWishlist = (product) => {
    let added = false;
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        added = false;
        return prev.filter((item) => item.id !== product.id);
      }
      added = true;
      return [product, ...prev];
    });
    return added;
  };

  // Auth & Profile Actions
  const loginPatron = ({ name, email, phone }) => {
    setCustomerSession((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: name || prev.name || 'Queen Patron',
      email: email || prev.email,
      phone: phone || prev.phone
    }));
  };

  const logoutPatron = () => {
    setCustomerSession((prev) => ({
      ...prev,
      isLoggedIn: false
    }));
  };

  const saveMeasurements = (measurements) => {
    setCustomerSession((prev) => ({
      ...prev,
      measurements: { ...prev.measurements, ...measurements }
    }));
  };

  const addAddress = (address) => {
    const newAddr = { ...address, id: `addr-${Date.now()}` };
    setCustomerSession((prev) => ({
      ...prev,
      addresses: [newAddr, ...(prev.addresses || [])]
    }));
    return newAddr;
  };

  const placeOrder = ({
    shippingAddress,
    deliveryMethod,
    paymentMethod,
    giftWrap,
    giftNote,
    promoCode
  }) => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const promoResult = promoCode ? evaluatePromoCode(promoCode, subtotal) : { valid: false, discount: 0 };
    const discount = promoResult.valid ? promoResult.discount : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shippingFee = deliveryMethod === 'express' ? 250 : afterDiscount >= 5000 ? 0 : 199;
    const giftFee = giftWrap ? 150 : 0;
    const total = afterDiscount + shippingFee + giftFee;

    const orderId = `QC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    const newOrder = {
      id: orderId,
      date: formattedDate,
      subtotal,
      discount,
      promoCode: promoResult.valid ? promoResult.code : null,
      shippingFee,
      giftFee,
      total,
      deliveryMethod,
      paymentMethod,
      giftWrap: Boolean(giftWrap),
      giftNote: giftNote || '',
      status: 'Confirmed · In Atelier Queue',
      timelineStep: 1,
      trackingNumber: `QC-TRK-${Math.floor(100000 + Math.random() * 899999)}`,
      shippingAddress,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedBlouse: item.selectedBlouse,
        includeFallPico: item.includeFallPico,
        customMeasurements: item.customMeasurements,
        image: item.image
      })),
      exchangeRequest: null
    };

    setCustomerSession((prev) => ({
      ...prev,
      orders: [newOrder, ...(prev.orders || [])]
    }));

    clearCart();
    return newOrder;
  };

  const requestOrderExchange = (orderId, { type, reason, notes }) => {
    setCustomerSession((prev) => ({
      ...prev,
      orders: (prev.orders || []).map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              exchangeRequest: {
                type,
                reason,
                notes,
                requestedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
                status: 'Pickup Scheduled (24–48 hrs)'
              }
            }
          : ord
      )
    }));
  };

  const submitProductReview = (productId, review) => {
    setUserReviews((prev) => ({
      ...prev,
      [productId]: [
        {
          id: `urev-${Date.now()}`,
          verified: true,
          date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          ...review
        },
        ...(prev[productId] || [])
      ]
    }));
  };

  const createShopifyCheckout = (items) => {
    const checkoutLineItems = items.map((item) => `${item.id}:${item.quantity}`).join(',');
    return `https://${shopifyConfig.storeDomain}/cart/${checkoutLineItems}`;
  };

  return (
    <ShopifyContext.Provider
      value={{
        shopifyConfig,
        currency,
        setCurrency,
        formatPrice,
        cartItems,
        wishlistItems,
        savedForLater,
        addToCart,
        updateCartQuantity,
        updateCartItemSize,
        removeFromCart,
        clearCart,
        moveToSavedForLater,
        moveSavedToCart,
        toggleWishlist,
        appliedPromoCode,
        setAppliedPromoCode,
        vipClubCode,
        setVipClubCode,
        recentlyViewed,
        trackProductView,
        recentSearches,
        addSearchHistory,
        customerSession,
        setCustomerSession,
        loginPatron,
        logoutPatron,
        saveMeasurements,
        addAddress,
        placeOrder,
        requestOrderExchange,
        userReviews,
        submitProductReview,
        createShopifyCheckout,
        allProducts: PRODUCTS
      }}
    >
      {children}
    </ShopifyContext.Provider>
  );
}

export function useShopify() {
  const context = useContext(ShopifyContext);
  if (!context) {
    throw new Error('useShopify must be used within a ShopifyProvider');
  }
  return context;
}
