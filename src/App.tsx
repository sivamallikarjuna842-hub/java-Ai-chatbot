import { useState } from 'react';
import { MessageSquare, Globe, FileText, BarChart3, Settings as SettingsIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import ChatInterface from './components/ChatInterface';
import FAQManager from './components/FAQManager';
import TicketGenerator from './components/TicketGenerator';
import SentimentAnalysis from './components/SentimentAnalysis';
import SettingsPanel from './components/Settings';

type TabType = 'chat' | 'faq' | 'tickets' | 'sentiment' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const tabs = [
    { id: 'chat' as TabType, label: 'Support Chat', icon: MessageSquare },
    { id: 'faq' as TabType, label: 'FAQ Manager', icon: Globe },
    { id: 'tickets' as TabType, label: 'Tickets', icon: FileText },
    { id: 'sentiment' as TabType, label: 'Sentiment', icon: BarChart3 },
    { id: 'settings' as TabType, label: 'Settings', icon: SettingsIcon },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatInterface language={selectedLanguage} />;
      case 'faq':
        return <FAQManager language={selectedLanguage} />;
      case 'tickets':
        return <TicketGenerator language={selectedLanguage} />;
      case 'sentiment':
        return <SentimentAnalysis language={selectedLanguage} />;
      case 'settings':
        return <SettingsPanel onLanguageChange={setSelectedLanguage} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-indigo-500/50">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Support Hub</h1>
                <p className="text-sm text-slate-400">Multi-language AI Support System</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Language:</span>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white focus:border-violet-500 focus:outline-none"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="ja">日本語</option>
                <option value="zh">中文</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8" aria-label="Tabs">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`relative flex items-center gap-2 border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
                  activeTab === id
                    ? 'border-violet-500 text-violet-400'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
}
