import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';

const ShopifyContext = createContext();

export function ShopifyProvider({ children }) {
  const [shopifyConfig] = useState({
    storeDomain: 'queens-collection.myshopify.com',
    apiVersion: '2024-04',
    isReady: true // Ready for Shopify Storefront API integration
  });

  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [customerSession, setCustomerSession] = useState({
    isLoggedIn: false,
    name: 'Her Highness',
    email: 'guest@queenscollection.com',
    orders: [
      {
        id: 'QC-2024-8891',
        date: '14 Aug 2024',
        total: 145000,
        status: 'Delivered',
        items: ['The Crimson Heirloom Banarasi']
      }
    ]
  });

  const trackProductView = (product) => {
    if (!product || !product.id) return;
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 6);
    });
  };

  const createShopifyCheckout = (cartItems) => {
    // Modular Shopify Checkout Trigger
    const checkoutLineItems = cartItems.map((item) => `${item.id}:${item.quantity}`).join(',');
    console.log(`[Shopify Integration] Initiating checkout for domain ${shopifyConfig.storeDomain} with items:`, checkoutLineItems);
    
    // Simulate seamless checkout redirection
    return `https://${shopifyConfig.storeDomain}/cart/${checkoutLineItems}`;
  };

  return (
    <ShopifyContext.Provider 
      value={{
        shopifyConfig,
        recentlyViewed,
        trackProductView,
        customerSession,
        setCustomerSession,
        createShopifyCheckout,
        allProducts: PRODUCTS
      }}
    >
      {children}
    </ShopifyContext.Provider>
  );
}

export function useShopify() {
  const context = useContext(ShopifyContext);
  if (!context) {
    throw new Error('useShopify must be used within a ShopifyProvider');
  }
  return context;
}
