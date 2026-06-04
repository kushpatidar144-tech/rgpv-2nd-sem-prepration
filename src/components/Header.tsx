import React, { useState, useRef, useEffect } from 'react';
import {
  Menu, Sun, Moon, Bell, Search, X, BookMarked,
  CheckCircle, AlertTriangle, Info, Trash2
} from 'lucide-react';
import { useApp, Page } from '../context/AppContext';

const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard',
  mathematics: 'Mathematics-II',
  physics: 'Engineering Physics',
  bme: 'Basic Mechanical Engineering',
  bce: 'Basic Civil Engineering',
  pyq: 'PYQ Question Bank',
  notes: 'Study Notes',
  analytics: 'Study Analytics',
  'ai-assistant': 'AI Study Assistant',
  settings: 'Settings',
};

export const Header: React.FC = () => {
  const {
    theme, toggleTheme, setSidebarOpen,
    notifications, markNotificationsRead, unreadCount,
    searchQuery, setSearchQuery, currentPage
  } = useApp();

  const isDark = theme === 'dark';
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const getNotifIcon = (type: string) => {
    if (type === 'success') return <CheckCircle size={14} className="text-emerald-400" />;
    if (type === 'warning') return <AlertTriangle size={14} className="text-amber-400" />;
    return <Info size={14} className="text-blue-400" />;
  };

  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  return (
    <header className={`
      sticky top-0 z-20 flex items-center gap-3 px-4 py-3 border-b
      ${isDark ? 'bg-gray-900/80 border-white/10' : 'bg-white/80 border-gray-200'}
      backdrop-blur-xl
    `}>
      {/* Menu button (mobile) */}
      <button
        onClick={() => setSidebarOpen(true)}
        className={`lg:hidden p-2 rounded-lg transition-colors ${isDark ? 'text-gray-400 hover:bg-white/10 hover:text-white' : 'text-gray-500 hover:bg-gray-100'}`}
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <BookMarked size={18} className="text-blue-400 flex-shrink-0" />
        <h1 className={`font-semibold text-sm sm:text-base truncate ${isDark ? 'text-white' : 'text-gray-800'}`}>
          {pageTitles[currentPage]}
        </h1>
      </div>

      {/* Search bar */}
      <div className={`
        flex items-center gap-2 transition-all duration-300
        ${searchOpen ? 'w-48 sm:w-64' : 'w-8'}
        ${isDark ? 'bg-white/10' : 'bg-gray-100'}
        rounded-xl overflow-hidden
      `}>
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className={`p-2 flex-shrink-0 transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
        >
          {searchOpen ? <X size={16} /> : <Search size={16} />}
        </button>
        {searchOpen && (
          <input
            autoFocus
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search topics..."
            className={`flex-1 bg-transparent text-sm outline-none pr-3 ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-400'}`}
          />
        )}
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className={`p-2 rounded-xl transition-all duration-200 ${isDark ? 'bg-white/10 text-yellow-300 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => { setNotifOpen(!notifOpen); if (!notifOpen) markNotificationsRead(); }}
          className={`relative p-2 rounded-xl transition-all duration-200 ${isDark ? 'bg-white/10 text-gray-300 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
              {unreadCount}
            </span>
          )}
        </button>

        {notifOpen && (
          <div className={`
            absolute right-0 top-12 w-80 rounded-2xl shadow-2xl overflow-hidden z-50
            ${isDark ? 'bg-gray-800 border border-white/10' : 'bg-white border border-gray-200'}
          `}>
            <div className={`flex items-center justify-between px-4 py-3 border-b ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
              <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>Notifications</p>
              <button onClick={() => setNotifOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className={`text-center text-sm py-6 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>No notifications</p>
              ) : notifications.map(n => (
                <div key={n.id} className={`flex items-start gap-3 px-4 py-3 border-b last:border-0 ${isDark ? 'border-white/5 hover:bg-white/5' : 'border-gray-50 hover:bg-gray-50'} transition-colors`}>
                  <div className="mt-0.5 flex-shrink-0">{getNotifIcon(n.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm leading-snug ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{n.message}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatTime(n.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
