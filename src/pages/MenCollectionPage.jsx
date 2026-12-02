import React, { useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SectionJharokha from '../components/SectionJharokha';
import ProductCard from '../components/ProductCard';
import CatalogFilterBar from '../components/CatalogFilterBar';
import { useCatalogFilter } from '../utils/useCatalogFilter';

export default function MenCollectionPage({
  onSelectProduct,
  onQuickView,
  onToggleWishlist,
  wishlistItems,
  onAddToCart
}) {
  const navigate = useNavigate();
  const isWishlisted = (id) => wishlistItems.some((item) => item.id === id);
  const menProducts = PRODUCTS.filter((p) => p.gender === 'Men');

  const subMatcher = useCallback((p, sub) => {
    if (sub === 'casual') return p.subCategory.toLowerCase().includes('everyday') || p.tier === 'Everyday Basic';
    if (sub === 'festive') return p.tier === 'Festive';
    if (sub === 'sets') return p.name.toLowerCase().includes('set') || p.subCategory.toLowerCase().includes('set');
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
  } = useCatalogFilter(menProducts, 'ALL', subMatcher);

  const handleProductClick = (product) => {
    if (onSelectProduct) onSelectProduct(product);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="flex flex-col w-full bg-[#FAF7F4] text-primary min-h-screen">
      <section className="w-full px-4 sm:px-8 lg:px-[2.5cm] pt-5 sm:pt-8 md:pt-10 pb-5 sm:pb-7 border-b border-outline-variant/15 relative overflow-hidden bg-background">
        <SectionJharokha variant="jewellery" opacity={0.2} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          <div className="flex items-center gap-2 text-[11px] text-on-surface-variant font-label-caps tracking-widest mb-2 overflow-x-auto no-scrollbar whitespace-nowrap max-w-full">
            <Link to="/" className="hover:text-black transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-[#8B6508] font-semibold">MEN'S ETHNIC STUDIO</span>
          </div>

          <span className="font-label-caps text-[#8B6508] tracking-[0.25em] sm:tracking-[0.3em] text-[9.5px] sm:text-[10px] mb-1 block uppercase font-semibold">
            HAND-TAILORED MENSWEAR
          </span>
          <h1 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-5xl mb-2 sm:mb-3">
            Men's Handcrafted Kurtas & Ethnic Wear
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-xs sm:text-sm md:text-base font-light mb-4 sm:mb-6">
            Engineered for all-day comfort and royal elegance. Pure breathable slub cotton short kurtas, festive linen-cotton kurta sets, and hand-tailored Bundis.
          </p>

          <div className="w-full flex justify-start sm:justify-center overflow-x-auto no-scrollbar py-1 gap-1.5 sm:gap-2 px-1">
            {[
              { id: 'ALL', label: `ALL (${menProducts.length})` },
              { id: 'casual', label: 'SHORT KURTAS' },
              { id: 'festive', label: 'COTTON-LINEN' },
              { id: 'sets', label: 'KURTA SETS' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id)}
                className={`font-label-caps text-[11px] sm:text-xs px-3 sm:px-4 py-1.5 sm:py-2 transition-all tracking-wider rounded-sm flex-none whitespace-nowrap active:scale-95 ${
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

      <div className="w-full bg-[#1A1817] text-[#F3E5AB] py-2.5 sm:py-3.5 px-4 sm:px-8 lg:px-[2.5cm] border-b border-[#333]">
        <div className="max-w-[1840px] mx-auto flex flex-wrap justify-center sm:justify-around text-center text-[9.5px] sm:text-xs font-label-caps tracking-widest gap-2 sm:gap-4">
          <span className="whitespace-nowrap">🌿 100% PURE BREATHABLE COTTON & LINEN</span>
          <span className="hidden sm:inline">·</span>
          <span className="whitespace-nowrap">✂️ ALL SIZES (36 TO 46) + CUSTOM FIT</span>
          <span className="hidden sm:inline">·</span>
          <span className="whitespace-nowrap">✨ PRE-SHRUNK & GENTLE ON SKIN</span>
        </div>
      </div>

      <CatalogFilterBar
        products={menProducts}
        filters={filters}
        onChangeFilters={setFilters}
        onResetFilters={resetFilters}
        sortBy={sortBy}
        onChangeSort={setSortBy}
        filteredCount={filteredProducts.length}
        itemLabel="Kurtas"
      />

      <section className="w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-14">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-outline-variant/20 p-8">
            <p className="font-headline-md text-xl text-primary mb-2">No kurtas match these filters</p>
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
