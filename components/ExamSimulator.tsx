'use client';

import React, { useState } from 'react';
import { ExamQuestion } from '@/lib/servicenow/types';
import { CERTIFICATION_EXAM_QUESTIONS } from '@/lib/servicenow/initialData';
import { Award, CheckCircle2, XCircle, HelpCircle, ArrowRight, RotateCcw, BookOpen, Clock, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ExamSimulatorProps {
  onRecordExamResult: (examId: string, score: number, total: number) => void;
}

export function ExamSimulator({ onRecordExamResult }: ExamSimulatorProps) {
  const [questions] = useState<ExamQuestion[]>(CERTIFICATION_EXAM_QUESTIONS);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [isExamSubmitted, setIsExamSubmitted] = useState<boolean>(false);

  const currentQ = questions[currentQuestionIndex];
  const selectedAns = selectedAnswers[currentQ.id];

  const handleSelectOption = (index: number) => {
    if (isExamSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: index }));
    setShowExplanation(true);
  };

  const calculateScore = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswerIndex) {
        correctCount++;
      }
    });
    return Math.round((correctCount / questions.length) * 100);
  };

  const handleSubmitExam = () => {
    const finalScore = calculateScore();
    setIsExamSubmitted(true);
    onRecordExamResult('cis_risk_rcm_prep', finalScore, questions.length);

    if (finalScore >= 80) {
      try {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } catch (e) {}
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowExplanation(false);
    setIsExamSubmitted(false);
  };

  const scorePercentage = calculateScore();

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Exam Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-200">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <span>ServiceNow CIS-Risk & CIS-RCM Practice Exam</span>
            </h2>
            <p className="text-xs text-slate-500">Certified Implementation Specialist Scenario Practice Engine</p>
          </div>
        </div>

        {/* Question Counter */}
        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded border border-slate-200 text-xs font-mono font-bold text-slate-700">
          <Clock className="w-3.5 h-3.5 text-indigo-600" />
          <span>
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
      </div>

      {!isExamSubmitted ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
          {/* Question Category & Type */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-wider">
              Exam Target: {currentQ.examType}
            </span>
            <span className="text-xs text-slate-500 font-medium">Domain: {currentQ.domain}</span>
          </div>

          {/* Question Text */}
          <h3 className="text-base font-bold text-slate-900 leading-relaxed">{currentQ.question}</h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedAns === idx;
              const isCorrect = idx === currentQ.correctAnswerIndex;
              let btnClass =
                'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-100/80';

              if (selectedAns !== undefined) {
                if (isCorrect) {
                  btnClass = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 font-bold shadow-sm';
                } else if (isSelected) {
                  btnClass = 'bg-rose-50 border-2 border-rose-500 text-rose-950 font-bold';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-xs leading-relaxed transition-all flex items-start space-x-3 ${btnClass}`}
                >
                  <span className="font-mono font-bold shrink-0 w-6 h-6 rounded bg-slate-200 flex items-center justify-center text-slate-700 text-xs">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="mt-0.5">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {selectedAns !== undefined && (
            <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center space-x-2 text-indigo-800 font-bold text-xs">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>ServiceNow Rationale & Official Doc Standard</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{currentQ.explanation}</p>
              <p className="text-[11px] font-mono text-indigo-700 pt-1 border-t border-indigo-200/60">
                Ref: {currentQ.servicenowDocReference}
              </p>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <button
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 disabled:opacity-40"
            >
              Previous Question
            </button>

            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={() => {
                  setCurrentQuestionIndex(prev => prev + 1);
                  setShowExplanation(false);
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded text-xs transition-colors shadow-sm flex items-center space-x-1"
              >
                <span>Next Question</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded text-xs transition-colors shadow-sm"
              >
                Submit Practice Exam
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Summary Screen */
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center mx-auto shadow-sm">
            <Award className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Practice Exam Complete</h3>
            <p className="text-xs text-slate-500 mt-1">CIS-Risk & CIS-RCM Certification Assessment</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 max-w-sm mx-auto space-y-3">
            <div className="text-4xl font-extrabold text-indigo-600">{scorePercentage}%</div>
            <p className="text-xs font-semibold text-slate-700">
              {scorePercentage >= 80
                ? 'PASSED! You meet the CIS-Risk & CIS-RCM certification standard.'
                : 'Needs Review. Keep completing interactive scenario labs.'}
            </p>
          </div>

          <button
            onClick={handleReset}
            className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded text-xs transition-colors shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Practice Exam</span>
          </button>
        </div>
      )}
    </div>
  );
}
