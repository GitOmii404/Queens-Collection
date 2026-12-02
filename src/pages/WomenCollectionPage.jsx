import React, { useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';
import ProductCard from '../components/ProductCard';
import CatalogFilterBar from '../components/CatalogFilterBar';
import { useCatalogFilter } from '../utils/useCatalogFilter';

export default function WomenCollectionPage({
  onSelectProduct,
  onQuickView,
  onToggleWishlist,
  wishlistItems,
  onAddToCart
}) {
  const navigate = useNavigate();
  const isWishlisted = (id) => wishlistItems.some((item) => item.id === id);
  const womenProducts = PRODUCTS.filter((p) => p.gender === 'Women');

  const subMatcher = useCallback((p, sub) => {
    if (sub === 'sarees') return p.category === 'Sarees';
    if (sub === 'kurtis') return p.category === 'Kurtis & Suits';
    if (sub === 'basics') return p.tier === 'Everyday Basic';
    if (sub === 'festive') return p.tier === 'Festive';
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
  } = useCatalogFilter(womenProducts, 'ALL', subMatcher);

  const handleProductClick = (product) => {
    if (onSelectProduct) onSelectProduct(product);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="flex flex-col w-full bg-[#FCF9F8] text-primary min-h-screen">
      <section className="w-full px-4 sm:px-8 lg:px-[2.5cm] pt-5 sm:pt-8 md:pt-10 pb-5 sm:pb-7 border-b border-outline-variant/15 relative overflow-hidden bg-background">
        <SectionJharokha variant="edits" opacity={0.2} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          <div className="flex items-center gap-2 text-[11px] text-on-surface-variant font-label-caps tracking-widest mb-2">
            <Link to="/" className="hover:text-black transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-[#8B6508] font-semibold">WOMEN'S ATELIER</span>
          </div>

          <span className="font-label-caps text-[#8B6508] tracking-[0.25em] sm:tracking-[0.35em] text-[9.5px] sm:text-[10px] mb-1 block uppercase font-semibold">
            HANDMADE HOME STUDIO
          </span>
          <h1 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-5xl mb-2 sm:mb-3">
            Women's Sarees, Kurtis & Suit Sets
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-xs sm:text-sm md:text-base font-light mb-4 sm:mb-6">
            Tailored with mindful care in our small home studio — from ultra-soft Mulmul cotton sarees and daily block-print kurtis to festive Anarkalis and Chanderi drapes.
          </p>

          <div className="flex overflow-x-auto no-scrollbar items-center gap-1.5 sm:gap-2 py-1 px-2 justify-start sm:justify-center w-full max-w-full">
            {[
              { id: 'ALL', label: `ALL (${womenProducts.length})` },
              { id: 'sarees', label: 'SAREES' },
              { id: 'kurtis', label: 'KURTIS & SUITS' },
              { id: 'basics', label: 'DAILY BASICS' },
              { id: 'festive', label: 'FESTIVE SPECIALS' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id)}
                className={`font-label-caps text-[11px] sm:text-xs px-3 sm:px-4 py-1.5 sm:py-2 transition-all tracking-wider rounded-sm whitespace-nowrap flex-none active:scale-95 ${
                  subTab === tab.id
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

      <CatalogFilterBar
        products={womenProducts}
        filters={filters}
        onChangeFilters={setFilters}
        onResetFilters={resetFilters}
        sortBy={sortBy}
        onChangeSort={setSortBy}
        filteredCount={filteredProducts.length}
        itemLabel="Items"
      />

      <section className="w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-14">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-outline-variant/20 p-8">
            <p className="font-headline-md text-xl text-primary mb-2">No pieces match these filters</p>
            <p className="font-body-md text-xs text-on-surface-variant mb-5">Try widening your fabric, budget, or colour selection.</p>
            <button onClick={resetFilters} className="px-6 py-2.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest">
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
