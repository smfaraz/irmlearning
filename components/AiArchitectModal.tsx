'use client';

import React, { useState } from 'react';
import { Bot, X, Send, Sparkles, Terminal, Shield, RefreshCw } from 'lucide-react';

interface AiArchitectModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
  initialType?: 'evaluate_script' | 'scenario_advisor';
}

export function AiArchitectModal({ isOpen, onClose, initialPrompt = '', initialType = 'scenario_advisor' }: AiArchitectModalProps) {
  const [promptInput, setPromptInput] = useState<string>(initialPrompt);
  const [queryType, setQueryType] = useState<'evaluate_script' | 'scenario_advisor'>(initialType);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your AI ServiceNow Enterprise Architect & CIS-Risk/RCM Exam Evaluator. Ask me any technical question about ServiceNow GRC, IRM, SecOps, GlideRecord scripts, or enterprise compliance architectures!'
    }
  ]);
  const [loading, setLoading] = useState<boolean>(false);

  React.useEffect(() => {
    if (initialPrompt) {
      const timer = setTimeout(() => {
        setPromptInput(initialPrompt);
        setQueryType(initialType);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [initialPrompt, initialType]);

  if (!isOpen) return null;

  const handleSendQuery = async () => {
    if (!promptInput.trim() || loading) return;

    const userMsg = promptInput;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setPromptInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsg,
          type: queryType
        })
      });

      const data = await response.json();
      if (data.text) {
        setMessages(prev => [...prev, { sender: 'ai', text: data.text }]);
      } else {
        setMessages(prev => [...prev, { sender: 'ai', text: 'Error: Could not retrieve response from AI Architect.' }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'ai', text: 'Network Error connecting to AI ServiceNow Architect.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-2xl bg-white border-l border-slate-200 h-full flex flex-col shadow-2xl">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded bg-indigo-50 text-indigo-600 border border-indigo-200">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">AI ServiceNow Enterprise Architect</h3>
              <p className="text-[11px] text-slate-500">Powered by Gemini 3.6 Flash</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Type Selector */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex space-x-2 text-xs">
          <button
            onClick={() => setQueryType('scenario_advisor')}
            className={`px-3 py-1.5 rounded font-semibold transition-all ${
              queryType === 'scenario_advisor'
                ? 'bg-white text-indigo-700 shadow-sm border border-slate-200 font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Scenario & Architecture Advisor
          </button>
          <button
            onClick={() => setQueryType('evaluate_script')}
            className={`px-3 py-1.5 rounded font-semibold transition-all ${
              queryType === 'evaluate_script'
                ? 'bg-white text-indigo-700 shadow-sm border border-slate-200 font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            GlideRecord Script Code Review
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl max-w-[90%] leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-indigo-50 border border-indigo-200 text-indigo-950 ml-auto font-mono'
                  : 'bg-slate-50 border border-slate-200 text-slate-800'
              }`}
            >
              <div className="font-bold text-[10px] text-slate-400 uppercase tracking-wider mb-1">
                {m.sender === 'user' ? 'You' : 'AI Architect'}
              </div>
              <div className="whitespace-pre-wrap">{m.text}</div>
            </div>
          ))}

          {loading && (
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-slate-600 flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 animate-spin text-indigo-600" />
              <span>Analyzing ServiceNow table relationships & best practices...</span>
            </div>
          )}
        </div>

        {/* Input Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2">
          <div className="relative">
            <textarea
              value={promptInput}
              onChange={e => setPromptInput(e.target.value)}
              placeholder="Ask a question or paste GlideRecord script..."
              rows={3}
              className="w-full bg-white border border-slate-200 rounded-lg p-3 pr-10 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-sm"
            />
            <button
              onClick={handleSendQuery}
              disabled={loading || !promptInput.trim()}
              className="absolute right-3 bottom-3 p-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50 transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
