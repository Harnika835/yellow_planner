import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import ScrollToTop from './ScrollToTop';
import Home from './components/Home/Home';
import AboutUs from './components/AboutUs/AboutUs';
import Portfolio from './components/Portfolio/Portfolio';
import ContactUs from './components/ContactUs/ContactUs';
import PortfolioWeddings from './components/PortfolioWeddings/PortfolioWeddings';
import WeddingDetail from './components/WeddingDetail/WeddingDetail';
import Services from './components/Services/Services';
import Careers from './components/Careers/Careers';
import TermsAndConditions from './components/Legal/TermsAndConditions';
import PrivacyPolicy from './components/Legal/PrivacyPolicy';
import RefundPolicy from './components/Legal/RefundPolicy';
import CancellationPolicy from './components/Legal/CancellationPolicy';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp/FloatingWhatsApp';

function AppLayout() {
  return (
    <div className="App">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/portfolio-weddings" element={<PortfolioWeddings />} />
          <Route path="/wedding-detail" element={<WeddingDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/careers" element={<Careers />} />

          {/* Legal & Razorpay Compliance Routes */}
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/terms-conditions" element={<TermsAndConditions />} />

          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route path="/refund" element={<RefundPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />

          <Route path="/cancellation" element={<CancellationPolicy />} />
          <Route path="/cancellation-policy" element={<CancellationPolicy />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;