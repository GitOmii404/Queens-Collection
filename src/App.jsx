import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { ShopifyProvider } from './context/ShopifyContext';
import JharokhaAtmosphere from './components/JharokhaAtmosphere';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchModal from './components/SearchModal';
import QuickViewModal from './components/QuickViewModal';
import FindYourLookModal from './components/FindYourLookModal';
import LookDetailModal from './components/LookDetailModal';
import AppointmentModal from './components/AppointmentModal';
import MobileBottomNav from './components/MobileBottomNav';

// Dedicated Individual Category Pages
import HomePage from './pages/HomePage';
import WomenCollectionPage from './pages/WomenCollectionPage';
import MenCollectionPage from './pages/MenCollectionPage';
import SareesPage from './pages/SareesPage';
import KurtisPage from './pages/KurtisPage';
import EverydayBasicsPage from './pages/EverydayBasicsPage';
import FestivePage from './pages/FestivePage';
import CustomStitchingPage from './pages/CustomStitchingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import JournalPage from './pages/JournalPage';
import EditsPage from './pages/EditsPage';
import PrivePage from './pages/PrivePage';
import AccountPage from './pages/AccountPage';
import StylingQuizPage from './pages/StylingQuizPage';
import BespokeEditPage from './pages/BespokeEditPage';

