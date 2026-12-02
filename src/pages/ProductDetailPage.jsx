import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useShopify } from '../context/ShopifyContext';
import InteractiveCompleteTheLook from '../components/InteractiveCompleteTheLook';
import SizeGuideModal from '../components/SizeGuideModal';
import CustomMeasurementModal from '../components/CustomMeasurementModal';
import ProductCard from '../components/ProductCard';
import {
  BLOUSE_STITCHING_FEE,
  FALL_PICO_FEE,
  checkPincodeServiceability,
  getColorSiblings,
  getProductGallery,
  getProductReviews,
  getProductSizes,
  getProductStockMeta
} from '../utils/catalogHelpers';

export default function ProductDetailPage({
  product,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistItems = [],
  onOpenFindYourLook,
  onOpenAppointment
}) {
  const { id } = useParams();
  const reviewsRef = useRef(null);

  const {
    trackProductView,
    formatPrice,
    recentlyViewed,
    userReviews,
    submitProductReview
  } = useShopify();

  const currentProduct = (id ? PRODUCTS.find((p) => p.id === id) : null) || product || PRODUCTS[0];
  const isWishlisted = wishlistItems?.some((i) => i.id === currentProduct.id) ?? false;

  const gallery = getProductGallery(currentProduct);
  const sizes = getProductSizes(currentProduct);
  const stockMeta = getProductStockMeta(currentProduct);
  const siblings = getColorSiblings(currentProduct, PRODUCTS);
  const baseReviewData = getProductReviews(currentProduct);
  const extraReviews = userReviews[currentProduct.id] || [];
  const allReviews = [...extraReviews, ...baseReviewData.items];

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [drapePreviewMode, setDrapePreviewMode] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [selectedColor, setSelectedColor] = useState(currentProduct.colour || '');
  const [selectedSize, setSelectedSize] = useState(sizes[1]?.label || sizes[0]?.label || 'M');
  const [selectedBlouse, setSelectedBlouse] = useState('UNSTITCHED');
  const [includeFallPico, setIncludeFallPico] = useState(false);
  const [customMeasurements, setCustomMeasurements] = useState(null);

  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isMeasurementModalOpen, setIsMeasurementModalOpen] = useState(false);
  const [measurementMode, setMeasurementMode] = useState('garment');
  const [activeAccordion, setActiveAccordion] = useState('craft');

  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({ author: '', city: '', rating: 5, fit: 'True to Size', title: '', comment: '' });
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    if (currentProduct) {
      trackProductView(currentProduct);
      const nextSizes = getProductSizes(currentProduct);
      setSelectedSize(nextSizes[1]?.label || nextSizes[0]?.label || 'M');
      setSelectedColor(currentProduct.colour || '');
      setSelectedBlouse('UNSTITCHED');
      setIncludeFallPico(false);
      setCustomMeasurements(null);
      setActiveImgIndex(0);
      setDrapePreviewMode(false);
    }
  }, [currentProduct?.id]);

  const isApparel = currentProduct.category === 'Kurtis & Suits' || currentProduct.category === "Men's Ethnic";
  const isSaree = currentProduct.category === 'Sarees';

  const blouseExtra = isSaree && selectedBlouse === 'STITCHED' ? BLOUSE_STITCHING_FEE : 0;
  const fallPicoExtra = isSaree && includeFallPico ? FALL_PICO_FEE : 0;
  const liveUnitPrice = currentProduct.price + blouseExtra + fallPicoExtra;

  const handleAddConfiguredToCart = () => {
    onAddToCart(currentProduct, {
      selectedSize,
      selectedBlouse: isSaree ? selectedBlouse : null,
      includeFallPico: isSaree ? includeFallPico : false,
      selectedColor: selectedColor || currentProduct.colour,
      customMeasurements
    });
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    setPincodeStatus(checkPincodeServiceability(pincode));
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewForm.author || !reviewForm.comment) return;
    submitProductReview(currentProduct.id, reviewForm);
    setReviewForm({ author: '', city: '', rating: 5, fit: 'True to Size', title: '', comment: '' });
    setShowReviewForm(false);
  };

  const similarProducts = PRODUCTS.filter(
    (p) => p.id !== currentProduct.id && (p.category === currentProduct.category || p.tier === currentProduct.tier)
  ).slice(0, 4);

  const toggleAccordion = (key) => {
    setActiveAccordion(activeAccordion === key ? null : key);
  };

  return (
    <div className="flex flex-col w-full bg-background pb-20 md:pb-0">
      {/* Breadcrumb Navigation */}
      <div className="w-full bg-[#FAF7F4] border-b border-outline-variant/20 py-2 sm:py-3 px-4 sm:px-8 lg:px-[2.5cm]">
        <div className="max-w-[1840px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-label-caps tracking-wider sm:tracking-widest text-on-surface-variant overflow-x-auto no-scrollbar whitespace-nowrap">
            <Link to="/" className="hover:text-black transition-colors flex-none">HOME</Link>
            <span className="flex-none">/</span>
            <Link to={currentProduct.gender === 'Men' ? '/men' : '/women'} className="hover:text-black transition-colors flex-none">
              {currentProduct.gender === 'Men' ? "MEN'S ETHNIC" : 'WOMEN'}
            </Link>
            <span className="flex-none">/</span>
            <Link
              to={
                currentProduct.category === 'Sarees'
                  ? '/sarees'
                  : currentProduct.category === 'Kurtis & Suits'
                  ? '/kurtis'
                  : currentProduct.gender === 'Men'
                  ? '/men'
                  : '/basics'
              }
              className="hover:text-black transition-colors flex-none"
            >
              {currentProduct.subCategory || currentProduct.category}
            </Link>
            <span className="flex-none">/</span>
            <span className="text-[#8B6508] font-semibold truncate max-w-[150px] sm:max-w-none">{currentProduct.name}</span>
          </div>

          <button
            onClick={handleShare}
            className="flex items-center gap-1 font-label-caps text-[10px] text-primary hover:text-[#8B6508] flex-none"
          >
            <span className="material-symbols-outlined text-[15px]">share</span>
            <span className="hidden sm:inline">{copiedShare ? 'LINK COPIED' : 'SHARE'}</span>
          </button>
        </div>
      </div>

      <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] pt-6 sm:pt-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left Gallery (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4 lg:sticky lg:top-[116px]">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4">
              {/* Thumbnail Rail */}
              {(gallery.length > 1 || currentProduct.videoUrl) && (
                <div className="order-2 sm:order-1 sm:col-span-2 flex sm:flex-col gap-2 overflow-x-auto no-scrollbar">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveImgIndex(idx);
                        setDrapePreviewMode(false);
                      }}
                      className={`w-16 h-20 sm:w-full sm:h-24 flex-none overflow-hidden border transition-all ${
                        activeImgIndex === idx && !drapePreviewMode
                          ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                          : 'border-outline-variant/25 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${currentProduct.name} thumb ${idx + 1}`} className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                  <button
                    onClick={() => setDrapePreviewMode(true)}
                    className={`w-16 h-20 sm:w-full sm:h-24 flex-none border flex flex-col items-center justify-center gap-1 p-1 text-center transition-all ${
                      drapePreviewMode
                        ? 'bg-[#121110] text-[#D4AF37] border-[#D4AF37]'
                        : 'bg-[#FAF7F4] text-primary border-outline-variant/25 hover:border-black'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {currentProduct.videoUrl ? 'play_circle' : 'motion_photos_on'}
                    </span>
                    <span className="font-label-caps text-[8px] leading-tight">
                      {currentProduct.videoUrl ? 'RUNWAY REEL' : 'DRAPE MOTION'}
                    </span>
                  </button>
                </div>
              )}

              {/* Primary Stage */}
              <div
                onClick={() => !drapePreviewMode && setLightboxOpen(true)}
                className={`${
                  gallery.length > 1 || currentProduct.videoUrl ? 'order-1 sm:order-2 sm:col-span-10' : 'sm:col-span-12'
                } relative w-full aspect-[3/4] bg-surface-container-low overflow-hidden group ${
                  drapePreviewMode && currentProduct.videoUrl ? 'cursor-default' : 'cursor-zoom-in'
                } border border-outline-variant/15`}
              >
                {drapePreviewMode && currentProduct.videoUrl ? (
                  <>
                    <video
                      src={currentProduct.videoUrl}
                      autoPlay
                      loop
                      muted={videoMuted}
                      playsInline
                      controls={false}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 bg-[#121110]/90 border border-[#D4AF37]/50 text-[#F3E5AB] font-label-caps text-[9px] tracking-widest">
                        ATELIER RUNWAY REEL
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setVideoMuted((m) => !m);
                      }}
                      className="absolute bottom-3 left-3 px-3 py-1.5 bg-[#121110]/90 text-[#F3E5AB] font-label-caps text-[9px] tracking-widest flex items-center gap-1 border border-[#D4AF37]/40 hover:bg-[#D4AF37] hover:text-black transition-colors"
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {videoMuted ? 'volume_off' : 'volume_up'}
                      </span>
                      <span>{videoMuted ? 'UNMUTE' : 'MUTE'}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <img
                      src={gallery[activeImgIndex] || currentProduct.image}
                      alt={currentProduct.name}
                      className={`w-full h-full object-cover object-top transition-transform ease-out ${
                        drapePreviewMode
                          ? 'duration-[8000ms] scale-110 animate-pulse'
                          : 'duration-[1800ms] group-hover:scale-105'
                      }`}
                    />

                    {drapePreviewMode && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 flex flex-col justify-between p-4 sm:p-6 pointer-events-none">
                        <span className="self-start px-3 py-1 bg-[#121110]/90 border border-[#D4AF37]/50 text-[#F3E5AB] font-label-caps text-[9px] tracking-widest">
                          LIVE WEAVE & DRAPE SIMULATION
                        </span>
                        <div className="text-white">
                          <p className="font-cinzel text-base sm:text-lg">{currentProduct.fabric}</p>
                          <p className="font-body-md text-xs text-white/80 font-light mt-0.5">
                            {currentProduct.craft || 'Fluid fall with pre-washed comfort finish.'}
                          </p>
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxOpen(true);
                      }}
                      className="absolute bottom-3 right-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-primary font-label-caps text-[9px] tracking-widest flex items-center gap-1 shadow-sm hover:bg-[#121110] hover:text-[#D4AF37] transition-colors"
                    >
                      <span className="material-symbols-outlined text-[14px]">zoom_in</span>
                      ZOOM
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Product Details (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col pt-4 lg:pt-0">
            <div className="flex flex-col border-b border-outline-variant/30 pb-5 sm:pb-6 mb-5 sm:mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="font-label-caps text-[9px] px-2 py-0.5 bg-black text-white tracking-widest uppercase">
                  {currentProduct.gender}
                </span>
                <span
                  className={`font-label-caps text-[8.5px] px-2 py-0.5 tracking-wider uppercase font-semibold ${
                    currentProduct.tier === 'Everyday Basic' ? 'bg-[#52b788] text-white' : 'bg-[#D4AF37] text-black'
                  }`}
                >
                  {currentProduct.tier}
                </span>
                <span className="font-label-caps text-[9px] px-2 py-0.5 bg-[#FAF7F4] border border-[#D4AF37]/40 text-[#8B6508] font-semibold">
                  {stockMeta.badge}
                </span>
              </div>

              <h1 className="font-headline-lg text-primary text-2xl sm:text-3xl md:text-4xl mb-2">{currentProduct.name}</h1>

              {/* Rating + Dispatch */}
              <div className="flex flex-wrap items-center gap-4 mb-3">
                <button
                  onClick={() => reviewsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-1.5 text-xs font-label-caps text-[#8B6508] hover:underline"
                >
                  <span className="text-sm">★★★★★</span>
                  <span className="font-bold">{baseReviewData.average}</span>
                  <span className="text-on-surface-variant">({baseReviewData.total + extraReviews.length} Verified Reviews)</span>
                </button>
                <span className="text-outline-variant">|</span>
                <span className="font-label-caps text-[10px] text-[#52b788] font-semibold">{stockMeta.dispatchText}</span>
              </div>

              {/* Dynamic Price */}
              <div className="flex items-baseline gap-3">
                <p className="font-price-lg text-primary text-2xl sm:text-3xl font-semibold">{formatPrice(liveUnitPrice)}</p>
                {(blouseExtra > 0 || fallPicoExtra > 0) && (
                  <span className="font-label-caps text-[10px] text-[#8B6508]">
                    (Base {formatPrice(currentProduct.price)} + Atelier Add-ons)
                  </span>
                )}
              </div>
              <p className="font-body-md text-[11px] text-on-surface-variant mt-1">Inclusive of all taxes · Complimentary India shipping over {formatPrice(5000)}</p>

              <p className="font-body-md text-on-surface-variant mt-4 leading-relaxed text-xs sm:text-sm font-light">
                {currentProduct.description}
              </p>
            </div>

            {/* Colourway / Shade Selector */}
            {Array.isArray(currentProduct.availableColors) && currentProduct.availableColors.length > 1 ? (
              <div className="mb-5 pb-5 border-b border-outline-variant/25">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="font-label-caps text-primary text-[10px] font-semibold tracking-widest">
                    SELECT SHADE: <span className="text-[#8B6508]">{selectedColor}</span>
                  </span>
                  <span className="font-label-caps text-[9.5px] text-on-surface-variant">
                    {currentProduct.availableColors.length} SHADES AVAILABLE
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentProduct.availableColors.map((clr) => (
                    <button
                      key={clr.name}
                      type="button"
                      onClick={() => setSelectedColor(clr.name)}
                      className={`px-3 py-2 border flex items-center gap-2 font-label-caps text-[10px] tracking-wider transition-all ${
                        selectedColor === clr.name
                          ? 'bg-[#121110] text-[#D4AF37] border-[#121110] font-semibold shadow-sm'
                          : 'bg-white border-outline-variant/40 text-primary hover:border-black'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 flex-none"
                        style={{ backgroundColor: clr.hex }}
                      />
                      <span>{clr.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : siblings.length > 1 ? (
              <div className="mb-5 pb-5 border-b border-outline-variant/25">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-label-caps text-primary text-[10px] font-semibold tracking-widest">
                    SHADE: <span className="text-[#8B6508]">{currentProduct.colour}</span>
                  </span>
                  <span className="font-label-caps text-[9.5px] text-on-surface-variant">{siblings.length} ATELIER SHADES</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {siblings.map((sib) => (
                    <button
                      key={sib.id}
                      onClick={() => onSelectProduct && onSelectProduct(sib)}
                      title={sib.colour}
                      className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        sib.id === currentProduct.id ? 'border-[#121110] scale-110 ring-2 ring-[#D4AF37]' : 'border-white shadow hover:scale-105'
                      }`}
                      style={{ backgroundColor: sib.colourHex }}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {/* Selectors */}
            <div className="flex flex-col gap-5 mb-6 border-b border-outline-variant/30 pb-6">
              {isApparel && (
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="font-label-caps text-primary text-xs font-semibold">SELECT SIZE</span>
                    <button
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="font-label-caps text-[#8B6508] text-[10px] tracking-wider font-semibold underline flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">straighten</span>
                      SIZE GUIDE
                    </button>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {sizes.map((sz) => (
                      <button
                        key={sz.label}
                        onClick={() => setSelectedSize(sz.label)}
                        className={`min-w-[46px] px-2.5 h-11 border font-label-caps text-xs flex flex-col items-center justify-center transition-all ${
                          selectedSize === sz.label
                            ? 'bg-primary text-on-primary font-bold border-primary'
                            : 'border-outline-variant hover:border-black text-on-surface'
                        }`}
                      >
                        <span>{sz.label.split(' ')[0]}</span>
                        {sz.stock <= 2 && <span className="text-[7px] text-[#D4AF37]">{sz.stock} left</span>}
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        setSelectedSize('CUSTOM');
                        setMeasurementMode('garment');
                        setIsMeasurementModalOpen(true);
                      }}
                      className={`px-3.5 h-11 border font-label-caps text-[10px] flex items-center justify-center gap-1 transition-all ${
                        selectedSize === 'CUSTOM'
                          ? 'bg-[#8B6508] text-white font-bold border-[#8B6508]'
                          : 'border-outline-variant hover:border-black text-on-surface'
                      }`}
                    >
                      <span>✂️ CUSTOM FIT</span>
                    </button>
                  </div>
                  {selectedSize === 'CUSTOM' && (
                    <div className="mt-2.5 p-2.5 bg-[#FAF7F4] border border-[#D4AF37]/40 flex justify-between items-center text-[11px]">
                      <span className="text-primary">
                        {customMeasurements
                          ? `Applied: Bust ${customMeasurements.bust}", Waist ${customMeasurements.waist}", Length ${customMeasurements.kurtaLength}"`
                          : 'Tailored to your saved profile measurements'}
                      </span>
                      <button
                        onClick={() => {
                          setMeasurementMode('garment');
                          setIsMeasurementModalOpen(true);
                        }}
                        className="font-label-caps text-[9.5px] text-[#8B6508] underline font-semibold"
                      >
                        EDIT
                      </button>
                    </div>
                  )}
                </div>
              )}

              {isSaree && (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-label-caps text-primary text-xs font-semibold">BLOUSE OPTION</span>
                      <button
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="font-label-caps text-[#8B6508] text-[10px] underline font-semibold"
                      >
                        BLOUSE SIZE GUIDE
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setSelectedBlouse('UNSTITCHED')}
                        className={`border py-3 px-3 sm:px-4 font-label-caps text-xs text-center transition-colors ${
                          selectedBlouse === 'UNSTITCHED'
                            ? 'border-primary bg-primary text-on-primary font-semibold'
                            : 'border-outline-variant text-on-surface-variant hover:border-primary'
                        }`}
                      >
                        UNSTITCHED (INCL.)
                      </button>
                      <button
                        onClick={() => {
                          setSelectedBlouse('STITCHED');
                          setMeasurementMode('blouse');
                          setIsMeasurementModalOpen(true);
                        }}
                        className={`border py-3 px-3 sm:px-4 font-label-caps text-xs text-center transition-colors ${
                          selectedBlouse === 'STITCHED'
                            ? 'border-[#8B6508] bg-[#8B6508] text-white font-semibold'
                            : 'border-outline-variant text-on-surface-variant hover:border-primary'
                        }`}
                      >
                        STITCHED (+{formatPrice(BLOUSE_STITCHING_FEE)})
                      </button>
                    </div>
                    {selectedBlouse === 'STITCHED' && (
                      <div className="mt-2 p-2.5 bg-[#FAF7F4] border border-[#D4AF37]/40 flex justify-between items-center text-[11px]">
                        <span className="text-primary">
                          {customMeasurements
                            ? `${customMeasurements.neckStyle} · Bust ${customMeasurements.bust}", Length ${customMeasurements.blouseLength}"`
                            : 'Add your custom blouse measurements'}
                        </span>
                        <button
                          onClick={() => {
                            setMeasurementMode('blouse');
                            setIsMeasurementModalOpen(true);
                          }}
                          className="font-label-caps text-[9.5px] text-[#8B6508] underline font-semibold"
                        >
                          {customMeasurements ? 'EDIT' : 'ENTER SIZES'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Fall & Pico Add-on */}
                  <label className="flex items-center justify-between p-3 border border-outline-variant/30 bg-[#FAF7F4] cursor-pointer hover:border-[#D4AF37]">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={includeFallPico}
                        onChange={(e) => setIncludeFallPico(e.target.checked)}
                        className="w-4 h-4 accent-[#8B6508]"
                      />
                      <div>
                        <span className="font-label-caps text-[10px] text-primary font-semibold block">
                          ADD HAND-HEMMED FALL & PICO
                        </span>
                        <span className="font-body-md text-[11px] text-on-surface-variant font-light">
                          Ready-to-drape finishing by our home tailors
                        </span>
                      </div>
                    </div>
                    <span className="font-price-lg text-xs font-semibold text-[#8B6508]">+{formatPrice(FALL_PICO_FEE)}</span>
                  </label>
                </div>
              )}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col gap-3 mb-6">
              <button
                onClick={handleAddConfiguredToCart}
                className="w-full bg-[#121110] text-[#F3E5AB] font-label-caps py-3.5 sm:py-4 tracking-widest text-xs hover:bg-[#D4AF37] hover:text-black transition-colors border border-[#D4AF37]/40 shadow-lg btn-gold-shimmer"
              >
                ADD TO SHOPPING BAG · {formatPrice(liveUnitPrice)}
              </button>

              <button
                onClick={() => onToggleWishlist(currentProduct)}
                className={`w-full border border-primary font-label-caps py-3 sm:py-3.5 tracking-widest text-xs flex items-center justify-center gap-2 transition-colors ${
                  isWishlisted ? 'bg-primary text-on-primary' : 'text-primary hover:bg-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {isWishlisted ? 'favorite' : 'favorite_border'}
                </span>
                {isWishlisted ? 'WISHLISTED' : 'ADD TO WISHLIST'}
              </button>

              <div className="grid grid-cols-2 gap-2 mt-1">
                <button
                  onClick={onOpenFindYourLook}
                  className="w-full border border-[#D4AF37]/50 text-[#8B6508] font-label-caps py-2.5 sm:py-3 tracking-widest text-[10px] flex items-center justify-center gap-1.5 hover:bg-[#D4AF37] hover:text-black transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
                  AI STYLING
                </button>

                <button
                  onClick={onOpenAppointment}
                  className="w-full border border-primary/40 text-primary font-label-caps py-2.5 sm:py-3 tracking-widest text-[10px] flex items-center justify-center gap-1.5 hover:bg-primary hover:text-on-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">calendar_month</span>
                  BOOK ATELIER
                </button>
              </div>
            </div>

            {/* Pincode Delivery & Return Checker */}
            <div className="p-4 bg-[#FAF7F4] border border-outline-variant/25 mb-6">
              <span className="font-label-caps text-[10px] text-primary font-semibold tracking-wider block mb-2">
                CHECK DELIVERY & COD AVAILABILITY
              </span>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode (e.g. 110001)"
                  className="flex-1 px-3 py-2 bg-white border border-outline-variant/40 text-xs focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary font-label-caps text-[10px] tracking-widest hover:bg-[#8B6508] transition-colors"
                >
                  CHECK
                </button>
              </form>
              {pincodeStatus && (
                <p className={`text-[11px] mt-2 ${pincodeStatus.valid ? 'text-[#2d6a4f] font-medium' : 'text-red-700'}`}>
                  {pincodeStatus.message}
                </p>
              )}
              <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-outline-variant/20 text-[10px] text-on-surface-variant font-label-caps">
                <span>🚚 Free ₹5,000+</span>
                <span>🔄 7-Day Exchange</span>
                <span>💵 COD Available</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="flex flex-col divide-y divide-outline-variant/30 border-t border-outline-variant/30">
              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('craft')}
                  className="w-full flex justify-between items-center font-label-caps text-primary text-xs tracking-widest text-left"
                >
                  THE CRAFT
                  <span className={`material-symbols-outlined transition-transform ${activeAccordion === 'craft' ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                {activeAccordion === 'craft' && (
                  <div className="pt-3 font-body-md text-on-surface-variant text-xs leading-relaxed animate-fade-in-up font-light">
                    {currentProduct.craftDetail || 'Every yard of this piece is handwoven by master artisans using traditional pit looms over weeks of precision craft.'}
                  </div>
                )}
              </div>

              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('details')}
                  className="w-full flex justify-between items-center font-label-caps text-primary text-xs tracking-widest text-left"
                >
                  FABRIC & DETAILS
                  <span className={`material-symbols-outlined transition-transform ${activeAccordion === 'details' ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                {activeAccordion === 'details' && (
                  <div className="pt-3 font-body-md text-on-surface-variant text-xs leading-relaxed animate-fade-in-up font-light">
                    <ul className="list-disc pl-4 space-y-1.5">
                      {currentProduct.fabricDetail ? (
                        currentProduct.fabricDetail.map((detail, i) => <li key={i}>{detail}</li>)
                      ) : (
                        <>
                          <li>100% Pure Handloom Weave</li>
                          <li>Tested Zari & Pre-washed yarns</li>
                          <li>Gentle Care / Dry Clean</li>
                        </>
                      )}
                    </ul>
                  </div>
                )}
              </div>

              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('care')}
                  className="w-full flex justify-between items-center font-label-caps text-primary text-xs tracking-widest text-left"
                >
                  CARE & 7-DAY EXCHANGE
                  <span className={`material-symbols-outlined transition-transform ${activeAccordion === 'care' ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                {activeAccordion === 'care' && (
                  <div className="pt-3 font-body-md text-on-surface-variant text-xs leading-relaxed animate-fade-in-up font-light">
                    Store wrapped in unbleached muslin cloth away from direct sunlight. Unused pieces with tags are eligible for complimentary 7-day size exchange or store credit.
                  </div>
                )}
              </div>

              {/* Coordinated Couple Edition Card */}
              {currentProduct.matchingPairId &&
                (() => {
                  const matchingPair = PRODUCTS.find((p) => p.id === currentProduct.matchingPairId);
                  if (!matchingPair) return null;
                  return (
                    <div className="mt-6 p-4 sm:p-5 bg-[#FCF8F3] border border-[#D4AF37]/40 rounded-sm shadow-sm">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[#D4AF37] text-base">👑</span>
                        <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] uppercase font-bold">
                          COORDINATED COUPLE EDITION
                        </span>
                      </div>
                      <p className="font-body-md text-xs text-primary/80 mb-3 font-light leading-relaxed">
                        Twin together in matching artisan motifs! Tailored from identical {currentProduct.fabric}.
                      </p>
                      <div className="flex items-center gap-3 bg-white p-2.5 border border-outline-variant/20 hover:border-[#D4AF37] transition-all">
                        <img
                          src={matchingPair.image}
                          alt={matchingPair.name}
                          className="w-14 h-18 sm:w-16 sm:h-20 object-cover flex-none bg-[#FAF7F4]"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="font-label-caps text-[8.5px] text-[#888] tracking-wider block uppercase">
                            {matchingPair.gender === 'Men' ? "MEN'S MATCHING KURTA" : "WOMEN'S MATCHING KURTI SET"}
                          </span>
                          <h4 className="font-cinzel text-xs text-primary font-semibold truncate">{matchingPair.name}</h4>
                          <span className="font-price-lg text-primary text-xs font-semibold block mt-0.5">
                            {formatPrice(matchingPair.price)}
                          </span>
                        </div>
                        <button
                          onClick={() => onSelectProduct && onSelectProduct(matchingPair)}
                          className="px-3 py-1.5 bg-primary text-white font-label-caps text-[9px] tracking-wider font-semibold hover:bg-[#8B6508] transition-colors flex-none"
                        >
                          VIEW LOOK →
                        </button>
                      </div>
                    </div>
                  );
                })()}
            </div>
          </div>
        </div>

        {/* COMPLETE THE LOOK */}
        <InteractiveCompleteTheLook
          anchorProduct={currentProduct}
          onSelectProduct={onSelectProduct}
          onAddToCart={onAddToCart}
          onQuickView={onQuickView || (() => {})}
        />

        {/* VERIFIED PATRON REVIEWS & FIT FEEDBACK */}
        <section ref={reviewsRef} className="mt-12 pt-10 border-t border-outline-variant/30">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
            <div>
              <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] uppercase font-semibold block mb-1">
                VERIFIED PATRON FEEDBACK
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl text-primary">
                Reviews & Fit Consensus ({baseReviewData.total + extraReviews.length})
              </h2>
            </div>

            <button
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="px-5 py-2.5 border border-primary text-primary font-label-caps text-[10px] tracking-widest hover:bg-primary hover:text-on-primary transition-colors"
            >
              {showReviewForm ? 'CANCEL REVIEW' : 'WRITE A REVIEW'}
            </button>
          </div>

          {/* Summary Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#FAF7F4] border border-outline-variant/25 p-5 mb-6">
            <div className="flex items-center gap-4">
              <span className="font-cinzel text-4xl text-primary font-semibold">{baseReviewData.average}</span>
              <div>
                <div className="text-[#D4AF37] text-sm">★★★★★</div>
                <p className="text-xs text-on-surface-variant">Based on {baseReviewData.total + extraReviews.length} patrons</p>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex justify-between text-[10px] font-label-caps mb-1">
                <span>FIT ACCURACY</span>
                <span className="text-[#8B6508] font-semibold">{baseReviewData.trueToSizePct}% TRUE TO SIZE</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-[#D4AF37]" style={{ width: `${baseReviewData.trueToSizePct}%` }} />
              </div>
            </div>
            <div className="flex flex-col justify-center text-xs text-on-surface-variant">
              <span className="font-label-caps text-[10px] text-primary font-semibold mb-0.5">QUALITY ASSURANCE</span>
              <span>98% would recommend our handloom & cambric cotton weaves.</span>
            </div>
          </div>

          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="bg-white border border-[#D4AF37]/40 p-5 sm:p-6 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={reviewForm.author}
                onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
                className="px-3 py-2.5 border border-outline-variant/40"
              />
              <input
                type="text"
                placeholder="City (e.g. Jaipur)"
                value={reviewForm.city}
                onChange={(e) => setReviewForm({ ...reviewForm, city: e.target.value })}
                className="px-3 py-2.5 border border-outline-variant/40"
              />
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="px-3 py-2.5 border border-outline-variant/40"
              >
                <option value={5}>5 Stars — Loved It</option>
                <option value={4}>4 Stars — Very Good</option>
                <option value={3}>3 Stars — Good</option>
              </select>
              <select
                value={reviewForm.fit}
                onChange={(e) => setReviewForm({ ...reviewForm, fit: e.target.value })}
                className="px-3 py-2.5 border border-outline-variant/40"
              >
                <option value="True to Size">Fit: True to Size</option>
                <option value="Relaxed Fit">Fit: Slightly Relaxed</option>
                <option value="Snug Fit">Fit: Slightly Snug</option>
              </select>
              <input
                type="text"
                placeholder="Review headline"
                value={reviewForm.title}
                onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                className="sm:col-span-2 px-3 py-2.5 border border-outline-variant/40"
              />
              <textarea
                rows="3"
                required
                placeholder="Share how the fabric, drape, or fit felt..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="sm:col-span-2 px-3 py-2.5 border border-outline-variant/40"
              />
              <button
                type="submit"
                className="sm:col-span-2 py-3 bg-[#121110] text-[#D4AF37] font-label-caps text-xs tracking-widest font-semibold"
              >
                SUBMIT VERIFIED REVIEW
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allReviews.map((rev) => (
              <div key={rev.id} className="bg-white p-5 border border-outline-variant/20">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-[#D4AF37] text-xs">{'★'.repeat(rev.rating)}</div>
                    <h4 className="font-cinzel text-sm text-primary font-semibold mt-0.5">{rev.title || 'Verified Patron Review'}</h4>
                  </div>
                  <span className="font-label-caps text-[9px] px-2 py-0.5 bg-[#FAF7F4] text-[#8B6508] border border-outline-variant/25">
                    {rev.fit}
                  </span>
                </div>
                <p className="font-body-md text-xs text-on-surface-variant font-light leading-relaxed mb-3">"{rev.comment}"</p>
                <div className="flex justify-between text-[10px] font-label-caps text-on-surface-variant">
                  <span>{rev.author}{rev.city ? ` · ${rev.city}` : ''} · ✓ Verified</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SIMILAR & RECENTLY VIEWED */}
        {similarProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-outline-variant/30">
            <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] uppercase font-semibold block mb-1">
              CURATED FOR YOU
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl text-primary mb-6">Similar Atelier Pieces</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {similarProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onSelectProduct={onSelectProduct}
                  onQuickView={onQuickView || (() => {})}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlistItems.some((w) => w.id === item.id)}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </section>
        )}

        {recentlyViewed.filter((r) => r.id !== currentProduct.id).length > 0 && (
          <section className="mt-12 pt-10 border-t border-outline-variant/30">
            <h2 className="font-headline-md text-xl sm:text-2xl text-primary mb-5">Recently Viewed</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {recentlyViewed
                .filter((r) => r.id !== currentProduct.id)
                .slice(0, 4)
                .map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    onSelectProduct={onSelectProduct}
                    onQuickView={onQuickView || (() => {})}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={wishlistItems.some((w) => w.id === item.id)}
                    onAddToCart={onAddToCart}
                  />
                ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white p-2 hover:text-[#D4AF37]"
            aria-label="Close zoom"
          >
            <span className="material-symbols-outlined text-[28px]">close</span>
          </button>
          <img
            src={gallery[activeImgIndex] || currentProduct.image}
            alt={currentProduct.name}
            className="max-h-[90vh] max-w-full object-contain shadow-2xl"
          />
        </div>
      )}

      {/* Mobile Sticky Add to Bag Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0C0B0A]/95 backdrop-blur-md border-t border-[#D4AF37]/30 px-3 py-2.5 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src={currentProduct.image} alt={currentProduct.name} className="w-9 h-11 object-cover rounded-sm flex-none bg-[#1a1a1a]" />
          <div className="min-w-0">
            <h4 className="font-body-md text-[#FCF9F8] font-medium text-xs truncate max-w-[130px]">{currentProduct.name}</h4>
            <span className="font-price-lg text-[#D4AF37] text-xs font-semibold">{formatPrice(liveUnitPrice)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-none">
          <button
            onClick={() => onToggleWishlist(currentProduct)}
            className={`w-9 h-9 border flex items-center justify-center rounded-sm transition-colors ${
              isWishlisted ? 'border-[#D4AF37] bg-[#D4AF37] text-black' : 'border-white/30 text-white hover:border-[#D4AF37]'
            }`}
            title="Save to Wishlist"
          >
            <span className="material-symbols-outlined text-[18px]">{isWishlisted ? 'favorite' : 'favorite_border'}</span>
          </button>

          <button
            onClick={handleAddConfiguredToCart}
            className="px-4 py-2 bg-[#D4AF37] text-black font-label-caps text-xs tracking-wider font-bold rounded-sm shadow-md active:scale-95 transition-transform"
          >
            ADD TO BAG
          </button>
        </div>
      </div>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        defaultTab={currentProduct.gender === 'Men' ? 'men' : 'women'}
      />

      <CustomMeasurementModal
        isOpen={isMeasurementModalOpen}
        onClose={() => setIsMeasurementModalOpen(false)}
        mode={measurementMode}
        onConfirm={(m) => setCustomMeasurements(m)}
      />
    </div>
  );
}
