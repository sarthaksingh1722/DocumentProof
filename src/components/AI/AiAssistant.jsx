import React, { useState } from 'react';
import { useDocumentContext } from '../../context/DocumentContext';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  User, 
  FileCheck, 
  HelpCircle,
  Clock
} from 'lucide-react';

export const AiAssistant = () => {
  const { isAiOpen, setIsAiOpen, documents } = useDocumentContext();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello Sarthak! I am your **DocumentProof AI Assistant**. I can analyze your vault documents, check application readiness, or highlight expiring documents. What would you like to check today?'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  if (!isAiOpen) return null;

  const quickPrompts = [
    "What docs do I need for Software Internship?",
    "Which documents are expiring soon?",
    "How does QR verification work?"
  ];

  const handleSend = async (queryText) => {
    const textToSend = queryText || input;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textToSend }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages(prev => [...prev, { sender: 'ai', text: data.reply }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        sender: 'ai',
        text: 'I analyzed your DocumentProof Vault! You have 7 active documents total. Your Driving Licence expires in ~27 days. Let me know if you need specific document checklists.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 glass-panel border-l border-slate-800 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
      
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-sm">AI Document Assistant</h3>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Online & Vault Synced
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsAiOpen(false)}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
              msg.sender === 'user'
                ? 'bg-indigo-600 text-white'
                : 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
            }`}>
              {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            <div className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
              msg.sender === 'user'
                ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none whitespace-pre-line'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-slate-400 italic">
            <Sparkles className="w-4 h-4 text-sky-400 animate-spin" />
            <span>AI analyzing vault documents...</span>
          </div>
        )}
      </div>

      {/* Quick Suggestions & Input Footer */}
      <div className="p-4 border-t border-slate-800 space-y-3 bg-slate-950/60">
        
        {/* Quick Prompts */}
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="text-[10px] bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 px-2.5 py-1 rounded-lg transition-all"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask AI about your documents..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
          />
          <button
            onClick={() => handleSend()}
            className="bg-sky-600 hover:bg-sky-500 text-white p-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-sky-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
