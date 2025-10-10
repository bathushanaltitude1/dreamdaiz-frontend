import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import KeyFeatures from './components/KeyFeatures';
import Stats from './components/Stats';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import ChatWidget from './components/ChatWidget';

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <KeyFeatures />
      <Stats />
      <Features />
      <HowItWorks />
      <Dashboard />
      <Pricing />
      <About />
      <Contact />
      <Footer />
      <CookieBanner />
      <ChatWidget />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy-policy" element={<><PrivacyPolicy /><ChatWidget /></>} />
          <Route path="/terms-of-service" element={<><TermsOfService /><ChatWidget /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;