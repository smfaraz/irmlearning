'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { ScenarioMissionView } from '@/components/ScenarioMissionView';
import { ServiceNowStudio } from '@/components/ServiceNowStudio';
import { AuditAndSecOpsCenter } from '@/components/AuditAndSecOpsCenter';
import { ExamSimulator } from '@/components/ExamSimulator';
import { PerformanceAnalytics } from '@/components/PerformanceAnalytics';
import { AiArchitectModal } from '@/components/AiArchitectModal';
import { IrmGlossaryAndArchitecture } from '@/components/IrmGlossaryAndArchitecture';
import { KfupmClientPitchStrategy } from '@/components/KfupmClientPitchStrategy';
import { IrmPlaylistMastery } from '@/components/IrmPlaylistMastery';

import {
  UserProgress,
  ServiceNowRecord,
  AuditRecord,
  SecOpsIncident
} from '@/lib/servicenow/types';
import {
  LEARNING_MISSIONS,
  INITIAL_TABLE_DATA,
  INITIAL_AUDIT_LOGS,
  INITIAL_SECOPS_INCIDENTS,
  DEFAULT_USER_PROGRESS,
  ACHIEVEMENTS_LIST
} from '@/lib/servicenow/initialData';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'missions' | 'studio' | 'audit_secops' | 'exam' | 'analytics' | 'irm_guide' | 'kfupm_pitch' | 'playlist_mastery'>('playlist_mastery');
  const [userProgress, setUserProgress] = useState<UserProgress>(DEFAULT_USER_PROGRESS);
  const [tableData, setTableData] = useState<Record<string, ServiceNowRecord[]>>(INITIAL_TABLE_DATA);
  const [auditLogs, setAuditLogs] = useState<AuditRecord[]>(INITIAL_AUDIT_LOGS);
  const [secOpsIncidents, setSecOpsIncidents] = useState<SecOpsIncident[]>(INITIAL_SECOPS_INCIDENTS);

  // Preloaded state for ServiceNow Studio
  const [studioPreloadedTable, setStudioPreloadedTable] = useState<string | undefined>(undefined);
  const [studioPreloadedScript, setStudioPreloadedScript] = useState<string | undefined>(undefined);

  // AI Architect modal state
  const [isAiArchitectOpen, setIsAiArchitectOpen] = useState<boolean>(false);
  const [aiArchitectPrompt, setAiArchitectPrompt] = useState<string>('');
  const [aiArchitectType, setAiArchitectType] = useState<'evaluate_script' | 'scenario_advisor'>('scenario_advisor');

  // Load state from localStorage on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedProgress = localStorage.getItem('sn_mastery_user_progress');
        if (savedProgress) {
          setUserProgress(JSON.parse(savedProgress));
        }
        const savedTables = localStorage.getItem('sn_mastery_table_data');
        if (savedTables) {
          setTableData(JSON.parse(savedTables));
        }
      } catch (e) {
        // Fallback to initial
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Save state to localStorage on update
  useEffect(() => {
    try {
      localStorage.setItem('sn_mastery_user_progress', JSON.stringify(userProgress));
      localStorage.setItem('sn_mastery_table_data', JSON.stringify(tableData));
    } catch (e) {}
  }, [userProgress, tableData]);

  // Handle completing a lab task
  const handleCompleteTask = (
    missionId: string,
    taskId: string,
    xpEarned: number,
    badgeUnlockedId?: string
  ) => {
    setUserProgress(prev => {
      if (prev.completedTaskIds.includes(taskId)) return prev;

      const newXp = prev.xp + xpEarned;
      const newLevel = Math.floor(newXp / 500) + 1;

      const newCompletedTaskIds = [...prev.completedTaskIds, taskId];
      const mission = LEARNING_MISSIONS.find(m => m.id === missionId);
      const isMissionFullyDone = mission?.tasks.every(t => newCompletedTaskIds.includes(t.id));

      const newCompletedMissionIds = isMissionFullyDone
        ? Array.from(new Set([...prev.completedMissionIds, missionId]))
        : prev.completedMissionIds;

      const newUnlockedAchievements = badgeUnlockedId
        ? Array.from(new Set([...prev.unlockedAchievements, badgeUnlockedId]))
        : prev.unlockedAchievements;

      // Increment domain mastery
      const newDomainMastery = { ...prev.domainMastery };
      if (mission?.category === 'Core Setup') newDomainMastery.grc = Math.min(100, newDomainMastery.grc + 15);
      if (mission?.category === 'Risk & IRM') newDomainMastery.irm = Math.min(100, newDomainMastery.irm + 20);
      if (mission?.category === 'SecOps Integration') newDomainMastery.secops = Math.min(100, newDomainMastery.secops + 25);
      if (mission?.category === 'Audit Automation') newDomainMastery.audit = Math.min(100, newDomainMastery.audit + 20);

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        completedTaskIds: newCompletedTaskIds,
        completedMissionIds: newCompletedMissionIds,
        unlockedAchievements: newUnlockedAchievements,
        domainMastery: newDomainMastery
      };
    });
  };

  // Handle updating table data in studio
  const handleUpdateTableData = (tableName: string, updatedRecords: ServiceNowRecord[]) => {
    setTableData(prev => ({
      ...prev,
      [tableName]: updatedRecords
    }));
  };

  // Handle navigating directly from a mission step to ServiceNow Studio
  const handleNavigateToStudio = (targetTable?: string, sampleScript?: string) => {
    setStudioPreloadedTable(targetTable);
    setStudioPreloadedScript(sampleScript);
    setActiveTab('studio');
  };

  // Trigger simulated cyber attack event
  const handleTriggerSimulatedAttack = () => {
    const newIncNum = 'SIR00' + Math.floor(8003 + Math.random() * 100);
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);

    // 1. Create SecOps Incident
    const newSecOpsInc: SecOpsIncident = {
      sys_id: 'sec_' + Math.random().toString(36).substring(2, 9),
      number: newIncNum,
      short_description: 'CRITICAL: Zero-Day Remote Code Execution Attack on Payment Gateway CI',
      category: 'vulnerability_exploit',
      severity: '1_critical',
      state: 'escalated_to_risk',
      cmdb_ci: 'prod-pay-gateway-01',
      assigned_to: 'Tier 3 Incident Response Lead',
      associated_risk_id: 'risk_3001',
      cve_id: 'CVE-2026-9999',
      sys_created_on: nowStr
    };

    setSecOpsIncidents(prev => [newSecOpsInc, ...prev]);

    // 2. Log in sys_audit
    const newAuditLog: AuditRecord = {
      sys_id: 'aud_' + Math.random().toString(36).substring(2, 9),
      tablename: 'sn_risk_risk',
      documentkey: 'risk_3001',
      fieldname: 'residual_score',
      oldvalue: '16',
      newvalue: '22',
      sys_created_on: nowStr,
      sys_created_by: 'secops_auto_rules',
      reason: `Automated Threat Response: Critical exploit ${newIncNum} detected on production CI`,
      hashSignature: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      status: 'verified'
    };

    setAuditLogs(prev => [newAuditLog, ...prev]);

    // 3. Update sn_risk_risk score and insert sn_grc_issue
    setTableData(prev => {
      const risks = prev.sn_risk_risk || [];
      const updatedRisks = risks.map(r => (r.sys_id === 'risk_3001' ? { ...r, residual_score: 22 } : r));

      const issues = prev.sn_grc_issue || [];
      const newIssue: ServiceNowRecord = {
        sys_id: 'iss_' + Math.random().toString(36).substring(2, 9),
        number: 'ISS00' + Math.floor(5002 + Math.random() * 100),
        short_description: 'AUTOMATED ESCALATION: Uncontained CVE-2026-9999 Exploit Breach',
        source: 'secops',
        state: 'remediation',
        priority: 'critical',
        sys_created_on: nowStr,
        sys_created_by: 'secops_auto_rules',
        sys_updated_on: nowStr,
        sys_updated_by: 'secops_auto_rules'
      };

      return {
        ...prev,
        sn_risk_risk: updatedRisks,
        sn_grc_issue: [newIssue, ...issues]
      };
    });

    // Grant XP
    setUserProgress(prev => ({
      ...prev,
      xp: prev.xp + 100,
      domainMastery: {
        ...prev.domainMastery,
        secops: Math.min(100, prev.domainMastery.secops + 10),
        audit: Math.min(100, prev.domainMastery.audit + 10)
      }
    }));
  };

  // Record practice exam results
  const handleRecordExamResult = (examId: string, score: number, total: number) => {
    setUserProgress(prev => {
      const newExamScores = [
        ...prev.examScores,
        { examId, date: new Date().toISOString().slice(0, 10), score, totalQuestions: total }
      ];

      const newUnlocked = [...prev.unlockedAchievements];
      if (score >= 80 && !newUnlocked.includes('ach_exam_ready')) {
        newUnlocked.push('ach_exam_ready');
      }

      return {
        ...prev,
        xp: prev.xp + (score >= 80 ? 300 : 100),
        examScores: newExamScores,
        unlockedAchievements: newUnlocked,
        domainMastery: {
          ...prev.domainMastery,
          irm: Math.min(100, prev.domainMastery.irm + 10),
          grc: Math.min(100, prev.domainMastery.grc + 10)
        }
      };
    });
  };

  const handleOpenAiArchitect = (prompt = '', type: 'evaluate_script' | 'scenario_advisor' = 'scenario_advisor') => {
    setAiArchitectPrompt(prompt);
    setAiArchitectType(type);
    setIsAiArchitectOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-800 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar & Header */}
      <Navbar
        progress={userProgress}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAiArchitect={() => handleOpenAiArchitect()}
      />

      {/* Main Content Area */}
      <main className="pb-12">
        {activeTab === 'missions' && (
          <ScenarioMissionView
            missions={LEARNING_MISSIONS}
            progress={userProgress}
            tableData={tableData}
            onCompleteTask={handleCompleteTask}
            onNavigateToStudio={handleNavigateToStudio}
          />
        )}

        {activeTab === 'studio' && (
          <ServiceNowStudio
            tableData={tableData}
            onUpdateTableData={handleUpdateTableData}
            preloadedTable={studioPreloadedTable}
            preloadedScript={studioPreloadedScript}
            onAskAiArchitect={(prompt, type) => handleOpenAiArchitect(prompt, type)}
          />
        )}

        {activeTab === 'audit_secops' && (
          <AuditAndSecOpsCenter
            auditLogs={auditLogs}
            secOpsIncidents={secOpsIncidents}
            onTriggerSimulatedAttack={handleTriggerSimulatedAttack}
            onVerifyAuditHash={sysId => {
              alert(`Cryptographic Hash Check Passed for sys_audit record ${sysId}! Signature verified against system SHA-256 ledger.`);
            }}
          />
        )}

        {activeTab === 'exam' && <ExamSimulator onRecordExamResult={handleRecordExamResult} />}

        {activeTab === 'analytics' && <PerformanceAnalytics progress={userProgress} />}

        {activeTab === 'irm_guide' && <IrmGlossaryAndArchitecture />}

        {activeTab === 'kfupm_pitch' && <KfupmClientPitchStrategy />}

        {activeTab === 'playlist_mastery' && <IrmPlaylistMastery />}
      </main>

      {/* AI ServiceNow Architect Modal */}
      <AiArchitectModal
        isOpen={isAiArchitectOpen}
        onClose={() => setIsAiArchitectOpen(false)}
        initialPrompt={aiArchitectPrompt}
        initialType={aiArchitectType}
      />
    </div>
  );
}
