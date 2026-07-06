import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { generateFAQ } from '../services/llmService';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  language: string;
  views: number;
  helpful: number;
  createdAt: Date;
}

interface FAQManagerProps {
  language: string;
}

const FAQManager: React.FC<FAQManagerProps> = ({ language }) => {
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      id: '1',
      question: 'How do I reset my password?',
      answer: 'Click on "Forgot Password" on the login page and follow the instructions sent to your email.',
      category: 'Account',
      language: 'en',
      views: 1523,
      helpful: 1245,
      createdAt: new Date(),
    },
  ]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [newCategory, setNewCategory] = useState('General');
  const [loading, setLoading] = useState(false);

  const categories = ['General', 'Account', 'Billing', 'Technical', 'Other'];

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddFAQ = async () => {
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    setLoading(true);
    try {
      const generatedFAQ = await generateFAQ(newQuestion, newCategory, language);
      const faq: FAQ = {
        id: Date.now().toString(),
        question: newQuestion,
        answer: generatedFAQ || newAnswer,
        category: newCategory,
        language,
        views: 0,
        helpful: 0,
        createdAt: new Date(),
      };
      setFaqs((prev) => [faq, ...prev]);
      setNewQuestion('');
      setNewAnswer('');
      setNewCategory('General');
    } catch (error) {
      console.error('Failed to generate FAQ:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFAQ = (id: string) => {
    setFaqs((prev) => prev.filter((faq) => faq.id !== id));
  };

  const helpfulPercentage = (helpful: number, views: number) =>
    views > 0 ? Math.round((helpful / views) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Add New FAQ */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-slate-600 bg-slate-800 p-6"
      >
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
          <Plus className="h-5 w-5" />
          Add New FAQ
        </h2>
        <div className="space-y-4">
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Enter question..."
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white placeholder-slate-400 focus:border-violet-500 focus:outline-none"
          />
          <textarea
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            placeholder="Enter answer (or leave empty to auto-generate)..."
            className="w-full resize-none rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white placeholder-slate-400 focus:border-violet-500 focus:outline-none"
            rows={4}
          />
          <div className="flex gap-4">
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white focus:border-violet-500 focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button
              onClick={handleAddFAQ}
              disabled={loading || !newQuestion.trim()}
              className="rounded-lg bg-violet-600 px-6 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Add FAQ'}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Search */}
      <div className="rounded-lg border border-slate-600 bg-slate-800 p-4">
        <div className="flex items-center gap-3 rounded-lg border border-slate-600 bg-slate-700 px-4 py-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FAQs..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {/* FAQ List */}
      <div className="space-y-3">
        {filteredFAQs.map((faq, index) => (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-lg border border-slate-600 bg-slate-800 overflow-hidden"
          >
            <button
              onClick={() =>
                setExpandedId(expandedId === faq.id ? null : faq.id)
              }
              className="w-full px-6 py-4 text-left hover:bg-slate-700/50 transition-colors flex items-center justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="inline-block rounded-full bg-slate-600 px-3 py-1 text-xs font-medium text-slate-300">
                    {faq.category}
                  </span>
                  <h3 className="font-medium text-white">{faq.question}</h3>
                </div>
                <p className="mt-2 flex gap-6 text-xs text-slate-400">
                  <span>👁️ {faq.views} views</span>
                  <span>👍 {helpfulPercentage(faq.helpful, faq.views)}% helpful</span>
                </p>
              </div>
              {expandedId === faq.id ? (
                <ChevronUp className="h-5 w-5 text-slate-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-400" />
              )}
            </button>

            {expandedId === faq.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border-t border-slate-600 bg-slate-700/50 px-6 py-4"
              >
                <p className="text-sm text-slate-300 leading-relaxed">{faq.answer}</p>
                <div className="mt-4 flex gap-3">
                  <button className="text-xs text-slate-400 hover:text-slate-300 flex items-center gap-1">
                    <Edit2 className="h-3 w-3" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteFAQ(faq.id)}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    Delete
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {filteredFAQs.length === 0 && (
        <div className="rounded-lg border border-slate-600 bg-slate-800 p-8 text-center">
          <p className="text-slate-400">No FAQs found. Create one to get started!</p>
        </div>
      )}
    </div>
  );
};

export default FAQManager;
