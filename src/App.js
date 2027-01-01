import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import PriceComparisonModal from './components/PriceComparisonModal';
import { useUserStore } from './api/userStore';

import MobileAppShell, { isAppClient } from './mobile/MobileAppShell';
import MobileHome from './mobile/MobileHome';
import MobileProducts from './mobile/MobileProducts';
import MobileCart from './mobile/MobileCart';
import MobileCategories from './mobile/MobileCategories';
import DesktopShell from './desktop/DesktopShell';
const WelcomePage = React.lazy(() => import('./components/WelcomePage'));
const DesktopHome = React.lazy(() => import('./desktop/DesktopHome'));
const DesktopProducts = React.lazy(() => import('./desktop/DesktopProducts'));
const DesktopCategories = React.lazy(() => import('./desktop/DesktopCategories'));
const Cart = React.lazy(() => import('./api/Cart'));
const MobileWelcome = React.lazy(() => import('./mobile/MobileWelcome'));
const ProductDetail = React.lazy(() => import('./api/ProductDetail'));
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

// Unified root redirect for every client (website, mobile browser, TWA).
// The installed TWA always cold-starts on the start URL "/?rsapp=1" (full
// document load), so the rsapp param is present in window.location.search
// only on a fresh app launch - the MurasuMan welcome therefore shows on
// every icon launch but never repeats during normal navigation.
// Website visitors see the same welcome once; afterwards "/" goes to the
// remembered destination (app or legacy website key) or /shop.
const AppRootRedirect = () => {
  // Read the query from the router location, not window.location:
  // with useTransitions the router location stays "/?rsapp=1" until the
  // welcome navigation commits, while window.location may already show
  // the destination - reading it here would lose the fresh-launch flag.
  const { search } = useLocation();
  const freshLaunch = new URLSearchParams(search).get('rsapp') === '1';
  const seen = localStorage.getItem('rs_app_welcome_seen_v1') === '1';
  const dest =
    localStorage.getItem('rs_app_welcome_dest_v1') ||
    localStorage.getItem('rs_welcome_dest');
  const returning = seen || Boolean(localStorage.getItem('rs_welcome_dest'));
  const to = freshLaunch
    ? '/app-welcome'
    : returning
    ? dest || '/shop'
    : '/app-welcome';
  return <Navigate to={to} replace />;
};

