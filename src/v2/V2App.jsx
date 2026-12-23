import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './v2.css';
import { Footer, Header } from './Layout';
import Home from './pages/Home';
import { Story, Weddings } from './pages/Weddings';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import Gallery from './pages/Gallery';

// Version 2 of the site, served under /v2. Version 1 stays at the root.
export default function V2App() {
  return (
    <div className="v2">
      <Header />
      <main className="v2-main">
        <Routes>
          <Route index element={<Home />} />
          <Route path="weddings" element={<Weddings />} />
          <Route path="weddings/:slug" element={<Story />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="careers" element={<Careers />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="*" element={<Navigate to="/v2" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
