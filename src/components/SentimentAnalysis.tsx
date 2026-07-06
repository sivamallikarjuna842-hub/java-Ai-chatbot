import React, { useState } from 'react';
import { Send, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { analyzeSentiment } from '../services/llmService';

interface SentimentResult {
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  confidence: number;
  language: string;
  timestamp: Date;
}

interface SentimentAnalysisProps {
  language: string;
}

const SentimentAnalysis: React.FC<SentimentAnalysisProps> = ({ language }) => {
  const [results, setResults] = useState<SentimentResult[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sentimentEmoji = {
    positive: '😊',
    negative: '😞',
    neutral: '😐',
  };

  const sentimentColor = {
    positive: 'text-green-400',
    negative: 'text-red-400',
    neutral: 'text-yellow-400',
  };

  const sentimentBg = {
    positive: 'bg-green-500/10 border-green-500/30',
    negative: 'bg-red-500/10 border-red-500/30',
    neutral: 'bg-yellow-500/10 border-yellow-500/30',
  };

  const handleAnalyze = async () => {
    if (!input.trim()) return;

    setLoading(true);
    try {
      const sentimentData = await analyzeSentiment(input, language);
      const result: SentimentResult = {
        text: input,
        sentiment: sentimentData.sentiment,
        score: sentimentData.score,
        confidence: sentimentData.confidence,
        language,
        timestamp: new Date(),
      };
      setResults((prev) => [result, ...prev]);
      setInput('');
    } catch (error) {
      console.error('Failed to analyze sentiment:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    positive: results.filter((r) => r.sentiment === 'positive').length,
    negative: results.filter((r) => r.sentiment === 'negative').length,
    neutral: results.filter((r) => r.sentiment === 'neutral').length,
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAnalyze();
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-slate-600 bg-slate-800 p-6"
      >
        <h2 className="mb-4 text-lg font-semibold text-white">Analyze Sentiment</h2>
        <div className="space-y-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter text to analyze sentiment..."
            className="w-full resize-none rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white placeholder-slate-400 focus:border-violet-500 focus:outline-none"
            rows={4}
            disabled={loading}
          />
          <button
            onClick={handleAnalyze}
            disabled={loading || !input.trim()}
            className="rounded-lg bg-violet-600 px-6 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50 flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
      </motion.div>

      {/* Statistics */}
      {results.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-4"
        >
          <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-center">
            <div className="text-2xl font-bold text-green-400">{stats.positive}</div>
            <div className="text-xs text-green-300">Positive</div>
          </div>
          <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">{stats.neutral}</div>
            <div className="text-xs text-yellow-300">Neutral</div>
          </div>
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-center">
            <div className="text-2xl font-bold text-red-400">{stats.negative}</div>
            <div className="text-xs text-red-300">Negative</div>
          </div>
        </motion.div>
      )}

      {/* Results */}
      <div className="space-y-3">
        {results.map((result, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`rounded-lg border p-6 ${sentimentBg[result.sentiment]}`}
          >
            <div className="mb-3 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{sentimentEmoji[result.sentiment]}</span>
                <div>
                  <h3 className={`font-semibold ${sentimentColor[result.sentiment]}`}>
                    {result.sentiment.charAt(0).toUpperCase() + result.sentiment.slice(1)} Sentiment
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {result.timestamp.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{(result.score * 100).toFixed(0)}%</div>
                <div className="text-xs text-slate-400">
                  Confidence: {(result.confidence * 100).toFixed(0)}%
                </div>
              </div>
            </div>

            <p className="rounded-lg bg-slate-700/50 p-3 text-sm text-slate-300">
              "{result.text}"
            </p>

            {/* Score Bar */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Sentiment Score</span>
                <span>{(result.score * 100).toFixed(1)}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.score * 100}%` }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className={`h-full rounded-full ${
                    result.sentiment === 'positive'
                      ? 'bg-green-500'
                      : result.sentiment === 'negative'
                        ? 'bg-red-500'
                        : 'bg-yellow-500'
                  }`}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {results.length === 0 && (
        <div className="rounded-lg border border-slate-600 bg-slate-800 p-8 text-center">
          <BarChart3 className="mx-auto mb-3 h-8 w-8 text-slate-600" />
          <p className="text-slate-400">Analyze messages to see sentiment results</p>
        </div>
      )}
    </div>
  );
};

export default SentimentAnalysis;
