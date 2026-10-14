import { PRODUCTS } from '../data/products';

/**
 * Recommendation Engine for FIND YOUR QUEENS LOOK
 * Uses weighted scoring based on metadata tags:
 * - Occasion match: highest weight (40)
 * - Style match: high weight (30)
 * - Colour match: medium weight (20)
 * - Category match: medium weight (10)
 */

export function calculateRecommendations(preferences) {
  const { occasion, style, colour, category } = preferences;

  const scoredProducts = PRODUCTS.map((product) => {
    let score = 0;

    // 1. Occasion Matching
    if (occasion) {
      const occLower = occasion.toLowerCase();
      if (product.occasion && product.occasion.toLowerCase() === occLower) {
        score += 40;
      } else if (product.editTag && product.editTag.toLowerCase().includes(occLower)) {
        score += 30;
      }
    } else {
      score += 20;
    }

    // 2. Style Matching
    if (style) {
      const styleLower = style.toLowerCase();
      const hasTag = product.styleTags && product.styleTags.some(tag => styleLower.includes(tag.toLowerCase()));
      if (hasTag) {
        score += 30;
      } else if (
        ((styleLower.includes('royal') || styleLower.includes('majestic') || styleLower.includes('bridal')) && 
          (product.tier === 'Festive' || product.subCategory?.includes('Banarasi') || product.subCategory?.includes('Temple'))) ||
        ((styleLower.includes('traditional') || styleLower.includes('heritage') || styleLower.includes('handloom') || styleLower.includes('sacred') || styleLower.includes('vintage')) && 
          (product.category === 'Sarees' || product.subCategory?.includes('Kanjeevaram') || product.subCategory?.includes('Classics'))) ||
        ((styleLower.includes('modern') || styleLower.includes('fusion') || styleLower.includes('contemporary') || styleLower.includes('glamour')) && 
          (product.category?.includes('Kurti') || product.subCategory?.includes('Statement'))) ||
        ((styleLower.includes('minimal') || styleLower.includes('organic') || styleLower.includes('casual') || styleLower.includes('daily') || styleLower.includes('breeze') || styleLower.includes('resort')) && 
          (product.tier === 'Everyday Basic' || product.fabric?.toLowerCase().includes('cotton') || product.subCategory?.includes('Casual'))) ||
        ((styleLower.includes('gentleman') || styleLower.includes('men')) && product.gender === 'Men') ||
        ((styleLower.includes('kid') || styleLower.includes('youthful')) && product.gender === 'Kids') ||
        (styleLower.includes('bold') && (product.colour?.toLowerCase().includes('crimson') || product.colour?.toLowerCase().includes('emerald'))) ||
        (styleLower.includes('romantic') && (product.colour?.toLowerCase().includes('rose') || product.colour?.toLowerCase().includes('pink') || product.subCategory?.includes('Organza')))
      ) {
        score += 25;
      } else {
        score += 10;
      }
    } else {
      score += 15;
    }

    // 3. Colour Matching
    if (colour) {
      const colLower = colour.toLowerCase();
      if (product.colour && (product.colour.toLowerCase().includes(colLower) || colLower.includes(product.colour.toLowerCase()))) {
        score += 20;
      } else if (
        ((colLower.includes('gold') || colLower.includes('mustard') || colLower.includes('saffron') || colLower.includes('copper')) && 
          product.colour && (product.colour.toLowerCase().includes('gold') || product.colour.toLowerCase().includes('yellow') || product.colour.toLowerCase().includes('mustard'))) ||
        ((colLower.includes('red') || colLower.includes('crimson') || colLower.includes('jewel') || colLower.includes('rust')) && 
          product.colour && (product.colour.toLowerCase().includes('red') || product.colour.toLowerCase().includes('crimson') || product.colour.toLowerCase().includes('maroon'))) ||
        ((colLower.includes('emerald') || colLower.includes('mint') || colLower.includes('olive')) && 
          product.colour && (product.colour.toLowerCase().includes('green') || product.colour.toLowerCase().includes('emerald') || product.colour.toLowerCase().includes('sage'))) ||
        ((colLower.includes('midnight') || colLower.includes('indigo') || colLower.includes('teal') || colLower.includes('sky')) && 
          product.colour && (product.colour.toLowerCase().includes('blue') || product.colour.toLowerCase().includes('navy') || product.colour.toLowerCase().includes('indigo') || product.colour.toLowerCase().includes('teal'))) ||
        ((colLower.includes('rose') || colLower.includes('rani') || colLower.includes('peach') || colLower.includes('pastel')) && 
          product.colour && (product.colour.toLowerCase().includes('pink') || product.colour.toLowerCase().includes('rose') || product.colour.toLowerCase().includes('peach'))) ||
        ((colLower.includes('ivory') || colLower.includes('champagne') || colLower.includes('silver')) && 
          product.colour && (product.colour.toLowerCase().includes('white') || product.colour.toLowerCase().includes('ivory') || product.colour.toLowerCase().includes('cream'))) ||
        (colLower.includes('purple') && (product.colour?.toLowerCase().includes('purple') || product.colour?.toLowerCase().includes('wine')))
      ) {
        score += 18;
      } else {
        score += 5;
      }
    } else {
      score += 10;
    }

    // 4. Category Matching
    if (category && category.toLowerCase() !== 'surprise me' && category.toLowerCase() !== 'complete look') {
      const catLower = category.toLowerCase();
      if (product.category && product.category.toLowerCase().includes(catLower)) {
        score += 20;
      } else if (
        (catLower.includes('saree') && product.category === 'Sarees') ||
        (catLower.includes('kurti') && product.category === 'Kurtis & Suits') ||
        (catLower.includes('men') && product.gender === 'Men') ||
        (catLower.includes('kid') && product.gender === 'Kids') ||
        (catLower.includes('jewel') && product.category === 'Jewellery') ||
        (catLower.includes('lehenga') && (product.category.includes('Lehenga') || product.tier === 'Festive')) ||
        (catLower.includes('dupatta') && (product.subCategory?.includes('Dupatta') || product.category === 'Sarees')) ||
        (catLower.includes('everyday') && (product.tier === 'Everyday Basic' || product.styleTags?.includes('dailywear'))) ||
        (catLower.includes('lounge') && (product.fabric?.toLowerCase().includes('cotton') || product.tier === 'Everyday Basic')) ||
        (catLower.includes('bridal') && (product.tier === 'Festive' || product.subCategory?.includes('Banarasi'))) ||
        (catLower.includes('handloom') && (product.subCategory?.includes('Handloom') || product.subCategory?.includes('Kanjeevaram'))) ||
        (catLower.includes('fusion') && (product.styleTags?.includes('modern') || product.category === 'Kurtis & Suits')) ||
        (catLower.includes('coord') && product.category === 'Kurtis & Suits') ||
        (catLower.includes('atelier') && (product.tier === 'Festive' || product.category === 'Sarees'))
      ) {
        score += 18;
      } else {
        score += 5;
      }
    } else {
      score += 10;
    }

    return { product, score };
  });

  // Sort by highest recommendation score
  scoredProducts.sort((a, b) => b.score - a.score);

  const rankedProducts = scoredProducts.map((sp) => sp.product);

  // Compose "Complete the Look" Stylist Ensemble
  const mainGarment = rankedProducts.find((p) => p.category === 'Sarees' || p.category === 'Kurtis & Suits' || p.category === "Men's Ethnic") || PRODUCTS[0];
  const secondary = rankedProducts.find((p) => p.id !== mainGarment.id && (p.gender === mainGarment.gender || p.category === 'Jewellery')) || PRODUCTS[1] || PRODUCTS[0];
  const accessory = rankedProducts.find((p) => p.category === 'Jewellery') || PRODUCTS[2] || PRODUCTS[0];

  const ensembleItems = Array.from(new Set([mainGarment, secondary, accessory])).filter(Boolean);
  const ensembleTotalPrice = ensembleItems.reduce((sum, item) => sum + item.price, 0);

  return {
    recommendations: rankedProducts.slice(0, 6),
    ensemble: {
      items: ensembleItems,
      totalPrice: ensembleTotalPrice,
      title: `${occasion ? occasion.toUpperCase() : 'ROYAL'} HERITAGE ENSEMBLE`
    }
  };
}
