import React, { useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';
import ProductCard from '../components/ProductCard';
import CatalogFilterBar from '../components/CatalogFilterBar';
import { useCatalogFilter } from '../utils/useCatalogFilter';

export default function FestivePage({
  onSelectProduct,
  onQuickView,
  onToggleWishlist,
  wishlistItems,
  onAddToCart
}) {
  const navigate = useNavigate();
  const isWishlisted = (id) => wishlistItems.some((item) => item.id === id);
  const festiveProducts = PRODUCTS.filter((p) => p.tier === 'Festive' || p.occasion === 'Festive');

  const subMatcher = useCallback((p, g) => {
    if (g === 'women') return p.gender === 'Women';
    if (g === 'men') return p.gender === 'Men';
    return true;
  }, []);

  const {
    subTab,
    setSubTab,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    resetFilters,
    filteredProducts
  } = useCatalogFilter(festiveProducts, 'ALL', subMatcher);

  const handleProductClick = (product) => {
    if (onSelectProduct) onSelectProduct(product);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="flex flex-col w-full bg-[#FCF9F8] text-primary min-h-screen">
      <section className="w-full px-margin-mobile lg:px-margin-desktop pt-8 sm:pt-12 pb-8 sm:pb-14 border-b border-outline-variant/20 relative overflow-hidden bg-[#141312] text-white">
        <SectionJharokha variant="hero" opacity={0.35} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-[#A0A0A0] font-label-caps tracking-widest mb-3 overflow-x-auto no-scrollbar whitespace-nowrap max-w-full">
            <Link to="/" className="hover:text-white transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-[#D4AF37] font-semibold">FESTIVE CELEBRATIONS</span>
          </div>

          <span className="font-label-caps text-[#D4AF37] tracking-[0.3em] text-[10px] mb-2 block uppercase font-semibold">
            WEDDINGS, POOJAS & FESTIVE OCCASIONS
          </span>
          <h1 className="font-display-xl text-white text-2xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
            Festive Celebrations Edit
          </h1>
          <p className="font-body-lg text-[#C8C8C8] max-w-2xl mx-auto leading-relaxed text-xs sm:text-sm md:text-base font-light mb-6 sm:mb-8">
            Opulent Banarasi weaves, Chanderi silks, festive linen-cotton men's sets, and handcrafted accessories curated to make your family celebrations unforgettable.
          </p>

          <div className="w-full flex justify-start sm:justify-center overflow-x-auto no-scrollbar py-1 gap-2">
            {[
              { id: 'ALL', label: `ALL FESTIVE (${festiveProducts.length})` },
              { id: 'women', label: "WOMEN'S FESTIVE" },
              { id: 'men', label: "MEN'S FESTIVE" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id)}
                className={`font-label-caps text-[11px] sm:text-xs px-3 sm:px-4 py-2 transition-all tracking-wider rounded-sm flex-none whitespace-nowrap ${
                  subTab === tab.id
                    ? 'bg-[#D4AF37] text-black font-semibold shadow-md'
                    : 'bg-[#222] text-[#CCC] border border-[#333] hover:border-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <CatalogFilterBar
        products={festiveProducts}
        filters={filters}
        onChangeFilters={setFilters}
        onResetFilters={resetFilters}
        sortBy={sortBy}
        onChangeSort={setSortBy}
        filteredCount={filteredProducts.length}
        itemLabel="Festive Creations"
      />

      <section className="w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-14">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-outline-variant/20 p-8">
            <p className="font-headline-md text-xl text-primary mb-2">No festive items match these filters</p>
            <button onClick={resetFilters} className="mt-3 px-6 py-2.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest">
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={handleProductClick}
                onQuickView={onQuickView}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={isWishlisted(product.id)}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
