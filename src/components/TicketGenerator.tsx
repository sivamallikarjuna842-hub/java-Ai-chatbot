import React, { useState } from 'react';
import { Plus, Copy, Download, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { generateTicket } from '../services/llmService';

interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  status: 'open' | 'assigned' | 'in_progress' | 'resolved';
  language: string;
  createdAt: Date;
  assignee?: string;
}

interface TicketGeneratorProps {
  language: string;
}

const TicketGenerator: React.FC<TicketGeneratorProps> = ({ language }) => {
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: 'TKT-001',
      title: 'Login issues after password reset',
      description: 'User cannot login after resetting password. Credentials correct but access denied.',
      priority: 'high',
      category: 'Account',
      status: 'in_progress',
      language,
      createdAt: new Date(),
      assignee: 'John Doe',
    },
  ]);
  const [issue, setIssue] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const priorities = ['low', 'medium', 'high', 'critical'];
  const categories = ['Account', 'Billing', 'Technical', 'Feature Request', 'Bug Report'];
  const statuses = ['open', 'assigned', 'in_progress', 'resolved'];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'high':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'low':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'in_progress':
        return <AlertCircle className="h-4 w-4 text-blue-400" />;
      default:
        return <AlertCircle className="h-4 w-4 text-slate-400" />;
    }
  };

  const handleGenerateTicket = async () => {
    if (!issue.trim()) return;

    setLoading(true);
    try {
      const ticketData = await generateTicket(issue, language);
      const ticket: Ticket = {
        id: `TKT-${String(tickets.length + 1).padStart(3, '0')}`,
        title: ticketData.title || issue.substring(0, 50),
        description: issue,
        priority: (ticketData.priority || 'medium') as Ticket['priority'],
        category: ticketData.category || 'General',
        status: 'open',
        language,
        createdAt: new Date(),
      };
      setTickets((prev) => [ticket, ...prev]);
      setIssue('');
    } catch (error) {
      console.error('Failed to generate ticket:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyTicket = (ticket: Ticket) => {
    const ticketText = `
Ticket ID: ${ticket.id}
Title: ${ticket.title}
Priority: ${ticket.priority}
Category: ${ticket.category}
Status: ${ticket.status}
Description: ${ticket.description}
Created: ${ticket.createdAt.toLocaleString()}
    `.trim();
    
    navigator.clipboard.writeText(ticketText);
    setCopiedId(ticket.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadTickets = () => {
    const csv = [
      ['ID', 'Title', 'Priority', 'Category', 'Status', 'Created At'],
      ...tickets.map((t) => [
        t.id,
        t.title,
        t.priority,
        t.category,
        t.status,
        t.createdAt.toLocaleString(),
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', 'tickets.csv');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      {/* Generate Ticket */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-slate-600 bg-slate-800 p-6"
      >
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
          <Plus className="h-5 w-5" />
          Generate Support Ticket
        </h2>
        <div className="space-y-4">
          <textarea
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            placeholder="Describe the issue..."
            className="w-full resize-none rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-sm text-white placeholder-slate-400 focus:border-violet-500 focus:outline-none"
            rows={4}
          />
          <div className="flex gap-3">
            <button
              onClick={handleGenerateTicket}
              disabled={loading || !issue.trim()}
              className="rounded-lg bg-violet-600 px-6 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate Ticket'}
            </button>
            <button
              onClick={handleDownloadTickets}
              className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>
      </motion.div>

      {/* Tickets List */}
      <div className="space-y-3">
        {tickets.map((ticket, index) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-lg border border-slate-600 bg-slate-800 p-6 hover:border-slate-500 transition-colors"
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-white">{ticket.title}</h3>
                  <span className="text-xs font-mono text-slate-400">{ticket.id}</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{ticket.description}</p>
              </div>
              <button
                onClick={() => handleCopyTicket(ticket)}
                className={`rounded-lg px-3 py-1 text-xs transition-colors ${
                  copiedId === ticket.id
                    ? 'bg-green-500/20 text-green-300'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className={`rounded-full border px-3 py-1 text-xs font-medium ${getPriorityColor(
                ticket.priority
              )}`}>
                {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
              </div>
              <div className="rounded-full bg-slate-600 px-3 py-1 text-xs font-medium text-slate-300">
                {ticket.category}
              </div>
              <div className="flex items-center gap-1 rounded-full bg-slate-600 px-3 py-1 text-xs text-slate-300">
                {getStatusIcon(ticket.status)}
                {ticket.status.replace('_', ' ')}
              </div>
              {ticket.assignee && (
                <div className="rounded-full bg-slate-600 px-3 py-1 text-xs text-slate-300">
                  Assigned to: {ticket.assignee}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {tickets.length === 0 && (
        <div className="rounded-lg border border-slate-600 bg-slate-800 p-8 text-center">
          <p className="text-slate-400">No tickets yet. Generate one to get started!</p>
        </div>
      )}
    </div>
  );
};

export default TicketGenerator;
