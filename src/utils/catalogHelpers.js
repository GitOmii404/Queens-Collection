// Shared merchandising, variant, review, delivery, and promo helpers

export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', rate: 1, label: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', rate: 0.012, label: 'USD ($)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0095, label: 'GBP (£)' }
};

export function formatCurrency(inrAmount, currencyCode = 'INR') {
  const cfg = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const converted = Math.round((Number(inrAmount) || 0) * cfg.rate);
  if (currencyCode === 'INR') {
    return `₹${converted.toLocaleString('en-IN')}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export const PROMO_CODES = {
  WELCOME250: {
    code: 'WELCOME250',
    type: 'flat',
    value: 250,
    minSubtotal: 0,
    label: '₹250 First-Order Welcome'
  },
  WELCOME10: {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    label: '10% First-Order Welcome'
  },
  QUEEN10: {
    code: 'QUEEN10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    label: '10% Royal Privilege Off'
  },
  ROYAL500: {
    code: 'ROYAL500',
    type: 'flat',
    value: 500,
    minSubtotal: 2500,
    label: '₹500 Off Orders ₹2,500+'
  },
  FESTIVE15: {
    code: 'FESTIVE15',
    type: 'percent',
    value: 15,
    minSubtotal: 4000,
    label: '15% Festive Edit Off'
  }
};

export function evaluatePromoCode(codeInput, subtotal) {
  const normalized = (codeInput || '').trim().toUpperCase();
  if (!normalized) {
    return { valid: false, discount: 0, message: 'Enter a promo code.' };
  }
  const promo = PROMO_CODES[normalized];
  if (!promo) {
    return { valid: false, discount: 0, message: 'Code not recognized. Try WELCOME10, QUEEN10, ROYAL500, or FESTIVE15.' };
  }
  if (subtotal < promo.minSubtotal) {
    return {
      valid: false,
      discount: 0,
      message: `${promo.code} requires a minimum bag of ₹${promo.minSubtotal.toLocaleString('en-IN')}.`
    };
  }
  const discount =
    promo.type === 'percent'
      ? Math.round((subtotal * promo.value) / 100)
      : Math.min(subtotal, promo.value);
  return {
    valid: true,
    code: promo.code,
    label: promo.label,
    discount,
    message: `${promo.code} applied — ${promo.label}`
  };
}

export const BLOUSE_STITCHING_FEE = 650;
export const FALL_PICO_FEE = 250;

export function buildCartItem(product, options = {}) {
  const isApparel = product.category === 'Kurtis & Suits' || product.category === "Men's Ethnic";
  const isSaree = product.category === 'Sarees';

  const selectedSize = options.selectedSize || (isApparel ? 'M' : isSaree ? 'Free Size' : 'One Size');
  const selectedBlouse = isSaree ? (options.selectedBlouse || 'UNSTITCHED') : null;
  const includeFallPico = isSaree ? Boolean(options.includeFallPico) : false;
  const selectedColor = options.selectedColor || product.colour || '';
  const customMeasurements = options.customMeasurements || null;

  const extraBlouse = selectedBlouse === 'STITCHED' ? BLOUSE_STITCHING_FEE : 0;
  const extraFallPico = includeFallPico ? FALL_PICO_FEE : 0;
  const unitPrice = product.price + extraBlouse + extraFallPico;

  const cartKey = [
    product.id,
    selectedSize,
    selectedBlouse || 'NA',
    includeFallPico ? 'FP' : 'NOFP',
    selectedColor || 'DEF',
    customMeasurements ? 'CUSTOM' : 'STD'
  ].join('__');

  return {
    ...product,
    cartKey,
    basePrice: product.price,
    price: unitPrice,
    selectedSize,
    selectedBlouse,
    includeFallPico,
    selectedColor,
    customMeasurements,
    quantity: options.quantity || 1
  };
}

export function getProductSizes(product) {
  if (!product) return [];
  if (product.category === 'Kurtis & Suits') {
    return [
      { label: 'XS', stock: 3, chest: '34"' },
      { label: 'S', stock: 5, chest: '36"' },
      { label: 'M', stock: 6, chest: '38"' },
      { label: 'L', stock: 4, chest: '40"' },
      { label: 'XL', stock: 2, chest: '42"' },
      { label: 'XXL', stock: 3, chest: '44"' }
    ];
  }
  if (product.category === "Men's Ethnic") {
    return [
      { label: 'S (36)', stock: 4, chest: '38"' },
      { label: 'M (38)', stock: 6, chest: '40"' },
      { label: 'L (40)', stock: 5, chest: '42"' },
      { label: 'XL (42)', stock: 3, chest: '44"' },
      { label: 'XXL (44)', stock: 2, chest: '46"' }
    ];
  }
  if (product.category === 'Sarees') {
    return [{ label: 'Free Size (5.5m + 0.8m Blouse)', stock: 4 }];
  }
  return [{ label: 'One Size', stock: 5 }];
}

export function getProductStockMeta(product) {
  if (!product) return { stockCount: 5, badge: 'In Stock', dispatchText: 'Ships in 24–48 hrs' };
  const seed = product.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const stockCount = (seed % 5) + 2; // 2 to 6 pieces (small-batch studio)
  const isCustomOrFestive = product.tier === 'Festive' && product.price >= 5000;
  return {
    stockCount,
    badge: stockCount <= 3 ? `Only ${stockCount} left in small batch` : 'Ready to Dispatch',
    dispatchText: isCustomOrFestive ? 'Hand-finished · Ships in 2–3 days' : 'In Stock · Ships within 24 hours'
  };
}

export function getProductGallery(product) {
  if (!product) return [];
  const base = Array.isArray(product.gallery) && product.gallery.length > 0 ? [...product.gallery] : [product.image];
  return [...new Set(base.filter(Boolean))];
}

export function getColorSiblings(product, allProducts) {
  if (!product || !allProducts) return [];
  if (product.editTag) {
    const sameCollection = allProducts.filter(
      (p) => p.editTag === product.editTag && p.category === product.category && p.gender === product.gender && p.colourHex
    );
    if (sameCollection.length > 1) return sameCollection;
  }
  return allProducts
    .filter((p) => p.category === product.category && p.gender === product.gender && p.colourHex)
    .slice(0, 5);
}

const DEFAULT_REVIEWERS = [
  { author: 'Meenakshi Iyer', city: 'Bengaluru', fit: 'True to Size', verified: true, date: '18 Oct 2026', comment: 'The cotton weave feels feather-light even in humid weather. Stitching and finishing look truly boutique-made.' },
  { author: 'Riya Malhotra', city: 'New Delhi', fit: 'True to Size', verified: true, date: '04 Nov 2026', comment: 'Color looks even richer in natural daylight than in photos. Received compliments all evening.' },
  { author: 'Siddharth Kulkarni', city: 'Pune', fit: 'Relaxed Fit', verified: true, date: '22 Sep 2026', comment: 'Super breathable fabric and crisp collar structure. Easy exchange policy gave us peace of mind.' },
  { author: 'Ananya Chatterjee', city: 'Kolkata', fit: 'True to Size', verified: true, date: '11 Nov 2026', comment: 'Loved the custom blouse stitching alignment—no last-minute tailor visits needed before the ceremony.' }
];

export function getProductReviews(product) {
  if (!product) return { average: 4.9, total: 24, trueToSizePct: 92, items: [] };
  const seed = product.id.length;
  const items = DEFAULT_REVIEWERS.map((r, idx) => ({
    id: `${product.id}-rev-${idx}`,
    rating: idx === 2 && seed % 2 === 0 ? 4 : 5,
    ...r,
    title: idx === 0 ? `Gorgeous ${product.fabric?.split(' ')[0] || 'atelier'} finish` : idx === 1 ? 'Worth every rupee' : idx === 2 ? 'Comfortable all day' : 'Perfect festive drape'
  }));
  return {
    average: product.rating || 4.9,
    total: product.reviewsCount || 28,
    trueToSizePct: 91 + (seed % 7),
    items
  };
}

export function checkPincodeServiceability(rawPin) {
  const pin = (rawPin || '').trim();
  if (!/^\d{6}$/.test(pin)) {
    return {
      valid: false,
      message: 'Please enter a valid 6-digit Indian pincode (e.g. 110001, 400001, 560001).'
    };
  }
  const firstDigit = pin[0];
  const isMetro = ['1', '2', '4', '5', '6'].includes(firstDigit);
  const daysMin = isMetro ? 2 : 4;
  const daysMax = isMetro ? 4 : 6;
  const estDate = new Date();
  estDate.setDate(estDate.getDate() + daysMax);
  const formatted = estDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

  return {
    valid: true,
    pincode: pin,
    codAvailable: true,
    daysRange: `${daysMin}–${daysMax} business days`,
    estimatedBy: formatted,
    message: `Delivery to ${pin} by ${formatted} (${daysMin}–${daysMax} days) · COD & 7-Day Exchange eligible.`
  };
}

export const PATRON_GALLERY = [
  {
    id: 'patron-1',
    patronName: 'Aaradhya V.',
    city: 'Jaipur',
    occasion: 'Sangeet Evening',
    image: '/images/saree-zari-wine.jpg',
    caption: 'Draped the Begum Wine Zari Booti Linen-Silk Saree for our sangeet night.',
    productId: 'saree-zari-wine'
  },
  {
    id: 'patron-2',
    patronName: 'Kavya S.',
    city: 'New Delhi',
    occasion: 'Haldi Ceremony',
    image: '/images/kurti-vanya-mustard.jpg',
    caption: 'Twinned in the Vanya Haldi Mustard 3-Piece Cotton Suit Set.',
    productId: 'kurti-vanya-mustard'
  },
  {
    id: 'patron-3',
    patronName: 'Nandini M.',
    city: 'Mumbai',
    occasion: 'Evening Pooja',
    image: '/images/saree-vanya-purple.jpg',
    caption: 'Featherlight Jamun Purple Mulmul saree—zero stiffness and effortless pleats.',
    productId: 'saree-vanya-purple'
  },
  {
    id: 'patron-4',
    patronName: 'Rohan K.',
    city: 'Udaipur',
    occasion: 'Festive Dinner',
    image: '/images/men-zari-terracotta.jpg',
    caption: 'Crisp Terracotta Nawab Zari Booti kurta tailored for festive evenings.',
    productId: 'men-zari-terracotta'
  }
];
