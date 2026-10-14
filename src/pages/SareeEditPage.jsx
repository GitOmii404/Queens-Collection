import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';

export default function SareeEditPage({ 
  onSelectProduct, 
  onQuickView, 
  onToggleWishlist, 
  wishlistItems, 
  onOpenLookModal,
  onOpenLookDetail,
  onOpenFindYourLook,
  catalogFilter = 'ALL',
  setCatalogFilter
}) {
  const [selectedCategoryTab, setSelectedCategoryTab] = useState(catalogFilter || 'ALL');
  const [selectedFabric, setSelectedFabric] = useState('ALL');
  const [selectedPriceRange, setSelectedPriceRange] = useState('ALL');
  const [gridCols, setGridCols] = useState(3);
  const [sortBy, setSortBy] = useState('featured');
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Sync when prop changes
  useEffect(() => {
    if (catalogFilter) {
      setSelectedCategoryTab(catalogFilter);
    }
  }, [catalogFilter]);

  const handleTabChange = (tab) => {
    setSelectedCategoryTab(tab);
    if (setCatalogFilter) setCatalogFilter(tab);
  };

  const isWishlisted = (id) => wishlistItems.some(item => item.id === id);

  let filtered = PRODUCTS.filter(product => {
    // Category / Tab filter
    if (selectedCategoryTab === 'Women' && product.gender !== 'Women') return false;
    if ((selectedCategoryTab === "Men's Ethnic" || selectedCategoryTab === 'Men') && product.gender !== 'Men') return false;
    if (selectedCategoryTab === 'Sarees' && product.category !== 'Sarees') return false;
    if (selectedCategoryTab === 'Kurtis & Suits' && product.category !== 'Kurtis & Suits') return false;
    if (selectedCategoryTab === 'Everyday Basic' && product.tier !== 'Everyday Basic') return false;
    if (selectedCategoryTab === 'Festive' && product.tier !== 'Festive') return false;

    // Fabric filter
    if (selectedFabric !== 'ALL' && !product.fabric.toLowerCase().includes(selectedFabric.toLowerCase())) return false;

    // Price Range filter
    if (selectedPriceRange === 'under-1500' && product.price > 1500) return false;
    if (selectedPriceRange === '1500-3000' && (product.price < 1500 || product.price > 3000)) return false;
    if (selectedPriceRange === 'above-3000' && product.price <= 3000) return false;

    return true;
  });

  // Sorting
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Dynamic titles and subtitles based on active tab
  const getHeaderInfo = () => {
    switch (selectedCategoryTab) {
      case 'Women':
        return {
          tag: "WOMEN'S ATELIER",
          title: "Women's Homemade Sarees & Kurtis",
          desc: "Handcrafted pure cotton everyday kurtis, flowy Anarkalis, and homemade sarees draped with timeless Indian elegance."
        };
      case "Men's Ethnic":
      case 'Men':
        return {
          tag: "MEN'S ETHNIC STUDIO",
          title: "Men's Handcrafted Kurtas & Ethnic Wear",
          desc: "Breathable daily slub cotton short kurtas, festive linen-cotton kurta sets, and hand-tailored Bundis."
        };
      case 'Sarees':
        return {
          tag: "HOMEMADE SAREES",
          title: "The Homemade Saree Edit",
          desc: "Soft mulmul daily drapes, authentic handloom weaves, lightweight organza, and festive Chanderi sarees."
        };
      case 'Kurtis & Suits':
        return {
          tag: "KURTIS & SUITS",
          title: "Everyday Kurtis & Handcrafted Suits",
          desc: "Breathable Jaipur block prints, comfort pant sets, and celebration Anarkalis."
        };
      case 'Everyday Basic':
        return {
          tag: "EVERYDAY COMFORT BASICS",
          title: "Pure Cottons & Daily Basics (Under ₹1,999)",
          desc: "Honest, breathable, everyday ethnic essentials designed for work, home, and effortless daily comfort."
        };
      case 'Festive':
        return {
          tag: "FESTIVE CELEBRATIONS",
          title: "Festive Drapes & Celebration Ensembles",
          desc: "Handcrafted silhouettes adorned with subtle zari and festive embroidery for weddings, poojas, and joyous gatherings."
        };
      default:
        return {
          tag: "HOME DESIGN ATELIER",
          title: "The Queens Collection Catalogue",
          desc: "Handmade ethnic wear for women and men — from everyday cotton comfort to rich festive celebrations."
        };
    }
  };

  const headerInfo = getHeaderInfo();

  return (
    <div className="flex flex-col w-full bg-[#FCF9F8] text-primary">
      {/* 1. COLLECTION HERO */}
      <section className="w-full px-margin-mobile lg:px-margin-desktop pt-12 pb-14 border-b border-outline-variant/20 relative overflow-hidden bg-background">
        <SectionJharokha variant="edits" opacity={0.25} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          <span className="font-label-caps text-[#8B6508] tracking-[0.35em] text-[10px] mb-3 block uppercase font-semibold">
            {headerInfo.tag}
          </span>
          <h1 className="font-display-xl text-primary text-3xl md:text-5xl mb-4">
            {headerInfo.title}
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-sm md:text-base font-light mb-6">
            {headerInfo.desc}
          </p>

          {/* Quick Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl">
            {[
              { id: 'ALL', label: 'ALL CREATIONS' },
              { id: 'Women', label: 'WOMEN' },
              { id: "Men's Ethnic", label: "MEN'S KURTAS" },
              { id: 'Sarees', label: 'HOMEMADE SAREES' },
              { id: 'Kurtis & Suits', label: 'KURTIS & SUITS' },
              { id: 'Everyday Basic', label: 'EVERYDAY BASICS (FROM ₹999)' },
              { id: 'Festive', label: 'FESTIVE SPECIALS' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`font-label-caps text-[10.5px] px-3.5 py-1.5 transition-all tracking-wider rounded-sm ${
                  selectedCategoryTab === tab.id
                    ? 'bg-[#121110] text-[#D4AF37] font-semibold border border-[#D4AF37]/50 shadow-md'
                    : 'bg-white text-on-surface-variant border border-outline-variant/30 hover:border-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. REFINED FILTER & SORT BAR */}
      <div className="w-full sticky top-[112px] z-40 bg-[#FCF9F8]/95 backdrop-blur-md border-b border-outline-variant/20 py-3.5 px-margin-mobile lg:px-margin-desktop shadow-sm">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="material-symbols-outlined text-primary text-[18px]">tune</span>
            <span className="font-label-caps text-primary text-xs mr-2 tracking-widest font-semibold">FILTERS:</span>

            {/* Fabric Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setActiveDropdown(activeDropdown === 'fabric' ? null : 'fabric')}
                className={`font-label-caps text-xs flex items-center gap-1 px-3 py-1.5 border transition-colors ${
                  selectedFabric !== 'ALL' ? 'border-[#8B6508] text-primary font-bold bg-[#8B6508]/10' : 'border-outline-variant/30 text-on-surface-variant hover:border-primary'
                }`}
              >
                FABRIC {selectedFabric !== 'ALL' && `(${selectedFabric})`}
                <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </button>
              {activeDropdown === 'fabric' && (
                <div className="absolute top-full left-0 mt-2 w-52 bg-surface border border-outline-variant/30 shadow-xl p-3 z-50 flex flex-col gap-1.5">
                  {['ALL', 'Cotton', 'Mulmul', 'Chanderi', 'Linen', 'Organza', 'Banarasi'].map(fab => (
                    <button 
                      key={fab}
                      onClick={() => {
                        setSelectedFabric(fab);
                        setActiveDropdown(null);
                      }}
                      className={`text-left font-body-md text-xs py-1.5 px-2 transition-colors ${
                        selectedFabric === fab ? 'bg-primary text-on-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      {fab}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price Range Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setActiveDropdown(activeDropdown === 'price' ? null : 'price')}
                className={`font-label-caps text-xs flex items-center gap-1 px-3 py-1.5 border transition-colors ${
                  selectedPriceRange !== 'ALL' ? 'border-[#8B6508] text-primary font-bold bg-[#8B6508]/10' : 'border-outline-variant/30 text-on-surface-variant hover:border-primary'
                }`}
              >
                PRICE {selectedPriceRange !== 'ALL' && `(${selectedPriceRange})`}
                <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </button>
              {activeDropdown === 'price' && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-surface border border-outline-variant/30 shadow-xl p-3 z-50 flex flex-col gap-1.5">
                  {[
                    { id: 'ALL', label: 'All Prices' },
                    { id: 'under-1500', label: 'Under ₹1,500' },
                    { id: '1500-3000', label: '₹1,500 - ₹3,000' },
                    { id: 'above-3000', label: 'Above ₹3,000' }
                  ].map(pr => (
                    <button 
                      key={pr.id}
                      onClick={() => {
                        setSelectedPriceRange(pr.id);
                        setActiveDropdown(null);
                      }}
                      className={`text-left font-body-md text-xs py-1.5 px-2 transition-colors ${
                        selectedPriceRange === pr.id ? 'bg-primary text-on-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {(selectedFabric !== 'ALL' || selectedPriceRange !== 'ALL' || selectedCategoryTab !== 'ALL') && (
              <button 
                onClick={() => {
                  setSelectedFabric('ALL');
                  setSelectedPriceRange('ALL');
                  handleTabChange('ALL');
                }}
                className="font-label-caps text-[10px] text-[#8B6508] border-b border-[#8B6508] tracking-widest ml-2"
              >
                RESET ALL
              </button>
            )}
          </div>

          <div className="flex items-center gap-6">
            <span className="font-body-md text-on-surface-variant text-xs">{filtered.length} Items</span>

            {/* Grid Toggle */}
            <div className="hidden md:flex items-center border border-outline-variant/30 p-0.5">
              <button 
                onClick={() => setGridCols(2)} 
                className={`px-3 py-1 font-label-caps text-[10px] ${gridCols === 2 ? 'bg-primary text-on-primary' : 'text-on-surface-variant'}`}
              >
                2 COL
              </button>
              <button 
                onClick={() => setGridCols(3)} 
                className={`px-3 py-1 font-label-caps text-[10px] ${gridCols === 3 ? 'bg-primary text-on-primary' : 'text-on-surface-variant'}`}
              >
                3 COL
              </button>
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-2 relative">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-label-caps text-xs text-primary outline-none cursor-pointer tracking-widest"
              >
                <option value="featured">SORT: FEATURED</option>
                <option value="price-low">PRICE: LOW TO HIGH</option>
                <option value="price-high">PRICE: HIGH TO LOW</option>
                <option value="rating">HIGHEST RATED</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 3. PRODUCT GALLERY */}
      <section className="w-full px-margin-mobile lg:px-margin-desktop py-14">
        {filtered.length === 0 ? (
          <div className="text-center py-20 max-w-md mx-auto">
            <span className="material-symbols-outlined text-4xl text-[#8B6508] mb-3">inventory_2</span>
            <h3 className="font-cinzel text-xl text-primary mb-2">No Items Found</h3>
            <p className="font-body-md text-on-surface-variant text-xs mb-6">
              Try adjusting your fabric or price filters to see more handmade creations.
            </p>
            <button
              onClick={() => {
                setSelectedFabric('ALL');
                setSelectedPriceRange('ALL');
                handleTabChange('ALL');
              }}
              className="px-6 py-2.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest"
            >
              CLEAR FILTERS
            </button>
          </div>
        ) : (
          <div className={`grid grid-cols-1 ${gridCols === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-x-gutter gap-y-12`}>
            {filtered.map((product, idx) => (
              <React.Fragment key={product.id}>
                {/* Mid-Grid Editorial Feature Card Break after Product #3 */}
                {idx === 3 && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3 py-8 my-4 bg-[#121110] text-[#F9F6F0] p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#262524] shadow-xl">
                    <div className="lg:col-span-7 aspect-[16/10] overflow-hidden">
                      <img 
                        src="/images/editorial-saree-landscape.jpg" 
                        alt="Featured Ensemble" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="lg:col-span-5 flex flex-col justify-center">
                      <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase mb-2">
                        HOME ATELIER FEATURE
                      </span>
                      <h3 className="font-display-xl text-2xl md:text-3xl text-[#F9F6F0] mb-3">
                        Small-Batch Artisanal Care
                      </h3>
                      <p className="font-body-md text-[#C8C8C8] text-sm font-light leading-relaxed mb-6">
                        Every single piece in our collection is crafted with pre-washed pure fabrics, reinforced stitching, and tailored comfort for men and women.
                      </p>
                      <button 
                        onClick={() => {
                          const handler = onOpenLookDetail || onOpenLookModal;
                          if (handler) handler(PRODUCTS[0]);
                        }}
                        className="self-start px-7 py-3 bg-[#D4AF37] text-black font-label-caps tracking-[0.2em] text-xs hover:bg-[#F9F6F0] transition-colors font-semibold"
                      >
                        EXPLORE THE LOOK
                      </button>
                    </div>
                  </div>
                )}

                {/* Product Card */}
                <div className="flex flex-col group cursor-pointer relative animate-fade-in-up bg-white p-4 border border-outline-variant/15 hover:border-[#D4AF37]/50 hover:shadow-lg transition-all duration-300">
                  <div 
                    onClick={() => onSelectProduct(product)}
                    className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden mb-4 border border-outline-variant/10"
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />

                    {/* Gender & Tier Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      <span className="font-label-caps text-[9px] px-2 py-0.5 bg-black/75 text-white tracking-widest uppercase">
                        {product.gender}
                      </span>
                      <span className={`font-label-caps text-[8.5px] px-2 py-0.5 tracking-wider uppercase font-semibold ${
                        product.tier === 'Everyday Basic' ? 'bg-[#52b788] text-white' : 'bg-[#D4AF37] text-black'
                      }`}>
                        {product.tier}
                      </span>
                    </div>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
                        isWishlisted(product.id) ? 'bg-primary text-on-primary opacity-100' : 'bg-surface/80 text-primary opacity-0 group-hover:opacity-100 hover:bg-primary hover:text-on-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[17px]">
                        {isWishlisted(product.id) ? 'favorite' : 'favorite_border'}
                      </span>
                    </button>

                    <div className="absolute bottom-0 w-full p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 to-transparent">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="w-full py-2.5 bg-white text-primary font-label-caps tracking-widest text-[10px] hover:bg-[#D4AF37] hover:text-black transition-colors font-semibold"
                      >
                        QUICK VIEW
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 justify-between" onClick={() => onSelectProduct(product)}>
                    <div>
                      <span className="font-label-caps text-on-surface-variant text-[10px] tracking-widest uppercase block mb-1">
                        {product.subCategory}
                      </span>
                      <h3 className="font-headline-md text-primary text-base font-medium group-hover:text-[#8B6508] transition-colors mb-1 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="font-body-md text-on-surface-variant text-xs font-light line-clamp-1 mb-3">
                        {product.fabric}
                      </p>
                    </div>

                    <div className="flex justify-between items-center border-t border-outline-variant/15 pt-3 mt-auto">
                      <span className="font-price-lg text-primary text-base font-semibold">
                        {product.formattedPrice}
                      </span>
                      <span className="font-label-caps text-[10px] text-[#8B6508] font-semibold hover:text-black">
                        VIEW PIECE →
                      </span>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
