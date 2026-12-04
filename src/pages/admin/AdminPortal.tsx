import React, { useState, useEffect } from 'react';
import { AdminLogin } from './AdminLogin';
import { AdminLayout } from './AdminLayout';
import { AdminDashboard } from './AdminDashboard';
import { EnquiryManager } from './EnquiryManager';
import { FeedbackManager } from './FeedbackManager';
import { GalleryManager } from './GalleryManager';
import { SettingsManager } from './SettingsManager';
import { isAdminSessionValid, createAdminSession, clearAdminSession } from '../../utils/auth';

export const AdminPortal: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => isAdminSessionValid());
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  useEffect(() => {
    const checkSession = () => {
      if (isAuthenticated && !isAdminSessionValid()) {
        setIsAuthenticated(false);
      }
    };
    const interval = window.setInterval(checkSession, 60_000);
    return () => window.clearInterval(interval);
  }, [isAuthenticated]);

  const handleLogin = () => {
    createAdminSession();
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    clearAdminSession();
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={handleLogin} />;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard onNavigate={setActiveTab} />;
      case 'enquiries':
        return <EnquiryManager />;
      case 'gallery':
        return <GalleryManager />;
      case 'feedbacks':
        return <FeedbackManager />;
      case 'settings':
        return <SettingsManager />;
      default:
        return <AdminDashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout}>
      {renderTabContent()}
    </AdminLayout>
  );
};
