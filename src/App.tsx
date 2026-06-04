import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatBot } from './components/ChatBot';
import { Dashboard } from './pages/Dashboard';
import { SubjectPage } from './pages/SubjectPage';
import { PYQPage } from './pages/PYQPage';
import { NotesPage } from './pages/NotesPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { SettingsPage } from './pages/SettingsPage';
import { subjects } from './data/subjects';

const AppContent: React.FC = () => {
  const { theme, currentPage, sidebarOpen } = useApp();
  const isDark = theme === 'dark';

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'mathematics': return <SubjectPage subject={subjects[0]} />;
      case 'physics': return <SubjectPage subject={subjects[1]} />;
      case 'bme': return <SubjectPage subject={subjects[2]} />;
      case 'bce': return <SubjectPage subject={subjects[3]} />;
      case 'pyq': return <PYQPage />;
      case 'notes': return <NotesPage />;
      case 'analytics': return <AnalyticsPage />;
      case 'ai-assistant': return <AIAssistantPage />;
      case 'settings': return <SettingsPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar />

      {/* Main content */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <Header />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {renderPage()}
        </main>
      </div>

      <ChatBot />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
