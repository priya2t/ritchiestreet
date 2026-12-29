import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';

import Header from './components/Header';
import Footer from './components/Footer';
import BrandAnnouncer from './components/BrandAnnouncer';
import PriceComparisonModal from './components/PriceComparisonModal';
import { useUserStore } from './api/userStore';

import IOSAppShell from './ios/IOSAppShell';
import MobileAppShell from './mobile/MobileAppShell';
import MobileHome from './mobile/MobileHome';
import MobileProducts from './mobile/MobileProducts';
import MobileCart from './mobile/MobileCart';
import MobileCategories from './mobile/MobileCategories';
const WelcomePage = React.lazy(() => import('./components/WelcomePage'));
const MobileWelcome = React.lazy(() => import('./mobile/MobileWelcome'));
const Home = React.lazy(() => import('./api/Home'));
const ProductsPage = React.lazy(() => import('./api/ProductsPage'));
const ProductDetail = React.lazy(() => import('./api/ProductDetail'));
const Cart = React.lazy(() => import('./api/Cart'));
const Checkout = React.lazy(() => import('./api/Checkout'));
const OrderSuccess = React.lazy(() => import('./api/OrderSuccess'));
const ExistingUserLogin = React.lazy(() => import('./components/ExistingUserLogin'));
const ExistingUserRegister = React.lazy(() => import('./components/ExistingUserRegister'));
const MyAccount = React.lazy(() => import('./api/MyAccount'));
const About = React.lazy(() => import('./components/About'));
const Contact = React.lazy(() => import('./components/Contact'));
const Services = React.lazy(() => import('./components/Services'));
const Terms = React.lazy(() => import('./components/Terms'));
const PrivacyPolicy = React.lazy(() => import('./components/PrivacyPolicy'));
const ReplacementPolicy = React.lazy(() => import('./components/ReplacementPolicy'));
const CancellationPolicy = React.lazy(() => import('./components/CancellationPolicy'));
const DeleteAccount = React.lazy(() => import('./components/DeleteAccount'));
const CategoryProducts = React.lazy(() => import('./api/CategoryProducts'));
const SearchResults = React.lazy(() => import('./api/SearchResults'));
const BookService = React.lazy(() => import('./components/BookService'));
const EngineerRegistration = React.lazy(() => import('./components/EngineerRegistration'));
const EngineerLogin = React.lazy(() => import('./components/EngineerLogin'));
const EngineerActivate = React.lazy(() => import('./components/EngineerActivate'));
const EngineerDashboard = React.lazy(() => import('./components/EngineerDashboard'));

// App-only root redirect. The installed TWA always cold-starts on the
// start URL "/?rsapp=1" (full document load), so the rsapp param is
// present in window.location.search only on a fresh app launch. In-app
// SPA navigation to "/" (e.g. footer Home link) has no query param and
// keeps the previous seen/destination behaviour - the MurasuMan welcome
// animation therefore shows on every icon launch but never repeats
// during normal in-app navigation.
const AppRootRedirect = () => {
  // Read the query from the router location, not window.location:
  // with useTransitions the router location stays "/?rsapp=1" until the
  // welcome navigation commits, while window.location may already show
  // the destination - reading it here would lose the fresh-launch flag.
  const { search } = useLocation();
  const freshLaunch = new URLSearchParams(search).get('rsapp') === '1';
  const seen = localStorage.getItem('rs_app_welcome_seen_v1') === '1';
  const dest = localStorage.getItem('rs_app_welcome_dest_v1');
  const to = freshLaunch
    ? '/app-welcome'
    : seen
    ? dest || '/shop'
    : '/app-welcome';
  return <Navigate to={to} replace />;
};

