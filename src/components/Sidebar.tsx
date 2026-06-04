import React, { useState } from 'react';
import {
  LayoutDashboard, Calculator, Atom, Settings as SettingsIcon,
  BookOpen, FileQuestion, Bot, ChevronLeft, ChevronRight,
  Flame, Trophy, X, Building2, Wrench, BarChart2,
  BookMarked, Video
} from 'lucide-react';
import { useApp, Page } from '../context/AppContext';

interface NavItem {
  id: Page;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, color: 'text-blue-400' },
  { id: 'mathematics', label: 'Mathematics-II', icon: <Calculator size={20} />, color: 'text-blue-400' },
  { id: 'physics', label: 'Engg. Physics', icon: <Atom size={20} />, color: 'text-emerald-400' },
  { id: 'bme', label: 'BME', icon: <Wrench size={20} />, color: 'text-amber-400' },
  { id: 'bce', label: 'BCE', icon: <Building2 size={20} />, color: 'text-red-400' },
  { id: 'pyq', label: 'PYQ Bank', icon: <FileQuestion size={20} />, color: 'text-yellow-400' },
  { id: 'notes', label: 'Notes', icon: <BookOpen size={20} />, color: 'text-pink-400' },
  { id: 'analytics', label: 'Analytics', icon: <BarChart2 size={20} />, color: 'text-cyan-400' },
  { id: 'ai-assistant', label: 'AI Assistant', icon: <Bot size={20} />, color: 'text-violet-400' },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon size={20} />, color: 'text-gray-400' },
];

export const Sidebar: React.FC = () => {
  const { theme, currentPage, setCurrentPage, sidebarOpen, setSidebarOpen, studyStreak } = useApp();
  const isDark = theme === 'dark';

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-30 h-full flex flex-col transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-64' : 'w-16'}
          ${isDark
            ? 'bg-gray-900/95 border-r border-white/10'
            : 'bg-white/95 border-r border-gray-200'}
          backdrop-blur-xl shadow-2xl
          ${!sidebarOpen && 'lg:relative'}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 px-4 py-5 border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
            <BookMarked size={16} className="text-white" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className={`font-bold text-sm leading-tight ${isDark ? 'text-white' : 'text-gray-800'}`}>RGPV Smart</p>
              <p className="text-xs text-blue-400 font-medium">Study Portal</p>
            </div>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map(item => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setCurrentPage(item.id); if (window.innerWidth < 1024) setSidebarOpen(false); }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative
                  ${isActive
                    ? isDark
                      ? 'bg-white/10 text-white shadow-inner'
                      : 'bg-blue-50 text-blue-700 shadow-sm'
                    : isDark
                      ? 'text-gray-400 hover:bg-white/5 hover:text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
                title={!sidebarOpen ? item.label : undefined}
              >
                {isActive && (
                  <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-gradient-to-b ${item.color.replace('text-', 'from-').replace('-400', '-400 to-').replace('text-', '')}to-transparent`} />
                )}
                <span className={`flex-shrink-0 ${isActive ? item.color : ''} transition-colors`}>
                  {item.icon}
                </span>
                {sidebarOpen && (
                  <span className={`text-sm font-medium truncate ${isActive ? (isDark ? 'text-white' : 'text-blue-700') : ''}`}>
                    {item.label}
                  </span>
                )}
                {isActive && sidebarOpen && (
                  <span className={`ml-auto w-1.5 h-1.5 rounded-full ${item.color.replace('text-', 'bg-')}`} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Streak card */}
        {sidebarOpen && (
          <div className={`mx-3 mb-3 p-3 rounded-xl ${isDark ? 'bg-orange-500/10 border border-orange-500/20' : 'bg-orange-50 border border-orange-200'}`}>
            <div className="flex items-center gap-2">
              <Flame size={18} className="text-orange-400" />
              <div>
                <p className={`text-xs font-semibold ${isDark ? 'text-orange-300' : 'text-orange-600'}`}>{studyStreak} Day Streak!</p>
                <p className={`text-xs ${isDark ? 'text-orange-400/70' : 'text-orange-400'}`}>Keep it going!</p>
              </div>
              <Trophy size={16} className="text-yellow-400 ml-auto" />
            </div>
          </div>
        )}

        {/* Toggle button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={`
            hidden lg:flex items-center justify-center w-full py-3 border-t transition-colors
            ${isDark ? 'border-white/10 text-gray-400 hover:text-white hover:bg-white/5' : 'border-gray-200 text-gray-400 hover:text-gray-700 hover:bg-gray-50'}
          `}
        >
          {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </aside>
    </>
  );
};
