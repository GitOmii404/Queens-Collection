import React, { useState } from 'react';
import { calculateRecommendations } from '../utils/recommendationEngine';

export default function FindYourLookModal({ isOpen, onClose, onSelectProduct, onQuickView, onAddToCart, onToggleWishlist, wishlistItems, setActivePage }) {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    occasion: '',
    style: '',
    colour: '',
    category: ''
  });
  const [occasionFilter, setOccasionFilter] = useState('ALL');
  const [emailInput, setEmailInput] = useState('');
  const [savedEdit, setSavedEdit] = useState(false);
  const [shareSuccess, setShareSuccess] = useState('');

  if (!isOpen) return null;

  const isWishlisted = (id) => wishlistItems.some(item => item.id === id);

  const roomTitles = [
    "ENTER THE PALACE",
    "DISCOVER YOUR STYLE",
    "ENTER YOUR EDIT",
    "FIND YOUR PIECES"
  ];

  // 20 Occasion Cards in Strict Alphabetical Order (Featuring Women, Men & Children)
  const occasionOptions = [
    { 
      label: "ANNIVERSARY & RECEPTION", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-[3/4]",
      image: "/images/saree-champagne-gold.jpg" 
    },
    { 
      label: "BIRTHDAY & KIDS CELEBRATION", 
      tag: "CHILDREN", 
      aspect: "aspect-[4/3]",
      image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "BRUNCH & GARDEN HIGH-TEA", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-square",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "CASUAL WEEKEND OUTINGS", 
      tag: "MEN & KIDS", 
      aspect: "aspect-[4/5]",
      image: "/images/mens-casual-kurta.jpg" 
    },
    { 
      label: "COCKTAIL & EVENING SOIREE", 
      tag: "WOMEN", 
      aspect: "aspect-[4/3]",
      image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "COLLEGE & CAMPUS ETHNIC", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-[3/4]",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "DIWALI & POOJA CEREMONIES", 
      tag: "FAMILY & KIDS", 
      aspect: "aspect-[4/5]",
      image: "/images/hero-landscape.jpg" 
    },
    { 
      label: "ENGAGEMENT & ROKA", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-square",
      image: "/images/saree-magenta-plum.jpg" 
    },
    { 
      label: "EVERYDAY OFFICE & WORKWEAR", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-[3/4]",
      image: "/images/womens-indigo-kurti.jpg" 
    },
    { 
      label: "FAMILY TWINNING & GATHERINGS", 
      tag: "CHILDREN & FAMILY", 
      aspect: "aspect-[4/3]",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "FESTIVE & CULTURAL MEETS", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-[4/5]",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "HALDI & MEHNDI CEREMONY", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-square",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "KIDS ETHNIC SPECIAL", 
      tag: "CHILDREN", 
      aspect: "aspect-[3/4]",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "MEN'S ETHNIC & GROOMS", 
      tag: "MEN", 
      aspect: "aspect-[4/5]",
      image: "/images/mens-festive-kurta.jpg" 
    },
    { 
      label: "PUJA & MORNING RITUALS", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-[4/3]",
      image: "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "SANGEET & DANCE NIGHT", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-square",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85" 
    },
    { 
      label: "SUMMER COTTON BREEZE", 
      tag: "WOMEN & KIDS", 
      aspect: "aspect-[3/4]",
      image: "/images/womens-daily-saree.jpg" 
    },
    { 
      label: "TRADITIONAL TEMPLE VISITS", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-[4/5]",
      image: "/images/saree-maroon-heritage.jpg" 
    },
    { 
      label: "WEDDING GUEST & BRIDESMAIDS", 
      tag: "WOMEN & MEN", 
      aspect: "aspect-[4/3]",
      image: "/images/editorial-saree-landscape.jpg" 
    },
    { 
      label: "WORK-FROM-HOME LOUNGE ETHNIC", 
      tag: "MEN & WOMEN", 
      aspect: "aspect-square",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1000&q=85" 
    }
  ];

  const styleOptions = [
    { label: "TRADITIONAL", desc: "Timeless weaves, gold zari & heritage Kundan." },
    { label: "MODERN", desc: "Sleek silhouettes, metallic tissue & high-fashion cuts." },
    { label: "MINIMAL", desc: "Understated elegance, monochrome ivories & delicate drops." },
    { label: "ROYAL", desc: "Heavy Banarasi brocades, Nakshi gold & regal majesty." },
    { label: "BOLD", desc: "Deep emeralds, crimson silk velvet & statement jewels." },
    { label: "ROMANTIC", desc: "Soft pastels, pearl embellishments & fluid organza." },
    { label: "BOHEMIAN", desc: "Jaipur hand-block prints, earthy ajrakh & natural vegetable dyes." },
    { label: "HANDLOOM", desc: "Textured Chanderi, soft khadi slub & woven selvage edges." },
    { label: "FESTIVE", desc: "Radiant gota-patti, dazzling mirror-work & celebratory vibrancy." },
    { label: "FUSION", desc: "Indo-western drape skirts, tailored bundis & structured cuts." },
    { label: "VINTAGE", desc: "Heirloom Jamdani weaves, antique brass accents & nostalgia." },
    { label: "CASUAL", desc: "Breathable pure cottons, relaxed cuts & effortless daily comfort." },
    { label: "BRIDAL", desc: "Handcrafted zardozi, rich crimson velvet & heirloom trousseau." },
    { label: "MONOCHROME", desc: "Tone-on-tone chikankari, ivory drops & quiet luxury." },
    { label: "RESORT", desc: "Breezy indigo washes, lightweight mulmuls & holiday ease." },
    { label: "GENTLEMAN", desc: "Tailored slub cotton-linen kurtas, churidars & royal bandhgalas." }
  ];

  const colourOptions = [
    { label: "IVORY", hex: "#F8F6F0" },
    { label: "GOLD", hex: "#D4AF37" },
    { label: "RED", hex: "#8B0000" },
    { label: "ROSE", hex: "#E8C5C8" },
    { label: "EMERALD", hex: "#1B4D3E" },
    { label: "MIDNIGHT", hex: "#191970" },
    { label: "PASTEL", hex: "#D8BFD8" },
    { label: "JEWEL TONES", hex: "#4A0E17" },
    { label: "MUSTARD", hex: "#E1AD01" },
    { label: "SAFFRON", hex: "#FF9933" },
    { label: "TEAL", hex: "#005F73" },
    { label: "RUST", hex: "#C85A17" },
    { label: "MINT", hex: "#A3C1AD" },
    { label: "PURPLE", hex: "#4B0082" },
    { label: "PEACH", hex: "#F88379" },
    { label: "CHAMPAGNE", hex: "#F7E7CE" },
    { label: "INDIGO", hex: "#2E4A62" },
    { label: "CHARCOAL", hex: "#232323" },
    { label: "SILVER", hex: "#C0C0C0" },
    { label: "TURQUOISE", hex: "#40E0D0" },
    { label: "COPPER", hex: "#B87333" },
    { label: "RANI PINK", hex: "#C2185B" },
    { label: "OLIVE", hex: "#556B2F" },
    { label: "SKY BLUE", hex: "#90BCEB" }
  ];

  const categoryOptions = [
    { label: "SAREES", desc: "Handmade mulmul, handloom cotton & festive Banarasi silks." },
    { label: "KURTIS & SUITS", desc: "Hand-block cotton kurtis, straight sets & flared Anarkalis." },
    { label: "MEN'S ETHNIC", desc: "Everyday slub cotton kurtas, linen sets & Nehru bundis." },
    { label: "LEHENGAS & SETS", desc: "Handcrafted zardozi skirts, festive cholis & light drapes." },
    { label: "KIDS ETHNIC", desc: "Soft breathable dhoti sets, girl lehengas & family twins." },
    { label: "JEWELLERY", desc: "Temple Kundan chokers, Nakshi gold drops & antique bangles." },
    { label: "DUPATTAS & STOLES", desc: "Textured Chanderi weaves, kalamkari prints & organza wraps." },
    { label: "INDO-WESTERN", desc: "Pre-draped saree skirts, crop blouses & tailored jacket cuts." },
    { label: "EVERYDAY BASICS", desc: "Pure breathable daily wear cottons & slub basics from ₹999." },
    { label: "LOUNGE & KAFTANS", desc: "Easy breezy pure cotton kaftans & relaxed home sets." },
    { label: "BRIDAL TROUSSEAU", desc: "Heavy Banarasi brocades, heirloom sarees & zardozi sets." },
    { label: "HANDLOOM WEAVES", desc: "Bengal Jamdani, pure Chanderi & authentic khadi weaves." },
    { label: "FESTIVE CO-ORDS", desc: "Kurta jacket sets, flared palazzos & matching pairs." },
    { label: "BESPOKE ATELIER", desc: "Custom blouse stitching & made-to-measure tailored fits." },
    { label: "COMPLETE LOOK", desc: "Full head-to-toe ensemble pairing curated by our atelier." },
    { label: "SURPRISE ME", desc: "Let our master stylist curate the ultimate eclectic edit." }
  ];

  const handleSelectOccasion = (occ) => {
    setSelections(prev => ({ ...prev, occasion: occ }));
    setTimeout(() => setStep(2), 250);
  };

  const handleSelectStyle = (sty) => {
    setSelections(prev => ({ ...prev, style: sty }));
    setTimeout(() => setStep(3), 250);
  };

  const handleSelectColour = (col) => {
    setSelections(prev => ({ ...prev, colour: col }));
    setTimeout(() => setStep(4), 250);
  };

  const handleSelectCategory = (cat) => {
    setSelections(prev => ({ ...prev, category: cat }));
    setTimeout(() => setStep(5), 250);
  };

  const handleSkipCategory = () => {
    setSelections(prev => ({ ...prev, category: 'SURPRISE ME' }));
    setStep(5);
  };

  // Results calculation
  const results = calculateRecommendations(selections);

  const handleAddEntireEnsemble = () => {
    results.ensemble.items.forEach(item => onAddToCart(item));
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    setSavedEdit(true);
  };

  const handleShare = (type) => {
    const url = window.location.href;
    if (type === 'copy') {
      navigator.clipboard.writeText(url);
      setShareSuccess('Curated Edit Link Copied to Clipboard!');
    } else if (type === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out my Queens Collection Curated Edit: ${url}`)}`);
    } else if (type === 'email') {
      window.open(`mailto:?subject=My Queens Collection Edit&body=${encodeURIComponent(`Discover my curated styling edit: ${url}`)}`);
    }
    setTimeout(() => setShareSuccess(''), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0A0A] text-[#F9F6F0] overflow-y-auto flex flex-col animate-fade-in-up">
      {/* Top Bar Header */}
      <div className="w-full h-14 sm:h-20 border-b border-[#222222] px-margin-mobile lg:px-margin-desktop flex items-center justify-between sticky top-0 bg-[#0A0A0A]/95 backdrop-blur-md z-40">
        <div className="flex items-center gap-3 sm:gap-4">
          {step > 1 && step < 5 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-1 font-label-caps text-xs text-[#C8C8C8] hover:text-[#D4AF37] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span className="hidden sm:inline">BACK</span>
            </button>
          )}
          <span className="font-label-caps text-[#D4AF37] text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase">
            {roomTitles[Math.min(step - 1, 3)]}
          </span>
        </div>

        {/* Progress Indicator */}
        {step <= 4 && (
          <span className="font-label-caps text-[11px] sm:text-xs text-[#C8C8C8] tracking-widest font-mono">
            0{step} / 04
          </span>
        )}

        <button 
          onClick={onClose}
          className="text-[#C8C8C8] hover:text-[#F9F6F0] transition-colors p-1"
          title="Exit Styling Experience"
          aria-label="Exit Styling Experience"
        >
          <span className="material-symbols-outlined text-[24px] sm:text-[28px]">close</span>
        </button>
      </div>

      {/* Main Experience Body */}
      <div className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-6 sm:py-12 flex flex-col justify-center items-center relative">
        
        {/* QUESTION 1 — OCCASION (20 ALPHABETICAL CATEGORIES WITH DIVERSE CARD SIZES) */}
        {step === 1 && (
          <div className="w-full flex flex-col items-center text-center animate-fade-in-up">
            <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-2 sm:mb-4">
              PERSONAL STYLING APPOINTMENT
            </span>
            <h2 className="font-display-xl text-2xl sm:text-3xl md:text-5xl text-[#F9F6F0] mb-3 sm:mb-4">
              WHAT ARE YOU DRESSING FOR?
            </h2>
            <p className="font-body-md text-[#C8C8C8] text-xs sm:text-sm font-light max-w-2xl mb-6 sm:mb-8">
              Explore 20 curated occasions across women, men, and children's collections. Tap your occasion to begin.
            </p>

            {/* Quick Demographic Filter Bar */}
            <div className="flex overflow-x-auto no-scrollbar items-center gap-1.5 bg-[#141414] border border-white/10 p-1 rounded-sm mb-6 sm:mb-10 max-w-full">
              {[
                { id: 'ALL', label: 'ALL 20 OCCASIONS' },
                { id: 'WOMEN', label: "WOMEN" },
                { id: 'MEN', label: "MEN" },
                { id: 'CHILDREN', label: "CHILDREN" }
              ].map(chip => (
                <button
                  key={chip.id}
                  onClick={() => setOccasionFilter(chip.id)}
                  className={`font-label-caps text-[10.5px] sm:text-xs px-3.5 py-1.5 whitespace-nowrap transition-all rounded-xs ${
                    occasionFilter === chip.id
                      ? 'bg-[#D4AF37] text-black font-bold shadow-md'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Asymmetrical 4-Card Rows Layout */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 w-full max-w-7xl items-end">
              {occasionOptions
                .filter(occ => {
                  if (occasionFilter === 'WOMEN') return occ.tag.includes('WOMEN');
                  if (occasionFilter === 'MEN') return occ.tag.includes('MEN');
                  if (occasionFilter === 'CHILDREN') return occ.tag.includes('CHILDREN') || occ.tag.includes('KIDS');
                  return true;
                })
                .map((occ) => (
                  <div 
                    key={occ.label}
                    onClick={() => handleSelectOccasion(occ.label)}
                    className={`group relative ${occ.aspect} bg-[#141414] overflow-hidden cursor-pointer border transition-all duration-500 rounded-sm ${
                      selections.occasion === occ.label ? 'border-[#D4AF37] shadow-2xl ring-2 ring-[#D4AF37]/50' : 'border-[#222222] hover:border-[#D4AF37]/70'
                    }`}
                  >
                    <img 
                      src={occ.image} 
                      alt={occ.label} 
                      className="w-full h-full object-cover opacity-65 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700" 
                    />

                    {/* Top Demographic Badge */}
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <span className="font-label-caps text-[8px] sm:text-[8.5px] px-2 py-0.5 bg-black/80 text-[#D4AF37] border border-[#D4AF37]/40 tracking-widest uppercase backdrop-blur-xs font-semibold rounded-xs">
                        {occ.tag}
                      </span>
                    </div>

                    {/* Selected Checkmark Indicator */}
                    {selections.occasion === occ.label && (
                      <div className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-bold text-xs shadow-md">
                        ✓
                      </div>
                    )}

                    {/* Bottom Label Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent flex flex-col justify-end p-3 sm:p-5">
                      <span className="font-label-caps text-[11px] sm:text-xs text-[#F9F6F0] tracking-[0.2em] group-hover:text-[#D4AF37] transition-colors uppercase font-medium leading-tight">
                        {occ.label}
                      </span>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        )}

        {/* QUESTION 2 — PERSONAL STYLE */}
        {step === 2 && (
          <div className="w-full flex flex-col items-center text-center animate-fade-in-up">
            <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-2 sm:mb-4">
              STYLE PROFILE
            </span>
            <h2 className="font-display-xl text-2xl sm:text-3xl md:text-5xl text-[#F9F6F0] mb-6 sm:mb-12">
              HOW WOULD YOU DESCRIBE YOUR STYLE?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-7xl">
              {styleOptions.map((sty) => (
                <div 
                  key={sty.label}
                  onClick={() => handleSelectStyle(sty.label)}
                  className={`p-6 sm:p-8 bg-[#141414] border flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 ${
                    selections.style === sty.label 
                      ? 'border-[#D4AF37] bg-[#1A1A1A]' 
                      : 'border-[#222222] hover:border-[#D4AF37]/60 hover:bg-[#181818]'
                  }`}
                >
                  <h3 className="font-label-caps text-[#F9F6F0] text-xs sm:text-sm tracking-[0.2em] mb-2 sm:mb-3">
                    {sty.label}
                  </h3>
                  <p className="font-body-md text-[#A0A0A0] text-[11px] sm:text-xs font-light leading-relaxed">
                    {sty.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QUESTION 3 — COLOUR MOOD */}
        {step === 3 && (
          <div className="w-full flex flex-col items-center text-center animate-fade-in-up">
            <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-2 sm:mb-4">COLOUR PALETTE</span>
            <h2 className="font-display-xl text-2xl sm:text-3xl md:text-5xl text-[#F9F6F0] mb-6 sm:mb-12">WHAT COLOUR FEELS LIKE YOU?</h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4.5 w-full max-w-6xl">
              {colourOptions.map((col) => (
                <div 
                  key={col.label}
                  onClick={() => handleSelectColour(col.label)}
                  className={`group p-4 sm:p-5 bg-[#141414] border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                    selections.colour === col.label 
                      ? 'border-[#D4AF37] bg-[#1C1C1C] ring-1 ring-[#D4AF37]/50 shadow-md shadow-[#D4AF37]/10' 
                      : 'border-[#222222] hover:border-[#D4AF37]/60 hover:bg-[#181818]'
                  }`}
                >
                  <span 
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-white/20 mb-2.5 sm:mb-3 shadow-inner transition-transform duration-300 group-hover:scale-110" 
                    style={{ backgroundColor: col.hex }} 
                  />
                  <span className="font-label-caps text-[#F9F6F0] text-[10px] sm:text-[11px] tracking-wider text-center leading-tight">
                    {col.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QUESTION 4 — CATEGORY (OPTIONAL) */}
        {step === 4 && (
          <div className="w-full flex flex-col items-center text-center animate-fade-in-up">
            <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-2 sm:mb-4">FINAL CURATION</span>
            <h2 className="font-display-xl text-2xl sm:text-3xl md:text-5xl text-[#F9F6F0] mb-3 sm:mb-4">WHAT WOULD YOU LIKE TO DISCOVER?</h2>
            <p className="font-body-md text-[#A0A0A0] text-xs mb-6 sm:mb-10 font-light">Select a focus category or skip to view your full edit.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-7xl mb-8 sm:mb-12">
              {categoryOptions.map((cat) => (
                <div 
                  key={cat.label}
                  onClick={() => handleSelectCategory(cat.label)}
                  className={`p-6 sm:p-8 bg-[#141414] border flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 ${
                    selections.category === cat.label 
                      ? 'border-[#D4AF37] bg-[#1A1A1A]' 
                      : 'border-[#222222] hover:border-[#D4AF37]/60 hover:bg-[#181818]'
                  }`}
                >
                  <h4 className="font-label-caps text-[#F9F6F0] text-xs sm:text-sm tracking-[0.2em] mb-2 sm:mb-3">{cat.label}</h4>
                  <p className="font-body-md text-[#A0A0A0] text-[11px] sm:text-xs font-light leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>

            <button 
              onClick={handleSkipCategory}
              className="font-label-caps text-xs text-[#C8C8C8] hover:text-[#D4AF37] border-b border-[#C8C8C8] pb-0.5 tracking-widest transition-colors"
            >
              SKIP THIS QUESTION & VIEW MY EDIT
            </button>
          </div>
        )}

        {/* REVEAL STEP 5 — YOUR QUEENS EDIT */}
        {step === 5 && (
          <div className="w-full flex flex-col items-center animate-fade-in-up pb-12 sm:pb-20">
            {/* Editorial Reveal Header */}
            <div className="text-center mb-8 sm:mb-16 max-w-2xl">
              <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-2 sm:mb-3">CURATED PERSONALLY FOR YOU</span>
              <h1 className="font-display-xl text-3xl sm:text-4xl md:text-6xl text-[#F9F6F0] mb-3 sm:mb-4">YOUR QUEENS EDIT</h1>
              <p className="font-body-lg text-[#C8C8C8] text-xs sm:text-sm font-light leading-relaxed">
                Curated around your occasion ({selections.occasion}), your style ({selections.style}) and your expression ({selections.colour}).
              </p>
            </div>

            {/* Recommended Products Grid */}
            <div className="w-full grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 mb-12 sm:mb-24">
              {results.recommendations.map((prod) => (
                <div key={prod.id} className="bg-[#141414] border border-[#222222] flex flex-col group relative">
                  <div className="w-full aspect-[3/4] overflow-hidden relative cursor-pointer" onClick={() => onSelectProduct(prod)}>
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover editorial-img-hover" />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(prod);
                      }}
                      className={`absolute top-2 right-2 sm:top-4 sm:right-4 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-opacity ${
                        isWishlisted(prod.id) ? 'bg-[#D4AF37] text-black' : 'bg-black/60 text-[#F9F6F0] hover:bg-[#D4AF37] hover:text-black'
                      }`}
                      aria-label="Wishlist"
                    >
                      <span className="material-symbols-outlined text-[15px] sm:text-[18px]">
                        {isWishlisted(prod.id) ? 'favorite' : 'favorite_border'}
                      </span>
                    </button>
                  </div>

                  <div className="p-3 sm:p-6 flex flex-col gap-1.5 sm:gap-2">
                    <span className="font-label-caps text-[#D4AF37] text-[9px] sm:text-[10px] tracking-widest">{prod.subCategory}</span>
                    <h3 className="font-headline-md text-[#F9F6F0] text-xs sm:text-lg truncate group-hover:text-[#D4AF37] transition-colors">{prod.name}</h3>
                    <p className="font-price-lg text-[#F9F6F0] text-xs sm:text-base font-medium">₹{prod.price.toLocaleString()}</p>
                    
                    <div className="flex flex-col sm:flex-row gap-2 mt-2 sm:mt-4 pt-2 sm:pt-4 border-t border-[#222222]">
                      <button 
                        onClick={() => onAddToCart(prod)}
                        className="flex-1 py-2 sm:py-2.5 bg-[#D4AF37] text-black font-label-caps text-[9px] sm:text-[10px] tracking-widest hover:bg-[#F9F6F0] transition-colors font-semibold"
                      >
                        ADD TO BAG
                      </button>
                      <button 
                        onClick={() => onQuickView(prod)}
                        className="hidden sm:block px-4 py-2.5 border border-[#333333] font-label-caps text-[10px] tracking-widest hover:border-[#D4AF37]"
                      >
                        QUICK VIEW
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* COMPLETE YOUR QUEENS LOOK ENSEMBLE */}
            <div className="w-full bg-[#141414] border border-[#222222] p-4 sm:p-8 lg:p-12 mb-12 sm:mb-20">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6 border-b border-[#222222] pb-6 sm:pb-8 mb-6 sm:mb-8">
                <div>
                  <span className="font-label-caps text-[#D4AF37] text-[9px] sm:text-[10px] tracking-[0.3em] block mb-1.5 sm:mb-2">STYLIST MATCHED PAIRING</span>
                  <h2 className="font-headline-lg text-xl sm:text-2xl md:text-4xl text-[#F9F6F0]">{results.ensemble.title}</h2>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full lg:w-auto">
                  <div className="text-left sm:text-right">
                    <span className="font-label-caps text-[#A0A0A0] text-[9px] sm:text-[10px] block">TOTAL ENSEMBLE PRICE</span>
                    <span className="font-price-lg text-xl sm:text-2xl text-[#D4AF37] font-medium">₹{results.ensemble.totalPrice.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={handleAddEntireEnsemble}
                    className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-[#D4AF37] text-black font-label-caps text-xs tracking-widest hover:bg-[#F9F6F0] transition-colors font-semibold"
                  >
                    ADD ENTIRE LOOK TO BAG
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
                {results.ensemble.items.map((item) => (
                  <div key={item.id} className="flex flex-col group cursor-pointer" onClick={() => onSelectProduct(item)}>
                    <div className="w-full aspect-square bg-[#0E0E0E] overflow-hidden mb-2 sm:mb-3">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover editorial-img-hover" />
                    </div>
                    <span className="font-label-caps text-[8.5px] sm:text-[9px] text-[#D4AF37]">{item.category}</span>
                    <h4 className="font-body-md text-[11px] sm:text-xs text-[#F9F6F0] truncate font-medium">{item.name}</h4>
                    <span className="font-price-lg text-[11px] sm:text-xs text-[#C8C8C8]">₹{item.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SAVE MY EDIT & SHARE MY EDIT */}
            <div className="w-full max-w-2xl bg-[#141414] p-8 border border-[#222222] text-center mb-16">
              <h3 className="font-headline-md text-xl mb-4 text-[#F9F6F0]">Save or Share Your Queens Edit</h3>

              {shareSuccess && (
                <div className="bg-[#D4AF37] text-black font-label-caps text-xs py-2 px-4 mb-4 tracking-widest animate-fade-in-up">
                  {shareSuccess}
                </div>
              )}

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <button 
                  onClick={() => handleShare('copy')}
                  className="w-full sm:w-auto px-6 py-3 border border-[#333333] font-label-caps text-xs tracking-widest hover:border-[#D4AF37] flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">content_copy</span>
                  COPY EDIT LINK
                </button>
                <button 
                  onClick={() => handleShare('whatsapp')}
                  className="w-full sm:w-auto px-6 py-3 border border-[#333333] font-label-caps text-xs tracking-widest hover:border-[#D4AF37] flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">chat</span>
                  SHARE ON WHATSAPP
                </button>
                <button 
                  onClick={() => handleShare('email')}
                  className="w-full sm:w-auto px-6 py-3 border border-[#333333] font-label-caps text-xs tracking-widest hover:border-[#D4AF37] flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">mail</span>
                  EMAIL EDIT
                </button>
              </div>
            </div>

            {/* PERSONAL STYLIST CONCIERGE CTA */}
            <div className="w-full max-w-3xl text-center border-t border-[#222222] pt-12">
              <h3 className="font-headline-md text-2xl mb-3 text-[#F9F6F0]">NEED A LITTLE MORE GUIDANCE?</h3>
              <p className="font-body-md text-[#A0A0A0] text-sm mb-8 font-light">Speak with a Queens stylist for a look curated personally for you.</p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={() => {
                    onClose();
                    setActivePage('concierge');
                  }}
                  className="px-8 py-3.5 bg-[#D4AF37] text-black font-label-caps text-xs tracking-widest hover:bg-[#F9F6F0]"
                >
                  SPEAK WITH A STYLIST
                </button>
                <button 
                  onClick={() => {
                    onClose();
                    setActivePage('concierge');
                  }}
                  className="px-8 py-3.5 border border-[#F9F6F0] text-[#F9F6F0] font-label-caps text-xs tracking-widest hover:bg-[#F9F6F0] hover:text-black"
                >
                  CHAT WITH US
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
