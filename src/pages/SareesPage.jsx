import React, { useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';
import ProductCard from '../components/ProductCard';
import CatalogFilterBar from '../components/CatalogFilterBar';
import { useCatalogFilter } from '../utils/useCatalogFilter';

export default function SareesPage({
  onSelectProduct,
  onQuickView,
  onToggleWishlist,
  wishlistItems,
  onAddToCart
}) {
  const navigate = useNavigate();
  const isWishlisted = (id) => wishlistItems.some((item) => item.id === id);
  const sareeProducts = PRODUCTS.filter((p) => p.category === 'Sarees');

  const subMatcher = useCallback((p, weave) => {
    const sub = p.subCategory.toLowerCase();
    const fab = (p.fabric || '').toLowerCase();
    if (weave === 'mulmul') return sub.includes('mulmul') || fab.includes('mulmul');
    if (weave === 'chanderi') return sub.includes('chanderi') || fab.includes('chanderi');
    if (weave === 'banarasi') return sub.includes('banarasi') || sub.includes('brocade') || fab.includes('silk');
    if (weave === 'organza') return sub.includes('organza') || fab.includes('organza');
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
  } = useCatalogFilter(sareeProducts, 'ALL', subMatcher);

  const handleProductClick = (product) => {
    if (onSelectProduct) onSelectProduct(product);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="flex flex-col w-full bg-[#FCF9F8] text-primary min-h-screen">
      <section className="w-full px-margin-mobile lg:px-margin-desktop pt-8 sm:pt-12 pb-8 sm:pb-14 border-b border-outline-variant/20 relative overflow-hidden bg-background">
        <SectionJharokha variant="edits" opacity={0.25} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-on-surface-variant font-label-caps tracking-widest mb-3 overflow-x-auto no-scrollbar whitespace-nowrap max-w-full">
            <Link to="/" className="hover:text-black transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-[#8B6508] font-semibold">HOMEMADE SAREES</span>
          </div>

          <span className="font-label-caps text-[#8B6508] tracking-[0.3em] text-[10px] mb-2 block uppercase font-semibold">
            HANDWOVEN & HOMEMADE DRAPES
          </span>
          <h1 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
            Homemade Handloom & Festive Sarees
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-xs sm:text-sm md:text-base font-light mb-6 sm:mb-8">
            Each saree is designed with love in our home atelier. Finished with hand-hemmed pico edges, soft falling drapes, and included matching blouse pieces.
          </p>

          <div className="w-full flex justify-start sm:justify-center overflow-x-auto no-scrollbar py-1 gap-2">
            {[
              { id: 'ALL', label: `ALL SAREES (${sareeProducts.length})` },
              { id: 'mulmul', label: 'SOFT MULMUL (FROM ₹1,850)' },
              { id: 'chanderi', label: 'CHANDERI SILK-COTTON' },
              { id: 'banarasi', label: 'FESTIVE BANARASI' },
              { id: 'organza', label: 'LIGHTWEIGHT ORGANZA' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id)}
                className={`font-label-caps text-[11px] sm:text-xs px-3 sm:px-4 py-2 transition-all tracking-wider rounded-sm flex-none whitespace-nowrap ${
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
        products={sareeProducts}
        filters={filters}
        onChangeFilters={setFilters}
        onResetFilters={resetFilters}
        sortBy={sortBy}
        onChangeSort={setSortBy}
        filteredCount={filteredProducts.length}
        itemLabel="Sarees"
      />

      <section className="w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-14">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-outline-variant/20 p-8">
            <p className="font-headline-md text-xl text-primary mb-2">No sarees match these filters</p>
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
