import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DataProvider } from './contexts/DataContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MainApp } from './MainApp';
import { RouteSEO } from './utils/seo';
import { InitialPageComponents } from './utils/routePrefetch';

const AdminPortal = lazy(() =>
  import('./pages/admin/AdminPortal').then((m) => ({ default: m.AdminPortal }))
);

const AdminFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin" />
  </div>
);

interface AppProps {
  initialComponents?: InitialPageComponents;
}

export const App: React.FC<AppProps> = ({ initialComponents }) => {
  return (
    <DataProvider>
      <ErrorBoundary>
        <RouteSEO />
        <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
        <Routes>
          <Route
            path="/eurokids-owner-gate/*"
            element={
              <Suspense fallback={<AdminFallback />}>
                <AdminPortal />
              </Suspense>
            }
          />
          <Route path="/admin/*" element={<Navigate to="/" replace />} />
          <Route path="/*" element={<MainApp initialComponents={initialComponents} />} />
        </Routes>
      </ErrorBoundary>
    </DataProvider>
  );
};

export default App;