export default function App() {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [atmosphereEnabled, setAtmosphereEnabled] = useState(true);

  // Overlay States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFindYourLookOpen, setIsFindYourLookOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [activeLookProduct, setActiveLookProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Cart & Wishlist State
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [quizSelections, setQuizSelections] = useState(null);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Cart Actions
  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your Shopping Bag.`);
  };

  const handleUpdateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === productId ? { ...item, quantity: newQty } : item));
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  // Wishlist Actions
  const handleToggleWishlist = (product) => {
    setWishlistItems(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from Wishlist.`);
        return prev.filter(item => item.id !== product.id);
      } else {
        showToast(`Saved "${product.name}" to Wishlist.`);
        return [...prev, product];
      }
    });
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    navigate(`/product/${product.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAtmosphere = () => {
    const nextState = !atmosphereEnabled;
    setAtmosphereEnabled(nextState);
    showToast(nextState ? 'Royal Jharokha Ambience: Active ✨' : 'Royal Jharokha Ambience: Muted');
  };

  return (
    <ShopifyProvider>
      <div className={`min-h-screen bg-background text-on-background flex flex-col relative font-body-md selection:bg-tertiary-fixed selection:text-tertiary-container ${atmosphereEnabled ? 'jharokha-active' : 'jharokha-inactive'}`}>
        {/* Scroll To Top on route change */}
        <ScrollToTop />

        {/* Ambient Jharokha Layer */}
        <JharokhaAtmosphere enabled={atmosphereEnabled} />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#141414] text-[#F3E5AB] font-label-caps text-xs px-6 py-3.5 shadow-2xl tracking-widest animate-fade-in-up border border-[#D4AF37]/50 flex items-center gap-2">
            <span>✨</span>
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header Navigation with real route links */}
        <Header 
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          wishlistCount={wishlistItems.length}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
          atmosphereEnabled={atmosphereEnabled}
          onToggleAtmosphere={handleToggleAtmosphere}
        />

        {/* Main Route View Router */}
        <main className="pt-[80px] sm:pt-[96px] md:pt-[112px] pb-16 md:pb-0 w-full flex-1">
          <Routes>
            {/* 1. Home Page */}
            <Route 
              path="/" 
              element={
                <HomePage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                  onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
                  onOpenLookDetail={(p) => setActiveLookProduct(p)}
                />
              } 
            />

            {/* 2. Women's Collection Page */}
            <Route 
              path="/women" 
              element={
                <WomenCollectionPage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                />
              } 
            />

            {/* 3. Men's Ethnic Studio Page */}
            <Route 
              path="/men" 
              element={
                <MenCollectionPage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                />
              } 
            />

            {/* 4. Homemade Sarees Dedicated Page */}
            <Route 
              path="/sarees" 
              element={
                <SareesPage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                />
              } 
            />

            {/* 5. Kurtis & Suit Sets Dedicated Page */}
            <Route 
              path="/kurtis" 
              element={
                <KurtisPage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                />
              } 
            />

            {/* 6. Everyday Basics Dedicated Page */}
            <Route 
              path="/basics" 
              element={
                <EverydayBasicsPage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                />
              } 
            />

            {/* 7. Festive Celebrations Dedicated Page */}
            <Route 
              path="/festive" 
              element={
                <FestivePage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                />
              } 
            />

            {/* 8. Dedicated Product Detail Page */}
            <Route 
              path="/product/:id" 
              element={
                <ProductDetailPage 
                  product={selectedProduct}
                  onSelectProduct={handleSelectProduct}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                  onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
                  onOpenAppointment={() => setIsAppointmentOpen(true)}
                />
              } 
            />

            {/* 9. Custom Sizing & Alterations Page */}
            <Route path="/custom-stitching" element={<CustomStitchingPage />} />
            <Route path="/concierge" element={<CustomStitchingPage />} />

            {/* 10. Our Story / Journal Page */}
            <Route path="/journal" element={<JournalPage />} />

            {/* 11. Editorial Portfolios Page */}
            <Route 
              path="/edits" 
              element={
                <EditsPage 
                  onSelectProduct={handleSelectProduct}
                  onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
                />
              } 
            />

            {/* 12. Queens Privé */}
            <Route path="/prive" element={<PrivePage />} />

            {/* 13. My Account */}
            <Route path="/account" element={<AccountPage />} />

            {/* 14. AI Styling Quiz */}
            <Route 
              path="/quiz" 
              element={
                <StylingQuizPage 
                  onCompleteQuiz={(selections) => setQuizSelections(selections)}
                />
              } 
            />

            {/* 15. Bespoke Edit */}
            <Route 
              path="/bespoke-edit" 
              element={
                <BespokeEditPage 
                  quizSelections={quizSelections}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={handleSelectProduct}
                />
              } 
            />

            {/* Fallback to Home */}
            <Route 
              path="*" 
              element={
                <HomePage 
                  onSelectProduct={handleSelectProduct}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistItems={wishlistItems}
                  onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
                  onOpenLookDetail={(p) => setActiveLookProduct(p)}
                />
              } 
            />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Mobile-First Sticky Bottom Navigation Bar */}
        <MobileBottomNav 
          onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          wishlistCount={wishlistItems.length}
        />

        {/* Drawers & Overlays */}
        <CartDrawer 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
        />

        <WishlistDrawer 
          isOpen={isWishlistOpen}
          onClose={() => setIsWishlistOpen(false)}
          wishlistItems={wishlistItems}
          onRemoveFromWishlist={(id) => handleToggleWishlist({ id })}
          onMoveToCart={(product) => handleAddToCart(product)}
        />

        <SearchModal 
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectProduct={handleSelectProduct}
        />

        <QuickViewModal 
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={quickViewProduct ? wishlistItems.some(i => i.id === quickViewProduct.id) : false}
          onFullDetails={handleSelectProduct}
        />

        <FindYourLookModal 
          isOpen={isFindYourLookOpen}
          onClose={() => setIsFindYourLookOpen(false)}
          onSelectProduct={handleSelectProduct}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistItems={wishlistItems}
        />

        <LookDetailModal 
          product={activeLookProduct}
          onClose={() => setActiveLookProduct(null)}
          onSelectProduct={handleSelectProduct}
        />

        <AppointmentModal 
          isOpen={isAppointmentOpen}
          onClose={() => setIsAppointmentOpen(false)}
        />
      </div>
    </ShopifyProvider>
  );
}
