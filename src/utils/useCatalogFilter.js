import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export function useCatalogFilter(baseProducts, initialSub = 'ALL', subMatcher) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [subTab, setSubTab] = useState(() => searchParams.get('sub') || initialSub);
  const [filters, setFilters] = useState(() => ({
    fabric: searchParams.get('fabric') || 'ALL',
    colour: searchParams.get('colour') || 'ALL',
    occasion: searchParams.get('occasion') || 'ALL',
    maxPrice: searchParams.get('maxPrice') || 'ALL'
  }));
  const [sortBy, setSortBy] = useState(() => searchParams.get('sort') || 'featured');

  // Sync if URL changes externally (e.g. clicking a mega-menu link)
  useEffect(() => {
    const subParam = searchParams.get('sub');
    const fabricParam = searchParams.get('fabric');
    const maxPriceParam = searchParams.get('maxPrice');
    const colourParam = searchParams.get('colour');
    const occasionParam = searchParams.get('occasion');
    const sortParam = searchParams.get('sort');

    if (subParam !== null) setSubTab(subParam || initialSub);
    if (fabricParam !== null || maxPriceParam !== null || colourParam !== null || occasionParam !== null) {
      setFilters((prev) => ({
        fabric: fabricParam || prev.fabric,
        colour: colourParam || prev.colour,
        occasion: occasionParam || prev.occasion,
        maxPrice: maxPriceParam || prev.maxPrice
      }));
    }
    if (sortParam !== null) setSortBy(sortParam || 'featured');
  }, [searchParams, initialSub]);

  const updateUrlParams = (nextSub, nextFilters, nextSort) => {
    const params = new URLSearchParams();
    if (nextSub && nextSub !== 'ALL') params.set('sub', nextSub);
    if (nextFilters.fabric && nextFilters.fabric !== 'ALL') params.set('fabric', nextFilters.fabric);
    if (nextFilters.colour && nextFilters.colour !== 'ALL') params.set('colour', nextFilters.colour);
    if (nextFilters.occasion && nextFilters.occasion !== 'ALL') params.set('occasion', nextFilters.occasion);
    if (nextFilters.maxPrice && nextFilters.maxPrice !== 'ALL') params.set('maxPrice', nextFilters.maxPrice);
    if (nextSort && nextSort !== 'featured') params.set('sort', nextSort);
    setSearchParams(params, { replace: true });
  };

  const handleSubChange = (nextSub) => {
    setSubTab(nextSub);
    updateUrlParams(nextSub, filters, sortBy);
  };

  const handleFiltersChange = (nextFilters) => {
    setFilters(nextFilters);
    updateUrlParams(subTab, nextFilters, sortBy);
  };

  const handleSortChange = (nextSort) => {
    setSortBy(nextSort);
    updateUrlParams(subTab, filters, nextSort);
  };

  const resetFilters = () => {
    const clean = { fabric: 'ALL', colour: 'ALL', occasion: 'ALL', maxPrice: 'ALL' };
    setSubTab('ALL');
    setFilters(clean);
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const list = baseProducts.filter((p) => {
      if (subTab !== 'ALL' && subMatcher && !subMatcher(p, subTab)) return false;

      if (filters.fabric !== 'ALL') {
        const fab = (p.fabric || '').toLowerCase();
        const sub = (p.subCategory || '').toLowerCase();
        const needle = filters.fabric.toLowerCase();
        if (needle === 'silk & zari') {
          if (!fab.includes('silk') && !fab.includes('zari') && !sub.includes('banarasi')) return false;
        } else if (needle === 'pure cotton') {
          if (!fab.includes('cotton') && !fab.includes('cambric')) return false;
        } else if (!fab.includes(needle) && !sub.includes(needle)) {
          return false;
        }
      }

      if (filters.colour !== 'ALL' && p.colour !== filters.colour) return false;
      if (filters.occasion !== 'ALL' && p.occasion !== filters.occasion) return false;
      if (filters.maxPrice !== 'ALL' && p.price > Number(filters.maxPrice)) return false;

      return true;
    });

    if (sortBy === 'price-low') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [baseProducts, subTab, filters, sortBy, subMatcher]);

  return {
    subTab,
    setSubTab: handleSubChange,
    filters,
    setFilters: handleFiltersChange,
    sortBy,
    setSortBy: handleSortChange,
    resetFilters,
    filteredProducts
  };
}
