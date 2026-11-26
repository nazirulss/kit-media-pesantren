import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import SlideViewer from './components/SlideViewer';
import PromptBuilder from './components/PromptBuilder';
import ContentPillars from './components/ContentPillars';
import RtlTracker from './components/RtlTracker';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';

const STORAGE_KEYS = {
  PESANTREN_NAME: 'kit_media_pesantren_name',
  AUTH_SESSION: 'kit_media_auth_session_v1',
};

export default function App() {
  const [activeTab, setActiveTab] = useState('presentation');
  const [authSession, setAuthSession] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const [pesantrenName, setPesantrenName] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.PESANTREN_NAME) || '';
    } catch {
      return '';
    }
  });
  const [preselectedPillar, setPreselectedPillar] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PESANTREN_NAME, pesantrenName);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [pesantrenName]);

  useEffect(() => {
    try {
      if (authSession) {
        localStorage.setItem(
          STORAGE_KEYS.AUTH_SESSION,
          JSON.stringify(authSession)
        );
      } else {
        localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
      }
    } catch {
      // Ignore storage errors
    }
  }, [authSession]);

  const handleAuthSuccess = useCallback((session) => {
    setAuthSession(session);
    if (session?.user?.nama_pesantren && session.user.role !== 'admin') {
      setPesantrenName(session.user.nama_pesantren);
    }
    if (session?.user?.role === 'admin') {
      setActiveTab('admin-dashboard');
    }
  }, []);

  const handleLogout = useCallback(() => {
    setAuthSession(null);
    if (activeTab === 'admin-dashboard') {
      setActiveTab('presentation');
    }
  }, [activeTab]);

  const handleSelectPillar = useCallback((pillarTitle, topicIdea = null) => {
    setPreselectedPillar({ pillarTitle, topicIdea });
    setActiveTab('prompt-studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearPreselectedPillar = useCallback(() => {
    setPreselectedPillar(null);
  }, []);

  const handleNavigateTab = useCallback((tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-ink">
      <Navbar
        activeTab={activeTab}
        onTabChange={handleNavigateTab}
        user={authSession?.user || null}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'presentation' && (
          <SlideViewer onNavigateTab={handleNavigateTab} />
        )}

        {activeTab === 'prompt-studio' && (
          <PromptBuilder
            pesantrenName={pesantrenName}
            onPesantrenNameChange={setPesantrenName}
            preselectedPillar={preselectedPillar}
            onClearPreselectedPillar={handleClearPreselectedPillar}
          />
        )}

        {activeTab === 'content-pillars' && (
          <ContentPillars onSelectPillar={handleSelectPillar} />
        )}

        {activeTab === 'rtl-tracker' && (
          <RtlTracker
            pesantrenName={pesantrenName}
            onPesantrenNameChange={setPesantrenName}
            authSession={authSession}
            onOpenAuth={() => setIsAuthModalOpen(true)}
          />
        )}

        {activeTab === 'admin-dashboard' &&
          authSession?.user?.role === 'admin' && (
            <AdminDashboard authSession={authSession} />
          )}
      </main>

      <footer className="border-t border-slate-200/80 bg-surface pb-20 pt-4 text-center text-xs text-slate-500 md:pb-4">
        Kit Media Pesantren — RMI PCNU Demak • Tindak Lanjut Halaqah Media
        Pesantren
      </footer>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