function App() {
  const { initAuth } = useUserStore();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [isComparisonOpen, setComparisonOpen] = useState(false);

  // Detect native iOS application.
  // Normal website and Android TWA retain their existing layout.
const isIOSPreview = (() => {
  if (process.env.NODE_ENV !== 'development') return false;

  const params = new URLSearchParams(window.location.search);

  if (params.get('iosPreview') === '1') {
    sessionStorage.setItem('iosPreview', '1');
  }

  return sessionStorage.getItem('iosPreview') === '1';
})();

const isIOSApp =
  (Capacitor.isNativePlatform() &&
    Capacitor.getPlatform() === 'ios') ||
  isIOSPreview;
// Detect Android TWA using its dedicated launch parameter.
const isAndroidApp = (() => {
  const params = new URLSearchParams(window.location.search);

  if (params.get('rsapp') === '1') {
    sessionStorage.setItem('rsapp', '1');
    return true;
  }

  // Installed Android TWA (Bubblewrap/WebAPK) launches report an
  // android-app:// referrer containing the package ID.
  // Persist it for the rest of the browsing session.
  if (
    typeof document !== 'undefined' &&
    document.referrer &&
    document.referrer.startsWith(
      'android-app://com.maktechnologyindia.ritchiestreet'
    )
  ) {
    sessionStorage.setItem('rsapp', '1');
    return true;
  }
  

  return sessionStorage.getItem('rsapp') === '1';
})();

// Capacitor.isNativePlatform() covers both iOS and Android native shells.
// The rsapp/iosPreview params remain as fallbacks for TWA/preview launches.
const isMobileApp = isIOSApp || isAndroidApp || Capacitor.isNativePlatform();
  // Initialize authentication state on app load
  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // App-only document class: lets mobile-app.css relax the global
  // html/body overflow-x rule (which breaks position:sticky) without
  // touching the normal website.
  useEffect(() => {
    if (!isMobileApp) return undefined;
    document.documentElement.classList.add('rs-app-mode');
    return () => document.documentElement.classList.remove('rs-app-mode');
  }, [isMobileApp]);

  // Disable right-click context menu and drag-save on images only
  useEffect(() => {
    const blockImageActions = (e) => {
      if (e.target instanceof HTMLElement && e.target.closest('img')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', blockImageActions);
    document.addEventListener('dragstart', blockImageActions);

    return () => {
      document.removeEventListener('contextmenu', blockImageActions);
      document.removeEventListener('dragstart', blockImageActions);
    };
  }, []);

  const handlePriceCompare = (product, price) => {
    setSelectedProduct(product);
    setSelectedPrice(price);
    setComparisonOpen(true);
  };

  const handleCloseComparison = () => {
    setComparisonOpen(false);
    setSelectedProduct(null);
    setSelectedPrice(0);
  };

  return (
    <Router basename="/" useTransitions>

      {/* Existing website header - hidden only in native iOS */}
      {!isMobileApp && <Header />}

      {/* Native iOS app shell */}
     {isMobileApp && (
        <MobileAppShell>
          <Suspense
            fallback={
              <div className="page-loader" aria-live="polite">
                Loading page...
              </div>
            }
          >
            <Routes>
              <Route
                path="/shop"
                element={<MobileHome onPriceCompare={handlePriceCompare} />}
              />

              <Route
                path="/categories"
                element={<MobileCategories />}
              />

              {/* Legacy app URL - kept as a redirect for compatibility */}
              <Route
                path="/ios-categories"
                element={<Navigate to="/categories" replace />}
              />

              <Route
                path="/products"
                element={<MobileProducts onPriceCompare={handlePriceCompare} />}
              />

              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<MobileCart />} />
              <Route path="/checkout" element={<Checkout mobileApp />} />
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
              <Route path="/login" element={<ExistingUserLogin />} />
              <Route path="/register" element={<ExistingUserRegister />} />
              <Route path="/my-account" element={<MyAccount mobileApp />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/services" element={<Services />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route
                path="/privacy"
                element={<Navigate to="/privacy-policy" replace />}
              />
              <Route path="/replacement-policy" element={<ReplacementPolicy />} />
              <Route path="/cancellation-policy" element={<CancellationPolicy />} />
              <Route path="/delete-account" element={<DeleteAccount />} />

              <Route
                path="/category/:slug"
                element={<CategoryProducts onPriceCompare={handlePriceCompare} />}
              />

              <Route
                path="/search"
                element={<SearchResults onPriceCompare={handlePriceCompare} />}
              />

              <Route path="/book-service" element={<BookService mobileApp />} />
              <Route path="/service-engineer-registration" element={<EngineerRegistration />} />
              <Route path="/engineer-login" element={<EngineerLogin />} />
              <Route path="/engineer-activate" element={<EngineerActivate />} />
              <Route path="/engineer-dashboard" element={<EngineerDashboard />} />

              <Route path="/" element={<AppRootRedirect />} />

<Route path="/app-welcome" element={<MobileWelcome />} />
            </Routes>
          </Suspense>
        </MobileAppShell>
      )}

      {/* Original website layout - completely preserved */}
      {!isMobileApp && (
        <>
          <Suspense
            fallback={
              <div className="page-loader" aria-live="polite">
                Loading page...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/shop" element={<Home onPriceCompare={handlePriceCompare} />} />
              <Route path="/products" element={<ProductsPage onPriceCompare={handlePriceCompare} />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
              <Route path="/login" element={<ExistingUserLogin />} />
              <Route path="/register" element={<ExistingUserRegister />} />
              <Route path="/my-account" element={<MyAccount />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/services" element={<Services />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
              <Route path="/replacement-policy" element={<ReplacementPolicy />} />
              <Route path="/cancellation-policy" element={<CancellationPolicy />} />
              <Route path="/delete-account" element={<DeleteAccount />} />
              <Route path="/category/:slug" element={<CategoryProducts onPriceCompare={handlePriceCompare} />} />
              <Route path="/search" element={<SearchResults onPriceCompare={handlePriceCompare} />} />
              <Route path="/book-service" element={<BookService />} />
              <Route path="/service-engineer-registration" element={<EngineerRegistration />} />
              <Route path="/engineer-login" element={<EngineerLogin />} />
              <Route path="/engineer-activate" element={<EngineerActivate />} />
              <Route path="/engineer-dashboard" element={<EngineerDashboard />} />
            </Routes>
          </Suspense>

          <BrandAnnouncer />
          <Footer />
        </>
      )}

      {/* Shared price comparison functionality */}
      <PriceComparisonModal
        key={selectedProduct?.id || 'modal'}
        isOpen={isComparisonOpen}
        onClose={handleCloseComparison}
        product={selectedProduct}
        price={selectedPrice}
      />

    </Router>
  );
}

export default App;
