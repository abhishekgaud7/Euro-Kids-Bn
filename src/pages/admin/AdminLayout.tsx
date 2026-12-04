import React from 'react';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Image as ImageIcon,
  Settings,
  LogOut,
  Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminLayoutProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeTab,
  setActiveTab,
  onLogout,
  children
}) => {
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard, badge: 'Main' },
    { id: 'enquiries', label: 'Admission Enquiries', icon: Users, badge: 'Live' },
    { id: 'gallery', label: 'Photo Gallery Manager', icon: ImageIcon },
    { id: 'feedbacks', label: 'Parent Reviews', icon: MessageSquare },
    { id: 'settings', label: 'School Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row font-sans">
      <aside className="w-full md:w-64 bg-slate-900 text-white p-4 md:p-5 flex flex-col justify-between shrink-0 border-b md:border-b-0 md:border-r border-slate-800 shadow-2xl">
        <div className="space-y-4 md:space-y-6">
          <div className="flex items-center justify-between md:justify-start gap-3 pb-3 md:pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="h-10 md:h-11 bg-white rounded-xl p-1 shadow-md shrink-0 flex items-center justify-center">
                <img
                  src="/images/eurokids-logo.jpg"
                  alt="EuroKids Balwant Nagar"
                  className="h-8 md:h-9 w-auto object-contain"
                />
              </div>
              <div>
                <h2 className="font-extrabold text-sm text-white tracking-tight leading-none">
                  EuroKids Admin
                </h2>
                <p className="text-[10px] text-amber-400 font-bold mt-1">
                  Balwant Nagar Desk
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="md:hidden px-3 py-1.5 rounded-xl text-xs font-bold text-rose-400 bg-slate-800 hover:bg-rose-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          <nav className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-1.5 md:space-y-1">
            <p className="hidden md:block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-3 mb-2">
              Management Menu
            </p>
            {sidebarItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 md:px-3.5 py-2 md:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-colors duration-100 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-sky-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`hidden sm:inline-block text-[9px] font-black px-1.5 py-0.5 rounded shrink-0 ${
                      isActive ? 'bg-white text-blue-900' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:block pt-6 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-sky-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
          >
            <Globe className="w-4 h-4 text-sky-400" />
            <span>View Public Site ↗</span>
          </Link>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Desk</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 md:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
