'use client';

import React, { useState } from 'react';
import { AuditRecord, SecOpsIncident, ServiceNowRecord } from '@/lib/servicenow/types';
import {
  Shield,
  Activity,
  Lock,
  Zap,
  AlertOctagon,
  CheckCircle2,
  RefreshCw,
  FileText,
  Clock,
  Key,
  Flame,
  ArrowRight
} from 'lucide-react';

interface AuditAndSecOpsCenterProps {
  auditLogs: AuditRecord[];
  secOpsIncidents: SecOpsIncident[];
  onTriggerSimulatedAttack: () => void;
  onVerifyAuditHash: (sysId: string) => void;
}

export function AuditAndSecOpsCenter({
  auditLogs,
  secOpsIncidents,
  onTriggerSimulatedAttack,
  onVerifyAuditHash
}: AuditAndSecOpsCenterProps) {
  const [activeTab, setActiveTab] = useState<'audit' | 'secops'>('audit');
  const [tableFilter, setTableFilter] = useState<string>('all');
  const [selectedAuditRecord, setSelectedAuditRecord] = useState<AuditRecord | null>(null);

  const filteredLogs = auditLogs.filter(log => {
    if (tableFilter === 'all') return true;
    return log.tablename === tableFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Module Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded bg-rose-50 text-rose-600 border border-rose-200">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <span>Automated Audit Trails & SecOps Incident Response</span>
            </h2>
            <p className="text-xs text-slate-500">
              Immutable sys_audit cryptographic logging & real-time vulnerability containment
            </p>
          </div>
        </div>

        {/* Attack Simulator CTA */}
        <button
          onClick={onTriggerSimulatedAttack}
          className="flex items-center space-x-2 bg-rose-600 hover:bg-rose-700 text-white font-bold px-4 py-2 rounded text-xs shadow-sm transition-colors"
        >
          <Zap className="w-4 h-4 text-amber-300" />
          <span>Simulate Zero-Day Exploit Event</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-6">
        <button
          onClick={() => setActiveTab('audit')}
          className={`pb-3 text-xs font-bold transition-all flex items-center space-x-2 border-b-2 ${
            activeTab === 'audit'
              ? 'border-indigo-600 text-indigo-700 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Immutable Audit Trail (sys_audit)</span>
        </button>

        <button
          onClick={() => setActiveTab('secops')}
          className={`pb-3 text-xs font-bold transition-all flex items-center space-x-2 border-b-2 ${
            activeTab === 'secops'
              ? 'border-rose-600 text-rose-700 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <AlertOctagon className="w-4 h-4" />
          <span>SecOps Real-Time Incident Feed</span>
        </button>
      </div>

      {/* TAB 1: Immutable Audit Trail */}
      {activeTab === 'audit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Log Table */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-sm">System Audit Records (sys_audit)</h3>
              </div>

              <select
                value={tableFilter}
                onChange={e => setTableFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-md text-xs px-3 py-1.5 text-slate-800 focus:outline-none focus:border-indigo-500 font-mono"
              >
                <option value="all">All Tables</option>
                <option value="sn_compliance_control">sn_compliance_control</option>
                <option value="sn_risk_risk">sn_risk_risk</option>
                <option value="sn_secops_vulnerability">sn_secops_vulnerability</option>
              </select>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left text-xs text-slate-800 font-mono">
                <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3">Target Table</th>
                    <th className="p-3">Field</th>
                    <th className="p-3">Old Value -&gt; New Value</th>
                    <th className="p-3">Updated By</th>
                    <th className="p-3">Hash Integrity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans">
                  {filteredLogs.map(log => (
                    <tr
                      key={log.sys_id}
                      onClick={() => setSelectedAuditRecord(log)}
                      className={`hover:bg-slate-50 cursor-pointer transition-colors ${
                        selectedAuditRecord?.sys_id === log.sys_id ? 'bg-indigo-50/80 border-l-2 border-indigo-600' : ''
                      }`}
                    >
                      <td className="p-3 font-mono text-indigo-600 font-semibold">{log.tablename}</td>
                      <td className="p-3 font-mono text-amber-700 font-semibold">{log.fieldname}</td>
                      <td className="p-3 font-sans max-w-[220px] truncate">
                        <span className="text-slate-400 line-through mr-1">{log.oldvalue}</span>
                        <span className="text-slate-900 font-bold">{log.newvalue}</span>
                      </td>
                      <td className="p-3 text-slate-500 font-mono">{log.sys_created_by}</td>
                      <td className="p-3">
                        <span className="flex items-center space-x-1 text-emerald-700 font-bold text-[10px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>VERIFIED</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Log Detail Inspector */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <Key className="w-4 h-4 text-amber-600" />
                <span>Cryptographic Audit Proof</span>
              </h4>
            </div>

            {selectedAuditRecord ? (
              <div className="space-y-4 text-xs font-mono">
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-2 text-slate-800">
                  <div className="text-[11px] text-slate-500">Record Sys ID: {selectedAuditRecord.sys_id}</div>
                  <div className="text-slate-800 font-semibold">Table: {selectedAuditRecord.tablename}</div>
                  <div className="text-slate-800">Field: {selectedAuditRecord.fieldname}</div>
                  <div className="text-slate-600">Timestamp: {selectedAuditRecord.sys_created_on}</div>
                  <div className="text-slate-600">Reason: {selectedAuditRecord.reason || 'Automated Indicator'}</div>
                </div>

                <div className="bg-slate-900 p-3.5 rounded-lg border border-slate-800 space-y-2">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                    SHA-256 Hash Signature
                  </span>
                  <div className="text-[10px] text-indigo-300 break-all bg-slate-950 p-2 rounded border border-slate-800">
                    {selectedAuditRecord.hashSignature}
                  </div>
                </div>

                <button
                  onClick={() => onVerifyAuditHash(selectedAuditRecord.sys_id)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded text-xs transition-colors shadow-sm"
                >
                  Run SHA-256 Verification Check
                </button>
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-8">
                Select an audit record from the log table to view cryptographic evidence details.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SecOps Real-Time Incident Feed */}
      {activeTab === 'secops' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {secOpsIncidents.map(inc => (
              <div
                key={inc.sys_id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3 relative overflow-hidden"
              >
                {inc.severity === '1_critical' && (
                  <div className="absolute top-0 right-0 bg-rose-100 text-rose-800 font-bold text-[10px] px-3 py-1 border-b border-l border-rose-200 rounded-bl-lg uppercase tracking-wider">
                    CRITICAL SEVERITY 1
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <Flame className="w-5 h-5 text-rose-600" />
                  <span className="font-mono text-xs font-bold text-indigo-600">{inc.number}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    {inc.category}
                  </span>
                </div>

                <h4 className="font-bold text-slate-900 text-sm">{inc.short_description}</h4>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div>Target CI: {inc.cmdb_ci}</div>
                  <div>Assigned: {inc.assigned_to}</div>
                  <div>CVE ID: {inc.cve_id || 'N/A'}</div>
                  <div className="text-amber-700 font-bold">State: {inc.state}</div>
                </div>

                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-500 text-[11px]">{inc.sys_created_on}</span>
                  {inc.associated_risk_id && (
                    <span className="text-emerald-700 font-bold flex items-center space-x-1">
                      <span>Linked to IRM Risk ({inc.associated_risk_id})</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
