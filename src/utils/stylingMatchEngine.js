import { PRODUCTS } from '../data/products';

/**
 * Styling Match Engine for COMPLETE THE LOOK
 * Matches coordinated partner editions + authentic atelier jewellery/complements.
 */
export function buildCompleteLook(anchorProduct) {
  if (!anchorProduct) {
    anchorProduct = PRODUCTS[0];
  }

  const { category, gender, occasion, styleTags, colour, matchingPairId } = anchorProduct;
  const pool = PRODUCTS.filter((p) => p.id !== anchorProduct.id);

  const scoreCandidate = (candidate) => {
    let score = 0;
    if (candidate.occasion && occasion && candidate.occasion.toLowerCase() === occasion.toLowerCase()) {
      score += 35;
    } else if (candidate.editTag && anchorProduct.editTag && candidate.editTag === anchorProduct.editTag) {
      score += 30;
    } else {
      score += 10;
    }

    if (candidate.styleTags && styleTags) {
      const shared = candidate.styleTags.filter((st) => styleTags.includes(st));
      score += shared.length * 15;
    }

    if (candidate.colour && colour) {
      const candCol = candidate.colour.toLowerCase();
      const anchCol = colour.toLowerCase();
      if (candCol.includes(anchCol) || anchCol.includes(candCol)) {
        score += 20;
      } else if (candCol.includes('gold') || candCol.includes('pearl')) {
        score += 14;
      }
    }
    return score;
  };

  const recommendedItems = [];

  // 1. Always prioritize Coordinated Couple Partner piece if available
  if (matchingPairId) {
    const partner = pool.find((p) => p.id === matchingPairId);
    if (partner) recommendedItems.push(partner);
  }

  // 2. Pair Women's Sarees & Kurtis with real Atelier Jewellery
  if (gender === 'Women' && (category === 'Sarees' || category === 'Kurtis & Suits')) {
    const jewels = pool
      .filter((p) => p.category === 'Jewellery')
      .sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    jewels.forEach((j) => {
      if (recommendedItems.length < 3 && !recommendedItems.some((r) => r.id === j.id)) {
        recommendedItems.push(j);
      }
    });
  } else if (category === 'Jewellery') {
    const sarees = pool.filter((p) => p.category === 'Sarees').sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    const kurtis = pool.filter((p) => p.category === 'Kurtis & Suits').sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    if (sarees[0]) recommendedItems.push(sarees[0]);
    if (kurtis[0]) recommendedItems.push(kurtis[0]);
  }

  // 3. Fill up to 2-3 cohesive complements from same edit/occasion if still under 3
  if (recommendedItems.length < 3) {
    const extras = pool
      .filter((p) => !recommendedItems.some((r) => r.id === p.id))
      .sort((a, b) => scoreCandidate(b) - scoreCandidate(a))
      .slice(0, 3 - recommendedItems.length);
    recommendedItems.push(...extras);
  }

  const fullLookItems = [anchorProduct, ...recommendedItems];

  return {
    anchorProduct,
    lookItems: fullLookItems,
    totalPrice: fullLookItems.reduce((sum, item) => sum + item.price, 0),
    title: `THE ${anchorProduct.occasion ? anchorProduct.occasion.toUpperCase() : 'ROYAL'} STYLED LOOK`
  };
}
