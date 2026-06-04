import React, { useState } from 'react';
import {
  Settings, Sun, Moon, Bell, Trash2, RotateCcw, Info,
  BookMarked, Award, Calendar, Clock, User
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { subjects } from '../data/subjects';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, studyStreak, totalStudyHours, examDate, addNotification } = useApp();
  const isDark = theme === 'dark';
  const [resetConfirm, setResetConfirm] = useState(false);

  const handleResetProgress = () => {
    if (resetConfirm) {
      localStorage.removeItem('rgpv-progress');
      localStorage.removeItem('rgpv-bookmarks');
      subjects.forEach(s => localStorage.removeItem(`checklist-${s.id}`));
      addNotification('All progress has been reset', 'warning');
      setResetConfirm(false);
      window.location.reload();
    } else {
      setResetConfirm(true);
      setTimeout(() => setResetConfirm(false), 3000);
    }
  };

  const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
      {children}
    </div>
  );

  const SectionTitle: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-blue-400">{icon}</span>
      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{title}</p>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl p-5 bg-gradient-to-br from-gray-700 to-gray-600 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Settings size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-xl">Settings</h2>
            <p className="text-white/70 text-sm">Customize your study experience</p>
          </div>
        </div>
      </div>

      {/* Profile card */}
      <Card>
        <SectionTitle icon={<User size={18} />} title="Study Profile" />
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <BookMarked size={28} className="text-white" />
          </div>
          <div>
            <p className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-800'}`}>RGPV Student</p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>2nd Semester • B.Tech</p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-1">
                <Clock size={12} className="text-blue-400" />
                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{totalStudyHours}h studied</span>
              </div>
              <div className="flex items-center gap-1">
                <Award size={12} className="text-yellow-400" />
                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{studyStreak} day streak</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <SectionTitle icon={<Sun size={18} />} title="Appearance" />
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>Dark Mode</p>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Toggle between dark and light theme</p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${isDark ? 'bg-blue-500' : 'bg-gray-300'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${isDark ? 'translate-x-7' : 'translate-x-1'}`} />
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {['dark', 'light'].map(t => (
            <button
              key={t}
              onClick={() => t !== theme && toggleTheme()}
              className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${theme === t ? 'border-blue-500 bg-blue-500/10' : isDark ? 'border-white/10 hover:border-white/30' : 'border-gray-200 hover:border-gray-300'}`}
            >
              {t === 'dark' ? <Moon size={16} className="text-blue-400" /> : <Sun size={16} className="text-amber-400" />}
              <span className={`text-sm font-medium capitalize ${isDark ? 'text-white' : 'text-gray-700'}`}>{t}</span>
              {theme === t && <span className="ml-auto w-2 h-2 rounded-full bg-blue-500" />}
            </button>
          ))}
        </div>
      </Card>

      {/* Exam settings */}
      <Card>
        <SectionTitle icon={<Calendar size={18} />} title="Exam Information" />
        <div className="space-y-3">
          {[
            { label: 'University', value: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)' },
            { label: 'Semester', value: '2nd Semester, B.Tech' },
            { label: 'Exam Date', value: 'November 15, 2026' },
            { label: 'Subjects', value: '4 Subjects (Math, Physics, BME, BCE)' },
          ].map((item, i) => (
            <div key={i} className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2 border-b last:border-0 ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{item.label}</p>
              <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <SectionTitle icon={<Bell size={18} />} title="Notifications" />
        <div className="space-y-3">
          {[
            { label: 'Study reminders', desc: 'Daily study session reminders', enabled: true },
            { label: 'Exam countdown', desc: 'Alerts as exam approaches', enabled: true },
            { label: 'Streak reminders', desc: 'Keep your streak alive', enabled: true },
          ].map((n, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{n.label}</p>
                <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{n.desc}</p>
              </div>
              <div className={`w-10 h-5 rounded-full ${n.enabled ? 'bg-blue-500' : isDark ? 'bg-white/20' : 'bg-gray-300'} relative`}>
                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${n.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Data management */}
      <Card>
        <SectionTitle icon={<Trash2 size={18} />} title="Data Management" />
        <div className="space-y-3">
          <button
            onClick={handleResetProgress}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${resetConfirm ? 'border-red-500 bg-red-500/20' : isDark ? 'border-red-500/30 bg-red-500/10 hover:bg-red-500/20' : 'border-red-200 bg-red-50 hover:bg-red-100'}`}
          >
            <RotateCcw size={18} className="text-red-400" />
            <div className="text-left">
              <p className={`text-sm font-medium ${isDark ? 'text-red-300' : 'text-red-600'}`}>
                {resetConfirm ? 'Click again to confirm reset' : 'Reset All Progress'}
              </p>
              <p className={`text-xs ${isDark ? 'text-red-400/60' : 'text-red-500/70'}`}>This will clear all topic progress and bookmarks</p>
            </div>
          </button>
        </div>
      </Card>

      {/* About */}
      <Card>
        <SectionTitle icon={<Info size={18} />} title="About" />
        <div className="space-y-2">
          {[
            { label: 'App Name', value: 'RGPV Smart Study Portal' },
            { label: 'Version', value: '1.0.0' },
            { label: 'Framework', value: 'React + TypeScript + Tailwind' },
            { label: 'Target', value: 'RGPV 2nd Semester Students' },
          ].map((item, i) => (
            <div key={i} className={`flex justify-between py-1.5 border-b last:border-0 ${isDark ? 'border-white/5' : 'border-gray-50'}`}>
              <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{item.label}</span>
              <span className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{item.value}</span>
            </div>
          ))}
        </div>
        <p className={`text-xs text-center mt-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
          Made with care for RGPV students
        </p>
      </Card>
    </div>
  );
};
