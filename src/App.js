import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import './site/site.css';
import ScrollToTop from './ScrollToTop';

import Header from './site/components/Header';
import Footer from './site/components/Footer';
import HomePage from './site/pages/HomePage';
import WeddingsPage from './site/pages/WeddingsPage';
import WeddingStoryPage from './site/pages/WeddingStoryPage';
import ServicesPage from './site/pages/ServicesPage';
import AboutPage from './site/pages/AboutPage';
import ContactPage from './site/pages/ContactPage';
import { HERO_PAGES } from './site/data';

import CareersPage from './site/pages/CareersPage';
import GalleryPage from './site/pages/GalleryPage';
import TermsAndConditions from './components/Legal/TermsAndConditions';
import PrivacyPolicy from './components/Legal/PrivacyPolicy';
import RefundPolicy from './components/Legal/RefundPolicy';
import CancellationPolicy from './components/Legal/CancellationPolicy';
import FloatingWhatsApp from './components/FloatingWhatsApp/FloatingWhatsApp';
import V2App from './v2/V2App';

function AppLayout() {
  const { pathname } = useLocation();
  return (
    <div className="App yp-app">
      <Header />
      {/* The home page hero sits under the transparent header; other pages start below it. */}
      <main className={`yp-main${HERO_PAGES.includes(pathname) ? ' yp-main--home' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/weddings" element={<WeddingsPage />} />
          <Route path="/weddings/:slug" element={<WeddingStoryPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/gallery" element={<GalleryPage />} />

          {/* Old addresses from the previous site, so existing links keep working. */}
          <Route path="/portfolio" element={<Navigate to="/weddings" replace />} />
          <Route path="/portfolio-weddings" element={<Navigate to="/weddings" replace />} />
          <Route path="/wedding-detail" element={<Navigate to="/weddings" replace />} />

          {/* Legal & Razorpay compliance routes */}
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/terms-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund" element={<RefundPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/cancellation" element={<CancellationPolicy />} />
          <Route path="/cancellation-policy" element={<CancellationPolicy />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Version 2 of the site lives under /v2; version 1 keeps every other address. */}
        <Route path="/v2/*" element={<V2App />} />
        <Route path="/*" element={<AppLayout />} />
      </Routes>
      <FloatingWhatsApp />
    </BrowserRouter>
  );
}

export default App;
