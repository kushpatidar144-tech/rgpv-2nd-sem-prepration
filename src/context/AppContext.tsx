import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'dark' | 'light';
export type Page = 'dashboard' | 'mathematics' | 'physics' | 'bme' | 'bce' | 'pyq' | 'notes' | 'ai-assistant' | 'settings' | 'analytics';

interface SubjectProgress {
  [subjectId: string]: {
    [unitId: string]: boolean[];
  };
}

interface Bookmark {
  id: string;
  subject: string;
  topic: string;
  unit: string;
  timestamp: number;
}

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  timestamp: number;
  read: boolean;
}

interface StudySession {
  date: string;
  hours: number;
}

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  progress: SubjectProgress;
  toggleTopicComplete: (subjectId: string, unitId: string, topicIndex: number) => void;
  getSubjectProgress: (subjectId: string) => number;
  bookmarks: Bookmark[];
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'timestamp'>) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (subject: string, topic: string) => boolean;
  notifications: Notification[];
  addNotification: (msg: string, type?: 'info' | 'success' | 'warning') => void;
  markNotificationsRead: () => void;
  unreadCount: number;
  studyStreak: number;
  totalStudyHours: number;
  examDate: Date;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('rgpv-theme') as Theme) || 'dark';
  });

  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [progress, setProgress] = useState<SubjectProgress>(() => {
    const saved = localStorage.getItem('rgpv-progress');
    return saved ? JSON.parse(saved) : {};
  });

  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    const saved = localStorage.getItem('rgpv-bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('rgpv-notifications');
    return saved ? JSON.parse(saved) : [
      { id: '1', message: 'Welcome to RGPV Smart Study Portal!', type: 'success', timestamp: Date.now(), read: false },
      { id: '2', message: 'Mid-Sem Exam is approaching. Start your preparation!', type: 'warning', timestamp: Date.now() - 3600000, read: false },
    ];
  });

  const [studyStreak] = useState(() => {
    return parseInt(localStorage.getItem('rgpv-streak') || '7');
  });

  const examDate = new Date('2026-11-15');

  useEffect(() => {
    localStorage.setItem('rgpv-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('rgpv-progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('rgpv-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('rgpv-notifications', JSON.stringify(notifications));
  }, [notifications]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const toggleTopicComplete = (subjectId: string, unitId: string, topicIndex: number) => {
    setProgress(prev => {
      const subj = prev[subjectId] || {};
      const unit = subj[unitId] || [];
      const newUnit = [...unit];
      newUnit[topicIndex] = !newUnit[topicIndex];
      return { ...prev, [subjectId]: { ...subj, [unitId]: newUnit } };
    });
  };

  const getSubjectProgress = (subjectId: string): number => {
    const subj = progress[subjectId];
    if (!subj) return 0;
    let total = 0, done = 0;
    Object.values(subj).forEach(unit => {
      total += unit.length;
      done += unit.filter(Boolean).length;
    });
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  const addBookmark = (bm: Omit<Bookmark, 'id' | 'timestamp'>) => {
    const newBm: Bookmark = { ...bm, id: Date.now().toString(), timestamp: Date.now() };
    setBookmarks(prev => [...prev, newBm]);
    addNotification(`Bookmarked: ${bm.topic}`, 'success');
  };

  const removeBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  };

  const isBookmarked = (subject: string, topic: string) => {
    return bookmarks.some(b => b.subject === subject && b.topic === topic);
  };

  const addNotification = (message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const n: Notification = { id: Date.now().toString(), message, type, timestamp: Date.now(), read: false };
    setNotifications(prev => [n, ...prev].slice(0, 20));
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const totalStudyHours = 47;

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      currentPage, setCurrentPage,
      sidebarOpen, setSidebarOpen,
      progress, toggleTopicComplete, getSubjectProgress,
      bookmarks, addBookmark, removeBookmark, isBookmarked,
      notifications, addNotification, markNotificationsRead, unreadCount,
      studyStreak, totalStudyHours, examDate,
      chatOpen, setChatOpen,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </AppContext.Provider>
  );
};