function App() {
  const { initAuth } = useUserStore();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [isComparisonOpen, setComparisonOpen] = useState(false);

  // Initialize authentication state on app load
  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Presentation selection:
  //  - Installed app clients (rsapp/referrer/Capacitor) always get the
  //    compact app design with bottom navigation.
  //  - Non-app clients get the compact design on narrow viewports
  //    (mobile browsers, incl. bottom nav) and the full-width desktop
  //    design on wide viewports (laptop/monitor browsers).
  const [isWideViewport, setIsWideViewport] = useState(
    () => window.matchMedia('(min-width: 768px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsWideViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const useDesktopShell = !isAppClient && isWideViewport;

  // Branded launch splash (public/index.html): shown only to installed-app
  // clients before the React bundle loads. Fade it out once the routed page
  // has painted, enforcing a short minimum brand-visible time. The splash
  // node only exists for app clients, so website visitors are unaffected.
  useEffect(() => {
    const splash = document.getElementById('rs-splash');
    if (!splash || !splash.classList.contains('rs-splash--app')) return;
    const MIN_VISIBLE_MS = 1100;
    const elapsed = Date.now() - (window.__rsSplashTs || Date.now());
    const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setTimeout(() => {
          splash.classList.add('rs-splash--out');
          const remove = () => splash.isConnected && splash.remove();
          splash.addEventListener('transitionend', remove, { once: true });
          setTimeout(remove, 600); // fallback if transitionend never fires
        }, wait);
      })
    );
  }, []);

  // Unified shell document class: lets mobile-app.css relax the global
  // html/body overflow-x rule (which breaks position:sticky) for every
  // client - website, mobile browser and Android TWA alike.
  useEffect(() => {
    document.documentElement.classList.add('rs-app-mode');
    return () => document.documentElement.classList.remove('rs-app-mode');
  }, []);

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

  const pageLoader = (
    <div className="page-loader" aria-live="polite">
      Loading page...
    </div>
  );

  return (
    <Router basename="/" useTransitions>

      {/* Desktop website: full-width presentation for non-app clients
          on wide viewports. Same APIs/data, desktop components only. */}
      {useDesktopShell && (
        <DesktopShell>
          <Suspense fallback={pageLoader}>
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/app-welcome" element={<WelcomePage />} />
              <Route
                path="/shop"
                element={<DesktopHome onPriceCompare={handlePriceCompare} />}
              />
              <Route
                path="/products"
                element={<DesktopProducts onPriceCompare={handlePriceCompare} />}
              />
              <Route path="/categories" element={<DesktopCategories />} />
              <Route
                path="/ios-categories"
                element={<Navigate to="/categories" replace />}
              />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout mobileApp={false} />} />
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
              <Route path="/login" element={<ExistingUserLogin />} />
              <Route path="/register" element={<ExistingUserRegister />} />
              <Route path="/my-account" element={<MyAccount mobileApp={false} />} />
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
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route
                path="/search"
                element={<SearchResults onPriceCompare={handlePriceCompare} />}
              />
              <Route path="/book-service" element={<BookService mobileApp={false} />} />
              <Route path="/service-engineer-registration" element={<EngineerRegistration />} />
              <Route path="/engineer-login" element={<EngineerLogin />} />
              <Route path="/engineer-activate" element={<EngineerActivate />} />
              <Route path="/engineer-dashboard" element={<EngineerDashboard />} />
            </Routes>
          </Suspense>
        </DesktopShell>
      )}

      {/* Compact mobile-first shell: installed app clients (any width)
          and mobile browsers (narrow viewports). */}
      {!useDesktopShell && (
      <MobileAppShell>
        <Suspense
          fallback={
            <div className="page-loader" aria-live="polite">
              Loading page...
            </div>
          }
        >
          <Routes>
            {/* "/" uses one welcome flow for every client: the welcome
                screen shows once, then "/" redirects to the remembered
                destination or /shop. App cold starts ("?rsapp=1") always
                show the welcome first. */}
            <Route path="/" element={<AppRootRedirect />} />

            <Route path="/app-welcome" element={<MobileWelcome />} />

            <Route
              path="/shop"
              element={<MobileHome onPriceCompare={handlePriceCompare} />}
            />

            <Route
              path="/products"
              element={<MobileProducts onPriceCompare={handlePriceCompare} />}
            />

            <Route path="/categories" element={<MobileCategories />} />
            {/* Legacy app URL - kept as a redirect for compatibility */}
            <Route
              path="/ios-categories"
              element={<Navigate to="/categories" replace />}
            />

            <Route
              path="/category/:slug"
              element={<CategoryProducts onPriceCompare={handlePriceCompare} />}
            />

            <Route path="/product/:id" element={<ProductDetail />} />
            <Route
              path="/search"
              element={<SearchResults onPriceCompare={handlePriceCompare} />}
            />

            <Route path="/cart" element={<MobileCart />} />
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
            <Route
              path="/privacy"
              element={<Navigate to="/privacy-policy" replace />}
            />
            <Route path="/replacement-policy" element={<ReplacementPolicy />} />
            <Route path="/cancellation-policy" element={<CancellationPolicy />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
            <Route path="/book-service" element={<BookService />} />
            <Route path="/service-engineer-registration" element={<EngineerRegistration />} />
            <Route path="/engineer-login" element={<EngineerLogin />} />
            <Route path="/engineer-activate" element={<EngineerActivate />} />
            <Route path="/engineer-dashboard" element={<EngineerDashboard />} />
          </Routes>
        </Suspense>
      </MobileAppShell>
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
