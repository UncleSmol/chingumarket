/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import { useTheme } from './context/ThemeContext';

// Lazy load pages
const Home = React.lazy(() => import('./pages/Home'));
const Shop = React.lazy(() => import('./pages/Shop'));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'));
const Cart = React.lazy(() => import('./pages/Cart'));
const Wishlist = React.lazy(() => import('./pages/Wishlist'));
const Auth = React.lazy(() => import('./pages/Auth'));
const Profile = React.lazy(() => import('./pages/Profile'));
const Tracking = React.lazy(() => import('./pages/Tracking'));
const SearchPage = React.lazy(() => import('./pages/SearchPage'));
const ReviewsPage = React.lazy(() => import('./pages/ReviewsPage'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = React.lazy(() => import('./pages/TermsOfService'));

// Admin
const AdminDashboard = React.lazy(() => import('./pages/admin/Dashboard'));
const AdminProducts = React.lazy(() => import('./pages/admin/Products'));
const AdminOrders = React.lazy(() => import('./pages/admin/Orders'));

const NotFound = React.lazy(() => import('./pages/NotFound'));

const LoadingFallback = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-transparent">
    <div className="w-20 h-20 border-4 border-[color:var(--market-line)] border-t-[color:var(--market-ink)] rounded-full animate-spin shadow-bento mb-4"></div>
    <p className="market-muted font-bold text-sm uppercase tracking-widest">Loading...</p>
  </div>
);

const AppContent = () => {
  const { theme } = useTheme();
  const toastStyle = {
    asian: { background: '#450A0A', color: '#fff', border: '1px solid #7F1D1D' },
    light: { background: '#241611', color: '#fffdf8', border: '1px solid #9F2D20' },
    dark: { background: '#FFF3DF', color: '#150F0D', border: '1px solid rgba(255,243,223,0.2)' },
  }[theme];

  return (
    <Router>
      <ScrollToTop />
      {/* Background */}
      <div className="fixed inset-0 w-full h-full -z-50 market-bg" />
      <StoreProvider>
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: {
              ...toastStyle,
              borderRadius: '0.25rem',
              fontWeight: '900',
              textTransform: 'uppercase',
              fontSize: '10px',
              letterSpacing: '0.1em'
            }
          }}
        />
        <div className="flex flex-col min-h-screen">
            <Navbar />
          <main className="flex-grow pt-24 md:pt-32">
             <React.Suspense fallback={<LoadingFallback />}>
               <Routes>
                 <Route path="/" element={<Home />} />
                 <Route path="/shop" element={<Shop />} />
                 <Route path="/product/:id" element={<ProductDetail />} />
                 <Route path="/cart" element={<Cart />} />
                 <Route path="/wishlist" element={<Wishlist />} />
                 <Route path="/auth" element={<Auth />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/tracking" element={<Tracking />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/reviews" element={<ReviewsPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-of-service" element={<TermsOfService />} />

                 {/* Admin Routes */}
                 <Route path="/admin" element={<AdminDashboard />} />
                 <Route path="/admin/products" element={<AdminProducts />} />
                 <Route path="/admin/orders" element={<AdminOrders />} />

                 <Route path="*" element={<NotFound />} />
               </Routes>
             </React.Suspense>
          </main>
          <div className="max-w-5xl mx-auto px-4">
            <Footer />
          </div>
        </div>
      </StoreProvider>
    </Router>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

