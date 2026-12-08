import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BookVisitModal } from './components/BookVisitModal';
import { EnquiryDrawer } from './components/EnquiryDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { routeLoaders, prefetchAllRoutes, InitialPageComponents } from './utils/routePrefetch';

const LazyAboutPage = lazy(routeLoaders.about);
const LazyProgramsPage = lazy(routeLoaders.programs);
const LazyAdmissionsPage = lazy(routeLoaders.admissions);
const LazyCampusPage = lazy(routeLoaders.campus);
const LazyGalleryPage = lazy(routeLoaders.gallery);
const LazyFeedbacksPage = lazy(routeLoaders.feedbacks);
const LazyContactPage = lazy(routeLoaders.contact);

const PageLoadingFallback = () => (
  <div className="py-16 flex flex-col items-center justify-center space-y-2">
    <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin" />
    <p className="text-xs font-bold text-slate-500">Loading...</p>
  </div>
);

interface MainAppProps {
  initialComponents?: InitialPageComponents;
}

export const MainApp: React.FC<MainAppProps> = ({ initialComponents }) => {
  const location = useLocation();

  const AboutPage = initialComponents?.about ?? LazyAboutPage;
  const ProgramsPage = initialComponents?.programs ?? LazyProgramsPage;
  const AdmissionsPage = initialComponents?.admissions ?? LazyAdmissionsPage;
  const CampusPage = initialComponents?.campus ?? LazyCampusPage;
  const GalleryPage = initialComponents?.gallery ?? LazyGalleryPage;
  const FeedbacksPage = initialComponents?.feedbacks ?? LazyFeedbacksPage;
  const ContactPage = initialComponents?.contact ?? LazyContactPage;

  const getActiveTabFromPath = (pathname: string) => {
    const path = pathname.substring(1).replace(/\/+$/, '');
    return path || 'home';
  };

  const [activeTab, setActiveTab] = useState<string>(() => getActiveTabFromPath(location.pathname));

  // Keep activeTab synced on navigation and scroll to top immediately
  useEffect(() => {
    setActiveTab(getActiveTabFromPath(location.pathname));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Prefetch secondary route chunks during browser idle time so clicks open immediately
  useEffect(() => {
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (typeof ric === 'function') {
      const id = ric(() => prefetchAllRoutes(), { timeout: 1500 });
      return () => {
        const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
        if (typeof cic === 'function') cic(id);
      };
    }
    const timer = window.setTimeout(() => prefetchAllRoutes(), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between relative bg-slate-50 selection:bg-blue-200">
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 18%, rgba(147, 197, 253, 0.35) 0%, transparent 32%), radial-gradient(circle at 88% 45%, rgba(186, 230, 253, 0.35) 0%, transparent 35%), radial-gradient(circle at 38% 85%, rgba(219, 234, 254, 0.4) 0%, transparent 35%)'
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8">
          <ErrorBoundary>
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                <Route path="/" element={<HomePage onNavigateTab={setActiveTab} />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/programs" element={<ProgramsPage />} />
                <Route path="/admissions" element={<AdmissionsPage />} />
                <Route path="/campus" element={<CampusPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/feedbacks" element={<FeedbacksPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer />
      </div>

      <BookVisitModal />
      <EnquiryDrawer />
      <FloatingWhatsApp />
    </div>
  );
};
