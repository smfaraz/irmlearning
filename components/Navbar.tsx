'use client';

import React from 'react';
import { UserProgress } from '@/lib/servicenow/types';
import { Shield, Award, Flame, Zap, BookOpen, Terminal, Activity, FileText, BarChart2, Bot, Book, Building2, PlayCircle } from 'lucide-react';

interface NavbarProps {
  progress: UserProgress;
  activeTab: 'missions' | 'studio' | 'audit_secops' | 'exam' | 'analytics' | 'irm_guide' | 'kfupm_pitch' | 'playlist_mastery';
  setActiveTab: (tab: 'missions' | 'studio' | 'audit_secops' | 'exam' | 'analytics' | 'irm_guide' | 'kfupm_pitch' | 'playlist_mastery') => void;
  onOpenAiArchitect: () => void;
}

export function Navbar({ progress, activeTab, setActiveTab, onOpenAiArchitect }: NavbarProps) {
  // Calculate level progress (each level is 500 XP)
  const currentLevelXp = progress.xp % 500;
  const levelProgressPercent = Math.min(100, Math.floor((currentLevelXp / 500) * 100));

  // Overall certification readiness average
  const certReadiness = Math.round(
    (progress.domainMastery.irm +
      progress.domainMastery.grc +
      progress.domainMastery.secops +
      progress.domainMastery.audit) / 4
  );

  return (
    <header className="bg-white border-b border-slate-200 text-slate-800 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-base text-slate-900 tracking-tight">ServiceNow</span>
                <span className="bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider border border-indigo-200">
                  IRM & GRC Mastery
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">CIS-Risk & CIS-RCM Certification Studio</p>
            </div>
          </div>

          {/* Gamification & User Stats Bar */}
          <div className="flex items-center space-x-4">
            {/* Level & XP */}
            <div className="hidden md:flex flex-col items-end min-w-[130px]">
              <div className="flex items-center space-x-1.5 text-xs font-medium">
                <span className="text-indigo-600 font-bold">Lvl {progress.level}</span>
                <span className="text-slate-500">({progress.xp} XP)</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden border border-slate-200">
                <div
                  className="bg-indigo-500 h-full transition-all duration-500 rounded-full"
                  style={{ width: `${levelProgressPercent}%` }}
                />
              </div>
            </div>

            {/* Streak Counter */}
            <div className="flex items-center space-x-1.5 bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500/20" />
              <span>{progress.streakDays}d Streak</span>
            </div>

            {/* Cert Readiness Badge */}
            <div className="hidden lg:flex items-center space-x-1.5 bg-indigo-50 border border-indigo-200 text-indigo-700 px-2.5 py-1 rounded text-xs font-semibold">
              <Award className="w-3.5 h-3.5 text-indigo-600" />
              <span>Cert Readiness: {certReadiness}%</span>
            </div>

            {/* AI Architect Button */}
            <button
              onClick={onOpenAiArchitect}
              className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded text-xs shadow-sm transition-colors"
            >
              <Bot className="w-4 h-4" />
              <span>AI Architect</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Row */}
        <div className="flex space-x-1 border-t border-slate-100 overflow-x-auto py-1 scrollbar-none">
          <button
            onClick={() => setActiveTab('missions')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'missions'
                ? 'bg-indigo-50 text-indigo-700 font-semibold border-b-2 border-indigo-500'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Scenario Missions</span>
          </button>

          <button
            onClick={() => setActiveTab('studio')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'studio'
                ? 'bg-indigo-50 text-indigo-700 font-semibold border-b-2 border-indigo-500'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>ServiceNow Studio</span>
          </button>

          <button
            onClick={() => setActiveTab('audit_secops')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'audit_secops'
                ? 'bg-indigo-50 text-indigo-700 font-semibold border-b-2 border-indigo-500'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Audit & SecOps Center</span>
          </button>

          <button
            onClick={() => setActiveTab('exam')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'exam'
                ? 'bg-indigo-50 text-indigo-700 font-semibold border-b-2 border-indigo-500'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>CIS Exam Simulator</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-indigo-50 text-indigo-700 font-semibold border-b-2 border-indigo-500'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            <span>Performance & Badges</span>
          </button>

          <button
            onClick={() => setActiveTab('irm_guide')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'irm_guide'
                ? 'bg-indigo-50 text-indigo-700 font-semibold border-b-2 border-indigo-500'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Book className="w-4 h-4" />
            <span>IRM Guide & Terminology</span>
          </button>

          <button
            onClick={() => setActiveTab('playlist_mastery')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'playlist_mastery'
                ? 'bg-indigo-600 text-white font-bold border-b-2 border-indigo-400 shadow-sm'
                : 'text-indigo-700 hover:text-indigo-900 hover:bg-indigo-50 font-semibold'
            }`}
          >
            <PlayCircle className="w-4 h-4 text-indigo-600" />
            <span>27-Video Playlist Mastery</span>
          </button>

          <button
            onClick={() => setActiveTab('kfupm_pitch')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'kfupm_pitch'
                ? 'bg-emerald-50 text-emerald-800 font-bold border-b-2 border-emerald-600'
                : 'text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50/60 font-semibold'
            }`}
          >
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>KFUPM Pitch & CAM Strategy</span>
          </button>
        </div>
      </div>
    </header>
  );
}
