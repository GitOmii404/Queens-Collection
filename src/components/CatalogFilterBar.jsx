import React, { useState } from 'react';
import { useShopify } from '../context/ShopifyContext';

export default function CatalogFilterBar({
  products,
  filters,
  onChangeFilters,
  onResetFilters,
  sortBy,
  onChangeSort,
  filteredCount,
  itemLabel = 'Items'
}) {
  const { formatPrice } = useShopify();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const fabrics = [...new Set(products.map((p) => {
    const f = (p.fabric || '').toLowerCase();
    if (f.includes('mulmul')) return 'Mulmul';
    if (f.includes('chanderi')) return 'Chanderi';
    if (f.includes('banarasi') || f.includes('brocade') || f.includes('tissue')) return 'Silk & Zari';
    if (f.includes('organza')) return 'Organza';
    if (f.includes('linen')) return 'Linen';
    if (f.includes('modal')) return 'Modal Cotton';
    if (f.includes('cotton') || f.includes('cambric')) return 'Pure Cotton';
    return null;
  }).filter(Boolean))];

  const colours = [...new Map(
    products
      .filter((p) => p.colour && p.colourHex)
      .map((p) => [p.colour, { name: p.colour, hex: p.colourHex }])
  ).values()];

  const occasions = [...new Set(products.map((p) => p.occasion).filter(Boolean))];

  const activeFilterCount =
    (filters.fabric !== 'ALL' ? 1 : 0) +
    (filters.colour !== 'ALL' ? 1 : 0) +
    (filters.occasion !== 'ALL' ? 1 : 0) +
    (filters.maxPrice !== 'ALL' ? 1 : 0);

  return (
    <>
      <div className="w-full sticky top-[91px] sm:top-[96px] md:top-[112px] z-30 bg-[#FCF9F8]/98 backdrop-blur-md border-b border-outline-variant/20 py-2.5 sm:py-3 px-4 sm:px-8 lg:px-[2.5cm] shadow-xs">
        <div className="max-w-[1840px] mx-auto flex flex-wrap justify-between items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#121110] text-[#F3E5AB] font-label-caps text-[10px] tracking-widest hover:bg-[#8B6508] hover:text-white transition-colors flex-none"
            >
              <span className="material-symbols-outlined text-[15px]">tune</span>
              <span>FILTERS</span>
              {activeFilterCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 bg-[#D4AF37] text-black rounded-full text-[9px] font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Quick Price Chips */}
            {[
              { id: 'ALL', label: 'All Prices' },
              { id: '1500', label: `Under ${formatPrice(1500)}` },
              { id: '2500', label: `Under ${formatPrice(2500)}` },
              { id: '5000', label: `Under ${formatPrice(5000)}` }
            ].map((pr) => (
              <button
                key={pr.id}
                onClick={() => onChangeFilters({ ...filters, maxPrice: pr.id })}
                className={`hidden sm:inline-block font-label-caps text-[10px] px-2.5 py-1.5 rounded-sm transition-all whitespace-nowrap flex-none ${
                  filters.maxPrice === pr.id
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {pr.label}
              </button>
            ))}

            {activeFilterCount > 0 && (
              <button
                onClick={onResetFilters}
                className="font-label-caps text-[10px] text-[#8B6508] underline px-2 flex-none"
              >
                CLEAR ALL
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <span className="font-body-md text-on-surface-variant text-[11px] sm:text-xs whitespace-nowrap">
              {filteredCount} {itemLabel}
            </span>
            <select
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value)}
              className="bg-transparent font-label-caps text-[10px] sm:text-xs text-primary outline-none cursor-pointer tracking-widest font-semibold"
              aria-label="Sort products"
            >
              <option value="featured">SORT: FEATURED</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="rating">HIGHEST RATED</option>
            </select>
          </div>
        </div>
      </div>

      {/* Multi-Facet Slide-Over Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div onClick={() => setDrawerOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="fixed inset-y-0 left-0 w-full max-w-sm bg-[#FCF9F8] text-primary shadow-2xl border-r border-outline-variant/30 flex flex-col animate-fade-in-up">
            <div className="p-5 border-b border-outline-variant/25 flex items-center justify-between bg-white">
              <div>
                <h3 className="font-headline-md text-lg text-primary">Refine Collection</h3>
                <p className="font-label-caps text-[10px] text-on-surface-variant tracking-widest">
                  {filteredCount} MATCHING {itemLabel.toUpperCase()}
                </p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-on-surface-variant hover:text-primary"
                aria-label="Close filters"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Price */}
              <div>
                <h4 className="font-label-caps text-[10px] text-[#8B6508] tracking-[0.2em] font-semibold mb-3 uppercase">
                  PRICE BUDGET
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'ALL', label: 'All Budgets' },
                    { id: '1500', label: `Under ${formatPrice(1500)}` },
                    { id: '2500', label: `Under ${formatPrice(2500)}` },
                    { id: '5000', label: `Under ${formatPrice(5000)}` },
                    { id: '8000', label: `Under ${formatPrice(8000)}` }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => onChangeFilters({ ...filters, maxPrice: opt.id })}
                      className={`py-2 px-3 border text-left font-label-caps text-[10px] tracking-wider transition-colors ${
                        filters.maxPrice === opt.id
                          ? 'bg-[#121110] text-[#D4AF37] border-[#121110] font-semibold'
                          : 'bg-white border-outline-variant/30 text-primary hover:border-black'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fabric */}
              {fabrics.length > 0 && (
                <div>
                  <h4 className="font-label-caps text-[10px] text-[#8B6508] tracking-[0.2em] font-semibold mb-3 uppercase">
                    FABRIC & WEAVE
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['ALL', ...fabrics].map((fab) => (
                      <button
                        key={fab}
                        onClick={() => onChangeFilters({ ...filters, fabric: fab })}
                        className={`py-1.5 px-3 border font-label-caps text-[10px] tracking-wider transition-colors ${
                          filters.fabric === fab
                            ? 'bg-primary text-on-primary border-primary font-semibold'
                            : 'bg-white border-outline-variant/30 text-on-surface-variant hover:border-black'
                        }`}
                      >
                        {fab}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Occasion */}
              {occasions.length > 0 && (
                <div>
                  <h4 className="font-label-caps text-[10px] text-[#8B6508] tracking-[0.2em] font-semibold mb-3 uppercase">
                    OCCASION
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['ALL', ...occasions].map((occ) => (
                      <button
                        key={occ}
                        onClick={() => onChangeFilters({ ...filters, occasion: occ })}
                        className={`py-1.5 px-3 border font-label-caps text-[10px] tracking-wider transition-colors ${
                          filters.occasion === occ
                            ? 'bg-primary text-on-primary border-primary font-semibold'
                            : 'bg-white border-outline-variant/30 text-on-surface-variant hover:border-black'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Colour Swatches */}
              {colours.length > 0 && (
                <div>
                  <h4 className="font-label-caps text-[10px] text-[#8B6508] tracking-[0.2em] font-semibold mb-3 uppercase">
                    COLOUR PALETTE
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => onChangeFilters({ ...filters, colour: 'ALL' })}
                      className={`py-1.5 px-3 border font-label-caps text-[10px] tracking-wider ${
                        filters.colour === 'ALL'
                          ? 'bg-primary text-on-primary border-primary font-semibold'
                          : 'bg-white border-outline-variant/30 text-on-surface-variant'
                      }`}
                    >
                      ALL
                    </button>
                    {colours.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => onChangeFilters({ ...filters, colour: c.name })}
                        className={`py-1.5 px-2.5 border flex items-center gap-1.5 font-label-caps text-[10px] ${
                          filters.colour === c.name
                            ? 'bg-[#121110] text-[#D4AF37] border-[#121110] font-semibold'
                            : 'bg-white border-outline-variant/30 text-primary'
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: c.hex }} />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-outline-variant/25 bg-white grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  onResetFilters();
                  setDrawerOpen(false);
                }}
                className="py-3 border border-outline-variant text-primary font-label-caps text-[10px] tracking-widest hover:border-black"
              >
                RESET ALL
              </button>
              <button
                onClick={() => setDrawerOpen(false)}
                className="py-3 bg-[#121110] text-[#D4AF37] font-label-caps text-[10px] tracking-widest font-semibold hover:bg-[#8B6508] hover:text-white transition-colors"
              >
                VIEW {filteredCount} RESULTS
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
