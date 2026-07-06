import React, { useState } from 'react';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface SettingsProps {
  onLanguageChange: (language: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ onLanguageChange }) => {
  const [apiKey, setApiKey] = useState(localStorage.getItem('openai_api_key') || '');
  const [modelType, setModelType] = useState(localStorage.getItem('model_type') || 'gpt-3.5-turbo');
  const [enableSentiment, setEnableSentiment] = useState(
    localStorage.getItem('enable_sentiment') !== 'false'
  );
  const [enableAutoFAQ, setEnableAutoFAQ] = useState(
    localStorage.getItem('enable_auto_faq') !== 'false'
  );
  const [enableMultilingual, setEnableMultilingual] = useState(
    localStorage.getItem('enable_multilingual') !== 'false'
  );
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSaveSettings = () => {
    setSaveStatus('saving');
    setErrorMessage('');

    try {
      // Validate API key format
      if (apiKey && !apiKey.startsWith('sk-')) {
        throw new Error('Invalid API key format. OpenAI keys start with sk-');
      }

      localStorage.setItem('openai_api_key', apiKey);
      localStorage.setItem('model_type', modelType);
      localStorage.setItem('enable_sentiment', String(enableSentiment));
      localStorage.setItem('enable_auto_faq', String(enableAutoFAQ));
      localStorage.setItem('enable_multilingual', String(enableMultilingual));

      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save settings');
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleRevealApiKey = () => {
    setApiKey((prev) => {
      if (prev.startsWith('sk-')) {
        return 'sk-' + '*'.repeat(Math.max(0, prev.length - 5)) + prev.slice(-4);
      }
      return prev;
    });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      {/* API Configuration */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-slate-600 bg-slate-800 p-6"
      >
        <h2 className="mb-6 text-lg font-semibold text-white">API Configuration</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              OpenAI API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white placeholder-slate-400 focus:border-violet-500 focus:outline-none"
            />
            <p className="mt-2 text-xs text-slate-400">
              Get your API key from{' '}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-400 hover:underline"
              >
                OpenAI Platform
              </a>
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Model Type
            </label>
            <select
              value={modelType}
              onChange={(e) => setModelType(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white focus:border-violet-500 focus:outline-none"
            >
              <option value="gpt-3.5-turbo">GPT-3.5 Turbo (Fast)</option>
              <option value="gpt-4">GPT-4 (Accurate)</option>
              <option value="gpt-4-turbo">GPT-4 Turbo (Latest)</option>
            </select>
            <p className="mt-2 text-xs text-slate-400">
              Choose based on speed vs accuracy tradeoff
            </p>
          </div>
        </div>
      </motion.div>

      {/* Feature Flags */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-lg border border-slate-600 bg-slate-800 p-6"
      >
        <h2 className="mb-6 text-lg font-semibold text-white">Features</h2>
        <div className="space-y-4">
          {[
            {
              id: 'sentiment',
              label: 'Sentiment Analysis',
              description: 'Analyze emotional tone of messages',
              enabled: enableSentiment,
              onChange: setEnableSentiment,
            },
            {
              id: 'auto_faq',
              label: 'Auto FAQ Generation',
              description: 'Automatically generate FAQ entries from conversations',
              enabled: enableAutoFAQ,
              onChange: setEnableAutoFAQ,
            },
            {
              id: 'multilingual',
              label: 'Multi-language Support',
              description: 'Support multiple languages in conversations',
              enabled: enableMultilingual,
              onChange: setEnableMultilingual,
            },
          ].map(({ id, label, description, enabled, onChange }) => (
            <label
              key={id}
              className="flex items-center gap-3 rounded-lg border border-slate-600 bg-slate-700/50 p-4 cursor-pointer hover:bg-slate-700 transition-colors"
            >
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => onChange(e.target.checked)}
                className="h-4 w-4 rounded border-slate-600 bg-slate-700 text-violet-600 focus:ring-2 focus:ring-violet-500"
              />
              <div className="flex-1">
                <p className="font-medium text-white">{label}</p>
                <p className="text-xs text-slate-400">{description}</p>
              </div>
            </label>
          ))}
        </div>
      </motion.div>

      {/* Advanced Settings */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-lg border border-slate-600 bg-slate-800 p-6"
      >
        <h2 className="mb-6 text-lg font-semibold text-white">Advanced Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Temperature
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              defaultValue="0.7"
              className="w-full"
            />
            <p className="mt-2 text-xs text-slate-400">
              Controls randomness (0=deterministic, 2=very creative)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Max Tokens
            </label>
            <input
              type="number"
              defaultValue="2000"
              min="1"
              max="4000"
              className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white focus:border-violet-500 focus:outline-none"
            />
            <p className="mt-2 text-xs text-slate-400">
              Maximum length of generated responses
            </p>
          </div>
        </div>
      </motion.div>

      {/* Status Messages */}
      {saveStatus !== 'idle' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={`rounded-lg border p-4 flex items-center gap-3 ${
            saveStatus === 'success'
              ? 'border-green-500/30 bg-green-500/10'
              : saveStatus === 'error'
                ? 'border-red-500/30 bg-red-500/10'
                : 'border-blue-500/30 bg-blue-500/10'
          }`}
        >
          {saveStatus === 'success' ? (
            <CheckCircle className="h-5 w-5 text-green-400" />
          ) : saveStatus === 'error' ? (
            <AlertCircle className="h-5 w-5 text-red-400" />
          ) : (
            <div className="h-5 w-5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
          )}
          <span
            className={
              saveStatus === 'success'
                ? 'text-green-300'
                : saveStatus === 'error'
                  ? 'text-red-300'
                  : 'text-blue-300'
            }
          >
            {saveStatus === 'success'
              ? 'Settings saved successfully!'
              : saveStatus === 'error'
                ? errorMessage || 'Failed to save settings'
                : 'Saving settings...'}
          </span>
        </motion.div>
      )}

      {/* Save Button */}
      <div className="flex gap-3 pt-6 border-t border-slate-600">
        <button
          onClick={handleSaveSettings}
          disabled={saveStatus === 'saving'}
          className="rounded-lg bg-violet-600 px-6 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50 flex items-center gap-2"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
        <button className="rounded-lg border border-slate-600 px-6 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700">
          Reset to Defaults
        </button>
      </div>

      {/* Info Box */}
      <div className="rounded-lg border border-slate-600 bg-slate-800/50 p-4">
        <p className="text-xs text-slate-400">
          💡 <strong>Note:</strong> Your API key is stored locally in your browser and never sent to our servers.
          All processing happens through OpenAI's API.
        </p>
      </div>
    </div>
  );
};

export default Settings;
