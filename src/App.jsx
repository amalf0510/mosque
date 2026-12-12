import React, { useState } from 'react';
import {
  Home,
  CheckSquare,
  Mic,
  Bell,
  Award,
  MessageCircleQuestion,
  HeartHandshake,
  Volume2,
  BookOpen,
  Store,
} from 'lucide-react';
import MobileShell from './components/MobileShell';
import MadrasaApp from './apps/MadrasaApp';
import ParentsApp from './apps/ParentsApp';
import NoorApp from './apps/NoorApp';

const APP_TABS = {
  madrasa: [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'voice', label: 'Voice & Cards', icon: Mic },
    { id: 'updates', label: 'Updates', icon: Bell },
  ],
  parents: [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'progress', label: 'Progress', icon: Award },
    { id: 'ask', label: 'Ask Hazrat', icon: MessageCircleQuestion },
    { id: 'mosque', label: 'Mosque', icon: HeartHandshake },
  ],
  noor: [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'audio', label: 'Audio', icon: Volume2 },
    { id: 'practice', label: 'Practice & AI', icon: BookOpen },
    { id: 'community', label: 'Community', icon: Store },
  ],
};

export default function App() {
  const [activeApp, setActiveApp] = useState('madrasa');
  const [activeTab, setActiveTab] = useState('home');
  const [history, setHistory] = useState([]);

  const handleSwitchApp = (appId) => {
    if (appId === activeApp && activeTab === 'home') return;
    setHistory((prev) => [...prev, { app: activeApp, tab: activeTab }]);
    setActiveApp(appId);
    setActiveTab('home');
  };

  const handleSelectTab = (tabId) => {
    if (tabId === activeTab) return;
    setHistory((prev) => [...prev, { app: activeApp, tab: activeTab }]);
    setActiveTab(tabId);
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prevEntry = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setActiveApp(prevEntry.app);
      setActiveTab(prevEntry.tab);
    } else if (activeTab !== 'home') {
      setActiveTab('home');
    }
  };

  const canGoBack = history.length > 0 || activeTab !== 'home';

  return (
    <MobileShell
      activeApp={activeApp}
      onSwitchApp={handleSwitchApp}
      tabs={APP_TABS[activeApp]}
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      canGoBack={canGoBack}
      onBack={handleBack}
    >
      {activeApp === 'madrasa' && (
        <MadrasaApp activeTab={activeTab} onSelectTab={handleSelectTab} />
      )}
      {activeApp === 'parents' && (
        <ParentsApp activeTab={activeTab} onSelectTab={handleSelectTab} />
      )}
      {activeApp === 'noor' && (
        <NoorApp activeTab={activeTab} onSelectTab={handleSelectTab} />
      )}
    </MobileShell>
  );
}
