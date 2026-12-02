import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { ShopifyProvider, useShopify } from './context/ShopifyContext';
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

// Pages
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
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import TrackOrderPage from './pages/TrackOrderPage';
import PolicyPage from './pages/PolicyPage';

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const {
    cartItems,
    wishlistItems,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist
  } = useShopify();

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
  const [quizSelections, setQuizSelections] = useState(null);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleAddToCart = (product, options = {}) => {
    const addedItem = addToCart(product, options);
    const sizeNote = addedItem.selectedSize ? ` (${addedItem.selectedSize})` : '';
    showToast(`Added "${product.name}"${sizeNote} to your Shopping Bag.`);
  };

  const handleToggleWishlist = (product) => {
    const added = toggleWishlist(product);
    showToast(added ? `Saved "${product.name}" to Wishlist.` : `Removed "${product.name}" from Wishlist.`);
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

  const handleSetActivePage = (page) => {
    const target = !page || page === 'home' ? '/' : `/${page.replace(/^\//, '')}`;
    navigate(target);
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className={`min-h-screen bg-background text-on-background flex flex-col relative font-body-md selection:bg-tertiary-fixed selection:text-tertiary-container ${
        atmosphereEnabled ? 'jharokha-active' : 'jharokha-inactive'
      }`}
    >
      <ScrollToTop />
      <JharokhaAtmosphere enabled={atmosphereEnabled} />

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141414] text-[#F3E5AB] font-label-caps text-xs px-6 py-3.5 shadow-2xl tracking-widest animate-fade-in-up border border-[#D4AF37]/50 flex items-center gap-2">
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <Header
        cartCount={totalBagCount}
        wishlistCount={wishlistItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
        atmosphereEnabled={atmosphereEnabled}
        onToggleAtmosphere={handleToggleAtmosphere}
      />

      <main className={`${isHome ? 'pt-0' : 'pt-[80px] sm:pt-[96px] md:pt-[112px]'} pb-20 md:pb-0 w-full flex-1`}>
        <Routes>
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
          <Route
            path="/product/:id"
            element={
              <ProductDetailPage
                product={selectedProduct}
                onSelectProduct={handleSelectProduct}
                onQuickView={(p) => setQuickViewProduct(p)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistItems={wishlistItems}
                onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
                onOpenAppointment={() => setIsAppointmentOpen(true)}
              />
            }
          />
          <Route path="/custom-stitching" element={<CustomStitchingPage />} />
          <Route path="/concierge" element={<CustomStitchingPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route
            path="/edits"
            element={
              <EditsPage
                onSelectProduct={handleSelectProduct}
                onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
                setActivePage={handleSetActivePage}
              />
            }
          />
          <Route path="/prive" element={<PrivePage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/quiz" element={<StylingQuizPage onCompleteQuiz={(selections) => setQuizSelections(selections)} setActivePage={handleSetActivePage} />} />
          <Route
            path="/bespoke-edit"
            element={
              <BespokeEditPage
                quizSelections={quizSelections}
                onAddToCart={handleAddToCart}
                onSelectProduct={handleSelectProduct}
                setActivePage={handleSetActivePage}
              />
            }
          />
          <Route
            path="/checkout"
            element={<CheckoutPage onOrderSuccess={(order) => showToast(`Order ${order.id} confirmed!`)} />}
          />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/policies/shipping" element={<PolicyPage section="shipping" />} />
          <Route path="/policies/returns" element={<PolicyPage section="returns" />} />
          <Route path="/policies/privacy" element={<PolicyPage section="privacy" />} />
          <Route path="/policies/terms" element={<PolicyPage section="privacy" />} />
          <Route path="/faq" element={<PolicyPage section="faq" />} />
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

      <Footer />

      <MobileBottomNav
        onOpenFindYourLook={() => setIsFindYourLookOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        cartCount={totalBagCount}
        wishlistCount={wishlistItems.length}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onAddToCart={handleAddToCart}
        onNavigateToCheckout={() => navigate('/checkout')}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={(id) => toggleWishlist({ id })}
        onMoveToCart={(product) => handleAddToCart(product)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onAddToCart={handleAddToCart}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistItems.some((i) => i.id === quickViewProduct.id) : false}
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
        setActivePage={handleSetActivePage}
      />

      <LookDetailModal
        product={activeLookProduct}
        onClose={() => setActiveLookProduct(null)}
        onSelectProduct={handleSelectProduct}
      />

      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ShopifyProvider>
      <AppShell />
    </ShopifyProvider>
  );
}
