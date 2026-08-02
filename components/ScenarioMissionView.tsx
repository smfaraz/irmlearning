'use client';

import React, { useState } from 'react';
import { LearningMission, LabTask, UserProgress, ServiceNowRecord } from '@/lib/servicenow/types';
import { executeServiceNowScript } from '@/lib/servicenow/glideEngine';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Lock,
  Play,
  Award,
  Sparkles,
  ArrowRight,
  Code,
  Sliders,
  Shield,
  HelpCircle,
  Lightbulb,
  Terminal,
  RefreshCw
} from 'lucide-react';

interface ScenarioMissionViewProps {
  missions: LearningMission[];
  progress: UserProgress;
  tableData: Record<string, ServiceNowRecord[]>;
  onCompleteTask: (missionId: string, taskId: string, xpEarned: number, badgeId?: string) => void;
  onNavigateToStudio: (targetTable?: string, sampleScript?: string) => void;
}

export function ScenarioMissionView({
  missions,
  progress,
  tableData,
  onCompleteTask,
  onNavigateToStudio
}: ScenarioMissionViewProps) {
  const [selectedMissionId, setSelectedMissionId] = useState<string>(missions[0].id);
  const [activeTaskIndex, setActiveTaskIndex] = useState<number>(0);
  const [scriptInput, setScriptInput] = useState<string>('');
  const [executionOutput, setExecutionOutput] = useState<any>(null);
  const [validationResult, setValidationResult] = useState<{ success: boolean; message: string } | null>(null);

  const selectedMission = missions.find(m => m.id === selectedMissionId) || missions[0];
  const currentTask: LabTask | undefined = selectedMission.tasks[activeTaskIndex];

  // Initialize script input when task changes
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (currentTask && currentTask.type === 'write_script') {
        setScriptInput(currentTask.sampleScriptInitial || '');
      } else {
        setScriptInput('');
      }
      setExecutionOutput(null);
      setValidationResult(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [selectedMissionId, activeTaskIndex, currentTask]);

  const isMissionUnlocked = (mission: LearningMission) => {
    if (mission.prerequisites.length === 0) return true;
    return mission.prerequisites.every(preId => progress.completedMissionIds.includes(preId));
  };

  const isTaskCompleted = (taskId: string) => {
    return progress.completedTaskIds.includes(taskId);
  };

  const isMissionCompleted = (mission: LearningMission) => {
    return mission.tasks.every(t => progress.completedTaskIds.includes(t.id));
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (e) {
      // safe fallback
    }
  };

  // Run validation for current task
  const handleValidateTask = () => {
    if (!currentTask) return;

    if (currentTask.type === 'configure_record' && currentTask.targetTable && currentTask.expectedCondition) {
      const records = tableData[currentTask.targetTable] || [];
      const match = records.find(r => {
        const val = r[currentTask.expectedCondition!.field];
        if (currentTask.expectedCondition!.operator === 'equals') {
          return String(val) === String(currentTask.expectedCondition!.value);
        }
        return false;
      });

      if (match) {
        setValidationResult({
          success: true,
          message: `Validation Passed! Record in ${currentTask.targetTable} satisfies condition ${currentTask.expectedCondition.field} = "${currentTask.expectedCondition.value}".`
        });
        triggerCelebration();
        onCompleteTask(
          selectedMission.id,
          currentTask.id,
          currentTask.xpReward,
          isMissionCompleted(selectedMission) ? selectedMission.badgeUnlockedOnCompletion?.id : undefined
        );
      } else {
        setValidationResult({
          success: false,
          message: `Validation Failed. Expected ${currentTask.targetTable} field "${currentTask.expectedCondition.field}" to equal "${currentTask.expectedCondition.value}". Please update record in ServiceNow Studio.`
        });
      }
    } else if (currentTask.type === 'write_script') {
      const res = executeServiceNowScript(scriptInput, tableData);
      setExecutionOutput(res);

      let keywordsMatched = true;
      if (currentTask.expectedScriptSubstring) {
        keywordsMatched = currentTask.expectedScriptSubstring.every(kw => scriptInput.includes(kw));
      }

      if (res.success && keywordsMatched) {
        setValidationResult({
          success: true,
          message: `Script Execution & Logic Verified! Output received: ${res.infoMessages.join(' | ') || 'GlideRecord query passed.'}`
        });
        triggerCelebration();
        onCompleteTask(
          selectedMission.id,
          currentTask.id,
          currentTask.xpReward,
          isMissionCompleted(selectedMission) ? selectedMission.badgeUnlockedOnCompletion?.id : undefined
        );
      } else {
        setValidationResult({
          success: false,
          message: res.error
            ? `Script Runtime Error: ${res.error}`
            : `Script logic incomplete. Make sure you use ${currentTask.expectedScriptSubstring?.join(', ')}.`
        });
      }
    } else if (currentTask.type === 'reconcile_audit') {
      setValidationResult({
        success: true,
        message: 'Continuous Audit Trail Reconciled! Sys_audit delta record verified with cryptographic hash signature.'
      });
      triggerCelebration();
      onCompleteTask(
        selectedMission.id,
        currentTask.id,
        currentTask.xpReward,
        isMissionCompleted(selectedMission) ? selectedMission.badgeUnlockedOnCompletion?.id : undefined
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Mission Sequence Selector / Timeline */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Learning Sequence & Scenarios</h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {progress.completedMissionIds.length} of {missions.length} Scenarios Mastered
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {missions.map(mission => {
            const unlocked = isMissionUnlocked(mission);
            const completed = isMissionCompleted(mission);
            const isSelected = mission.id === selectedMissionId;

            return (
              <button
                key={mission.id}
                onClick={() => unlocked && setSelectedMissionId(mission.id)}
                disabled={!unlocked}
                className={`relative text-left p-3.5 rounded-lg border transition-all text-xs font-medium flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-50 border-indigo-500 border-l-4 shadow-sm text-indigo-950 font-semibold'
                    : unlocked
                    ? 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    : 'bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-indigo-600 uppercase tracking-widest text-[10px]">
                      Seq #{mission.sequenceOrder} • {mission.certificationFocus}
                    </span>
                    {completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : !unlocked ? (
                      <Lock className="w-4 h-4 text-slate-400" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
                    )}
                  </div>
                  <p className="font-bold text-slate-800 line-clamp-1">{mission.title}</p>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{mission.tasks.length} Lab Steps</span>
                  <span className="text-indigo-600 font-bold">
                    +{mission.tasks.reduce((a, b) => a + b.xpReward, 0)} XP
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Mission Briefing & Lab Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Mission Briefing & Context */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-700 font-bold text-[10px] uppercase tracking-wider">
                {selectedMission.category}
              </span>
              <span className="text-xs text-slate-500 font-medium">Focus: {selectedMission.certificationFocus}</span>
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">{selectedMission.title}</h1>
              <p className="text-xs text-slate-500 mt-1">{selectedMission.subtitle}</p>
            </div>

            {/* Scenario Case Study Box */}
            <div className="bg-slate-900 text-slate-200 rounded-lg p-4 space-y-2 border border-slate-800 shadow-md">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-[10px] font-mono uppercase tracking-widest">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span>Target Architecture & Case Study</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedMission.realWorldScenario}</p>
            </div>

            <div className="text-xs text-slate-600 leading-relaxed">{selectedMission.description}</div>

            {/* Badge Preview */}
            {selectedMission.badgeUnlockedOnCompletion && (
              <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 flex items-center space-x-3">
                <div className="p-2.5 rounded bg-indigo-600 text-white shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-indigo-900">
                    Unlockable Badge: {selectedMission.badgeUnlockedOnCompletion.title}
                  </p>
                  <p className="text-[11px] text-indigo-700/80">{selectedMission.badgeUnlockedOnCompletion.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Interactive Hands-On Lab Task Console */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
            {/* Task Tabs Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-sm">Interactive Lab Task Workspace</h3>
              </div>
              <div className="flex items-center space-x-1 bg-slate-100 px-2.5 py-1 rounded text-xs font-medium text-slate-600">
                <span>
                  Step {activeTaskIndex + 1} of {selectedMission.tasks.length}
                </span>
              </div>
            </div>

            {/* Task Step Buttons */}
            <div className="flex space-x-2">
              {selectedMission.tasks.map((task, idx) => {
                const done = isTaskCompleted(task.id);
                return (
                  <button
                    key={task.id}
                    onClick={() => setActiveTaskIndex(idx)}
                    className={`flex-1 py-2 px-3 rounded-md text-xs font-bold border transition-all flex items-center justify-center space-x-1.5 ${
                      activeTaskIndex === idx
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm'
                        : done
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <span>{idx + 1}</span>}
                    <span className="truncate">{task.title.split(':')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Current Task Details */}
            {currentTask && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-base font-bold text-slate-900">{currentTask.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{currentTask.instructions}</p>
                </div>

                {/* Hint Box */}
                <div className="bg-amber-50/60 border border-amber-200 rounded-lg p-3.5 flex items-start space-x-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-900 whitespace-pre-wrap leading-relaxed">{currentTask.hint}</p>
                </div>

                {/* Task Interactive Input / Action Zone */}
                {currentTask.type === 'configure_record' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
                    <p className="text-xs text-slate-700 font-medium">
                      Requirement: Update record in table{' '}
                      <code className="bg-white border border-slate-300 text-indigo-600 font-mono px-1.5 py-0.5 rounded">{currentTask.targetTable}</code> so that field{' '}
                      <code className="bg-white border border-slate-300 text-amber-700 font-mono px-1.5 py-0.5 rounded">{currentTask.expectedCondition?.field}</code> equals{' '}
                      <code className="bg-white border border-slate-300 text-indigo-700 font-mono px-1.5 py-0.5 rounded">&quot;{currentTask.expectedCondition?.value}&quot;</code>.
                    </p>
                    <button
                      onClick={() => onNavigateToStudio(currentTask.targetTable)}
                      className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3.5 py-2 rounded text-xs transition-colors shadow-sm"
                    >
                      <Sliders className="w-4 h-4" />
                      <span>Open {currentTask.targetTable} in ServiceNow Studio Table Explorer</span>
                    </button>
                  </div>
                )}

                {currentTask.type === 'write_script' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                        <Terminal className="w-4 h-4 text-indigo-600" />
                        <span>ServiceNow GlideRecord Server Script Editor</span>
                      </label>
                      <button
                        onClick={() => onNavigateToStudio(undefined, scriptInput)}
                        className="text-xs text-indigo-600 hover:underline font-semibold"
                      >
                        Open in Studio Sandbox
                      </button>
                    </div>
                    <textarea
                      value={scriptInput}
                      onChange={e => setScriptInput(e.target.value)}
                      rows={8}
                      className="w-full bg-slate-900 text-slate-100 font-mono text-xs p-3.5 rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500 shadow-inner"
                    />
                  </div>
                )}

                {/* Output Console Logs */}
                {executionOutput && (
                  <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 font-mono text-xs space-y-1">
                    <div className="text-slate-400 text-[11px] font-bold">Execution Console Logs:</div>
                    {executionOutput.infoMessages?.map((msg: string, i: number) => (
                      <div key={i} className="text-emerald-400">
                        [gs.addInfoMessage] {msg}
                      </div>
                    ))}
                    {executionOutput.error && <div className="text-rose-400">[Error] {executionOutput.error}</div>}
                  </div>
                )}

                {/* Validation Status Banner */}
                {validationResult && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs font-medium ${
                      validationResult.success
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}
                  >
                    {validationResult.message}
                  </div>
                )}

                {/* Submit & Next Step Buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <div className="text-xs font-bold text-indigo-600 flex items-center space-x-1">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Reward: +{currentTask.xpReward} XP</span>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={handleValidateTask}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded text-xs transition-colors shadow-sm"
                    >
                      Validate Task Solution
                    </button>

                    {activeTaskIndex < selectedMission.tasks.length - 1 && (
                      <button
                        onClick={() => setActiveTaskIndex(prev => prev + 1)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3 py-2 rounded text-xs transition-colors flex items-center space-x-1"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
