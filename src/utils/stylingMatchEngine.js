import { PRODUCTS } from '../data/products';

/**
 * Bidirectional Styling Match Engine for COMPLETE THE LOOK
 * Operates symmetrically starting from ANY category anchor:
 * - Sarees/Dresses -> Necklace + Earrings + Bangles + Clutch
 * - Jewellery (Necklace/Earrings) -> Saree/Dress + complementary jewellery
 */

export function buildCompleteLook(anchorProduct) {
  if (!anchorProduct) {
    anchorProduct = PRODUCTS[0];
  }

  const { category, subCategory, occasion, styleTags, colour } = anchorProduct;

  // Candidate pool excluding anchor product
  const pool = PRODUCTS.filter((p) => p.id !== anchorProduct.id);

  // Score candidate product against anchor product
  const scoreCandidate = (candidate) => {
    let score = 0;

    // 1. Occasion Compatibility (35 points)
    if (candidate.occasion && occasion && candidate.occasion.toLowerCase() === occasion.toLowerCase()) {
      score += 35;
    } else if (candidate.editTag && anchorProduct.editTag && candidate.editTag === anchorProduct.editTag) {
      score += 30;
    } else {
      score += 15;
    }

    // 2. Style Compatibility (35 points)
    if (candidate.styleTags && styleTags) {
      const sharedStyles = candidate.styleTags.filter((st) => styleTags.includes(st));
      score += sharedStyles.length * 15;
    }

    // 3. Colour Harmony (20 points)
    if (candidate.colour && colour) {
      const candCol = candidate.colour.toLowerCase();
      const anchCol = colour.toLowerCase();

      if (candCol.includes(anchCol) || anchCol.includes(candCol)) {
        score += 20;
      } else if (
        (anchCol.includes('crimson') || anchCol.includes('red')) && (candCol.includes('gold') || candCol.includes('emerald')) ||
        (anchCol.includes('ivory') && (candCol.includes('gold') || candCol.includes('ruby'))) ||
        (anchCol.includes('emerald') && (candCol.includes('gold') || candCol.includes('polki')))
      ) {
        score += 18;
      } else {
        score += 8;
      }
    }

    // 4. Craft & Material Harmony (10 points)
    if (candidate.fabric && anchorProduct.fabric && (candidate.fabric.includes('Gold') || anchorProduct.fabric.includes('Silk'))) {
      score += 10;
    }

    return score;
  };

  let recommendedItems = [];

  // Determine complementary categories needed
  if (category === 'Sarees' || category === 'Dresses') {
    // Need: Necklace, Earrings, Bangles
    const necklaces = pool.filter((p) => p.category === 'Jewellery' && (p.subCategory === 'Temple' || p.subCategory === 'Gold Classics')).sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    const earrings = pool.filter((p) => p.category === 'Jewellery' && p.subCategory === 'Statement').sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    const bangles = pool.filter((p) => p.category === 'Jewellery' && p.subCategory === 'Gold Classics').sort((a, b) => scoreCandidate(b) - scoreCandidate(a));

    if (necklaces[0]) recommendedItems.push(necklaces[0]);
    if (earrings[0]) recommendedItems.push(earrings[0]);
    if (bangles[0]) recommendedItems.push(bangles[0]);
  } else if (category === 'Jewellery') {
    // Reverse Logic: Starting from Jewellery -> Need Saree/Dress + complementary Jewels
    const garments = pool.filter((p) => p.category === 'Sarees' || p.category === 'Dresses').sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    const otherJewels = pool.filter((p) => p.category === 'Jewellery' && p.id !== anchorProduct.id).sort((a, b) => scoreCandidate(b) - scoreCandidate(a));

    if (garments[0]) recommendedItems.push(garments[0]);
    if (otherJewels[0]) recommendedItems.push(otherJewels[0]);
    if (otherJewels[1]) recommendedItems.push(otherJewels[1]);
  } else {
    // Default fallback
    recommendedItems = pool.slice(0, 3);
  }

  // Ensure at least 2 complementary items exist
  if (recommendedItems.length < 2) {
    const additional = pool.filter((p) => !recommendedItems.some((r) => r.id === p.id)).slice(0, 3 - recommendedItems.length);
    recommendedItems = [...recommendedItems, ...additional];
  }

  // Ensure unique list including anchor
  const fullLookItems = [anchorProduct, ...recommendedItems];

  // Hotspot coordinates for editorial visual placement
  const hotspots = [
    { id: anchorProduct.id, x: 50, y: 30, label: anchorProduct.shortName || anchorProduct.name, item: anchorProduct },
    ...recommendedItems.map((item, idx) => {
      const positions = [
        { x: 30, y: 48 },
        { x: 72, y: 42 },
        { x: 42, y: 75 }
      ];
      return {
        id: item.id,
        x: positions[idx % positions.length].x,
        y: positions[idx % positions.length].y,
        label: item.shortName || item.name,
        item
      };
    })
  ];

  return {
    anchorProduct,
    lookItems: fullLookItems,
    hotspots,
    totalPrice: fullLookItems.reduce((sum, item) => sum + item.price, 0),
    title: `THE ${anchorProduct.occasion ? anchorProduct.occasion.toUpperCase() : 'ROYAL'} STYLED LOOK`
  };
}
