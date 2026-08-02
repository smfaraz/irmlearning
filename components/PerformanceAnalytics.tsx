'use client';

import React from 'react';
import { UserProgress, Achievement } from '@/lib/servicenow/types';
import { ACHIEVEMENTS_LIST } from '@/lib/servicenow/initialData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { Award, Shield, CheckCircle2, Lock, Flame, Zap, BarChart2, Star, Target } from 'lucide-react';

interface PerformanceAnalyticsProps {
  progress: UserProgress;
}

export function PerformanceAnalytics({ progress }: PerformanceAnalyticsProps) {
  const achievements = ACHIEVEMENTS_LIST;

  const domainData = [
    { subject: 'IRM (Risk)', value: progress.domainMastery.irm, fullMark: 100 },
    { subject: 'GRC (Compliance)', value: progress.domainMastery.grc, fullMark: 100 },
    { subject: 'SecOps (Vulnerability)', value: progress.domainMastery.secops, fullMark: 100 },
    { subject: 'ITSM & CMDB', value: progress.domainMastery.itsm_itam, fullMark: 100 },
    { subject: 'sys_audit Automation', value: progress.domainMastery.audit, fullMark: 100 }
  ];

  const overallReadiness = Math.round(
    (progress.domainMastery.irm +
      progress.domainMastery.grc +
      progress.domainMastery.secops +
      progress.domainMastery.audit) / 4
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Overall Cert Readiness</span>
            <Target className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{overallReadiness}%</div>
          <p className="text-[11px] text-slate-500">CIS-Risk / CIS-RCM Exam Goal: 80%+</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Experience & Level</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500/20" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-700">Level {progress.level}</div>
          <p className="text-[11px] text-slate-500">{progress.xp} Total XP Accumulated</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Active Study Streak</span>
            <Flame className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-extrabold text-rose-700">{progress.streakDays} Days</div>
          <p className="text-[11px] text-slate-500">Consecutive Practice Days</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Badges Unlocked</span>
            <Award className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-700">
            {progress.unlockedAchievements.length} / {achievements.length}
          </div>
          <p className="text-[11px] text-slate-500">Mastery Badges Claimed</p>
        </div>
      </div>

      {/* Domain Mastery Radar & Bar Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-indigo-600" />
              <span>Domain Mastery Radar</span>
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={domainData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" stroke="#64748b" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                <Radar name="Mastery %" dataKey="value" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-amber-600" />
              <span>Competency Score Breakdown</span>
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis dataKey="subject" type="category" stroke="#64748b" tick={{ fontSize: 10 }} width={100} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', color: '#0f172a' }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {domainData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={['#4f46e5', '#d97706', '#e11d48', '#2563eb', '#0d9488'][index % 5]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Achievement Gallery & Badges */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
            <Award className="w-4 h-4 text-amber-600" />
            <span>ServiceNow Mastery Badges & Achievements</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map(ach => {
            const isUnlocked = progress.unlockedAchievements.includes(ach.id);

            return (
              <div
                key={ach.id}
                className={`p-4 rounded-xl border transition-all flex items-start space-x-3.5 ${
                  isUnlocked
                    ? 'bg-slate-50 border-emerald-300 text-slate-900 shadow-sm'
                    : 'bg-slate-50/50 border-slate-200 text-slate-400 opacity-60'
                }`}
              >
                <div
                  className={`p-3 rounded-lg shrink-0 ${
                    isUnlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <Award className="w-5 h-5" />
                </div>

                <div>
                  <div className="flex items-center space-x-1.5">
                    <p className="font-bold text-xs text-slate-900">{ach.title}</p>
                    {isUnlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{ach.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
