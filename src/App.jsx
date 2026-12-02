import React, { lazy, Suspense, useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import TopAnnouncement from './components/TopAnnouncement';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import ContactModal from './components/ContactModal';
import BottomDemoToast from './components/BottomDemoToast';

const HomePage = lazy(() => import('./pages/HomePage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const AdminPanelPage = lazy(() => import('./pages/AdminPanelPage'));
const CitizenAppPage = lazy(() => import('./pages/CitizenAppPage'));
const PosterStudioPage = lazy(() => import('./pages/PosterStudioPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyTermsPage = lazy(() => import('./pages/PrivacyTermsPage'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-sky-600 selection:text-white antialiased">
      <ScrollToTop />
      
      {/* Top Announcement Bar */}
      <TopAnnouncement onOpenDemoModal={() => setIsDemoModalOpen(true)} />

      {/* Main Navbar */}
      <Navbar onOpenDemoModal={() => setIsDemoModalOpen(true)} />

      {/* Main Body Routes */}
      <main className="flex-grow">
        <Suspense fallback={<div className="min-h-[40vh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<HomePage onOpenDemoModal={() => setIsDemoModalOpen(true)} />} />
            <Route path="/features" element={<FeaturesPage onOpenDemoModal={() => setIsDemoModalOpen(true)} />} />
            <Route path="/admin-panel" element={<AdminPanelPage onOpenDemoModal={() => setIsDemoModalOpen(true)} />} />
            <Route path="/citizen-app" element={<CitizenAppPage onOpenDemoModal={() => setIsDemoModalOpen(true)} />} />
            <Route path="/poster-studio" element={<PosterStudioPage onOpenDemoModal={() => setIsDemoModalOpen(true)} />} />
            <Route path="/pricing" element={<PricingPage onOpenDemoModal={() => setIsDemoModalOpen(true)} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyTermsPage />} />
            <Route path="/terms" element={<PrivacyTermsPage />} />
            <Route path="*" element={<HomePage onOpenDemoModal={() => setIsDemoModalOpen(true)} />} />
          </Routes>
        </Suspense>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingCTA onOpenDemoModal={() => setIsDemoModalOpen(true)} />

      {/* VIP Demo Request Modal (Name, Phone, City) */}
      <ContactModal 
        isOpen={isDemoModalOpen} 
        onClose={() => setIsDemoModalOpen(false)} 
      />
    </div>
  );
}
