'use client';

import React, { useState } from 'react';
import { ServiceNowRecord, ServiceNowTableSchema } from '@/lib/servicenow/types';
import { SERVICENOW_SCHEMAS } from '@/lib/servicenow/initialData';
import { executeServiceNowScript, ScriptExecutionResult } from '@/lib/servicenow/glideEngine';
import {
  Terminal,
  Database,
  Layers,
  Search,
  Plus,
  Edit2,
  Trash2,
  Play,
  CheckCircle,
  AlertTriangle,
  FileCode,
  Workflow,
  Shield,
  Bot,
  RefreshCw,
  Eye
} from 'lucide-react';

interface ServiceNowStudioProps {
  tableData: Record<string, ServiceNowRecord[]>;
  onUpdateTableData: (tableName: string, updatedRecords: ServiceNowRecord[]) => void;
  preloadedTable?: string;
  preloadedScript?: string;
  onAskAiArchitect: (prompt: string, type: 'evaluate_script' | 'scenario_advisor') => void;
}

export function ServiceNowStudio({
  tableData,
  onUpdateTableData,
  preloadedTable,
  preloadedScript,
  onAskAiArchitect
}: ServiceNowStudioProps) {
  const [activeTab, setActiveTab] = useState<'tables' | 'schema' | 'sandbox' | 'flow'>('tables');
  const [selectedTable, setSelectedTable] = useState<string>(preloadedTable || 'sn_compliance_control');
  const [navFilter, setNavFilter] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [editingRecord, setEditingRecord] = useState<ServiceNowRecord | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);

  // Script Sandbox state
  const [scriptCode, setScriptCode] = useState<string>(
    preloadedScript ||
      `// ServiceNow GlideRecord Server Script
var gr = new GlideRecord("sn_compliance_control");
gr.addQuery("enforcement", "continuous");
gr.query();

while (gr.next()) {
  gs.addInfoMessage("Control " + gr.getValue("number") + ": " + gr.getValue("name") + " [Status: " + gr.getValue("status") + "]");
}`
  );
  const [scriptResult, setScriptResult] = useState<ScriptExecutionResult | null>(null);

  // Flow Designer Visualizer state
  const [flowType, setFlowType] = useState<'secops_escalation' | 'risk_approval' | 'indicator_run'>('secops_escalation');

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (preloadedTable) {
        setSelectedTable(preloadedTable);
        setActiveTab('tables');
      }
      if (preloadedScript) {
        setScriptCode(preloadedScript);
        setActiveTab('sandbox');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [preloadedTable, preloadedScript]);

  const schema = SERVICENOW_SCHEMAS.find(s => s.tableName === selectedTable) || SERVICENOW_SCHEMAS[0];
  const records = tableData[selectedTable] || [];

  const filteredRecords = records.filter(r => {
    if (!searchTerm) return true;
    return Object.values(r).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const handleSaveRecord = (record: ServiceNowRecord) => {
    const updated = records.map(r => (r.sys_id === record.sys_id ? record : r));
    if (!records.some(r => r.sys_id === record.sys_id)) {
      updated.push(record);
    }
    onUpdateTableData(selectedTable, updated);
    setEditingRecord(null);
    setIsCreatingNew(false);
  };

  const handleDeleteRecord = (sysId: string) => {
    const updated = records.filter(r => r.sys_id !== sysId);
    onUpdateTableData(selectedTable, updated);
  };

  const handleRunScript = () => {
    const res = executeServiceNowScript(scriptCode, tableData, (tbl, data) => {
      onUpdateTableData(tbl, data);
    });
    setScriptResult(res);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* ServiceNow Studio Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-200">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <span>ServiceNow Instance Studio</span>
              <span className="text-xs bg-slate-100 text-indigo-700 px-2 py-0.5 rounded font-mono font-semibold">
                dev2026.service-now.com
              </span>
            </h2>
            <p className="text-xs text-slate-500">Interactive Table Explorer, Schema Inspector & GlideRecord Sandbox</p>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('tables')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'tables' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Table Data Explorer</span>
          </button>

          <button
            onClick={() => setActiveTab('schema')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'schema' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Schema Inspector</span>
          </button>

          <button
            onClick={() => setActiveTab('sandbox')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'sandbox' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>GlideRecord Sandbox</span>
          </button>

          <button
            onClick={() => setActiveTab('flow')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'flow' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>Flow Designer</span>
          </button>
        </div>
      </div>

      {/* Main Studio Body Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: ServiceNow Application Navigator Sidebar */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">All Applications</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={navFilter}
                onChange={e => setNavFilter(e.target.value)}
                placeholder="Type filter text..."
                className="w-full bg-slate-50 border border-slate-200 rounded-md text-xs pl-8 pr-3 py-1.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <div className="space-y-3 text-xs">
            {/* GRC & Compliance Module */}
            <div className="space-y-1">
              <div className="font-bold text-indigo-700 flex items-center space-x-1.5 text-xs py-1">
                <Shield className="w-3.5 h-3.5 text-indigo-600" />
                <span>Policy & Compliance</span>
              </div>
              {SERVICENOW_SCHEMAS.filter(s => s.module === 'grc').map(s => (
                <button
                  key={s.tableName}
                  onClick={() => {
                    setSelectedTable(s.tableName);
                    setActiveTab('tables');
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                    selectedTable === s.tableName && activeTab === 'tables'
                      ? 'bg-indigo-50 text-indigo-700 font-semibold border-l-2 border-indigo-500'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {s.tableName}
                </button>
              ))}
            </div>

            {/* Risk Management Module */}
            <div className="space-y-1">
              <div className="font-bold text-amber-700 flex items-center space-x-1.5 text-xs py-1">
                <Shield className="w-3.5 h-3.5 text-amber-600" />
                <span>Risk Management (IRM)</span>
              </div>
              {SERVICENOW_SCHEMAS.filter(s => s.module === 'irm').map(s => (
                <button
                  key={s.tableName}
                  onClick={() => {
                    setSelectedTable(s.tableName);
                    setActiveTab('tables');
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                    selectedTable === s.tableName && activeTab === 'tables'
                      ? 'bg-amber-50 text-amber-800 font-semibold border-l-2 border-amber-500'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {s.tableName}
                </button>
              ))}
            </div>

            {/* SecOps Module */}
            <div className="space-y-1">
              <div className="font-bold text-rose-700 flex items-center space-x-1.5 text-xs py-1">
                <Shield className="w-3.5 h-3.5 text-rose-600" />
                <span>SecOps & Vulnerability</span>
              </div>
              {SERVICENOW_SCHEMAS.filter(s => s.module === 'secops').map(s => (
                <button
                  key={s.tableName}
                  onClick={() => {
                    setSelectedTable(s.tableName);
                    setActiveTab('tables');
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                    selectedTable === s.tableName && activeTab === 'tables'
                      ? 'bg-rose-50 text-rose-800 font-semibold border-l-2 border-rose-500'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {s.tableName}
                </button>
              ))}
            </div>

            {/* ITSM / CMDB Module */}
            <div className="space-y-1">
              <div className="font-bold text-slate-700 flex items-center space-x-1.5 text-xs py-1">
                <Database className="w-3.5 h-3.5 text-indigo-600" />
                <span>CMDB & ITSM</span>
              </div>
              {SERVICENOW_SCHEMAS.filter(s => s.module === 'itsm').map(s => (
                <button
                  key={s.tableName}
                  onClick={() => {
                    setSelectedTable(s.tableName);
                    setActiveTab('tables');
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                    selectedTable === s.tableName && activeTab === 'tables'
                      ? 'bg-indigo-50 text-indigo-700 font-semibold border-l-2 border-indigo-500'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {s.tableName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Active View Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* TAB 1: Table Data Explorer */}
          {activeTab === 'tables' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                    <span>{schema.tableLabel}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                      {records.length} Records
                    </span>
                  </h3>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="relative min-w-[200px]">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      placeholder="Search records..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-md text-xs pl-8 pr-3 py-1.5 text-slate-800 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <button
                    onClick={() => {
                      const newRec: ServiceNowRecord = {
                        sys_id: 'sys_' + Math.random().toString(36).substring(2, 9),
                        number: 'NEW' + Math.floor(1000 + Math.random() * 9000),
                        name: 'New ' + schema.tableLabel,
                        sys_created_on: new Date().toISOString().replace('T', ' ').slice(0, 19),
                        sys_created_by: 'admin',
                        sys_updated_on: new Date().toISOString().replace('T', ' ').slice(0, 19),
                        sys_updated_by: 'admin'
                      };
                      setEditingRecord(newRec);
                      setIsCreatingNew(true);
                    }}
                    className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded text-xs font-bold transition-colors shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Record</span>
                  </button>
                </div>
              </div>

              {/* Record Editing Modal / Form inline */}
              {editingRecord && (
                <div className="bg-slate-50 border border-indigo-200 rounded-xl p-4 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-indigo-900 text-xs">
                      {isCreatingNew ? 'Create New Record' : `Editing Record: ${editingRecord.sys_id}`}
                    </span>
                    <button
                      onClick={() => setEditingRecord(null)}
                      className="text-xs text-slate-500 hover:text-slate-800"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {schema.fields.map(f => (
                      <div key={f.name} className="space-y-1">
                        <label className="text-slate-600 font-medium text-[11px]">
                          {f.label} {f.mandatory && <span className="text-rose-500">*</span>}
                        </label>

                        {f.type === 'choice' && f.choices ? (
                          <select
                            value={editingRecord[f.name] || ''}
                            onChange={e => setEditingRecord({ ...editingRecord, [f.name]: e.target.value })}
                            className="w-full bg-white border border-slate-200 rounded-md p-2 text-slate-800 focus:outline-none focus:border-indigo-500"
                          >
                            <option value="">-- Select --</option>
                            {f.choices.map(c => (
                              <option key={c.value} value={c.value}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        ) : f.type === 'boolean' ? (
                          <select
                            value={editingRecord[f.name] ? 'true' : 'false'}
                            onChange={e => setEditingRecord({ ...editingRecord, [f.name]: e.target.value === 'true' })}
                            className="w-full bg-white border border-slate-200 rounded-md p-2 text-slate-800 focus:outline-none focus:border-indigo-500"
                          >
                            <option value="true">True</option>
                            <option value="false">False</option>
                          </select>
                        ) : (
                          <input
                            type={f.type === 'integer' || f.type === 'decimal' ? 'number' : 'text'}
                            value={editingRecord[f.name] || ''}
                            onChange={e => setEditingRecord({ ...editingRecord, [f.name]: e.target.value })}
                            className="w-full bg-white border border-slate-200 rounded-md p-2 text-slate-800 focus:outline-none focus:border-indigo-500 font-mono"
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200">
                    <button
                      onClick={() => setEditingRecord(null)}
                      className="px-3 py-1.5 rounded text-xs bg-slate-200 text-slate-700 font-medium hover:bg-slate-300 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveRecord(editingRecord)}
                      className="px-4 py-1.5 rounded text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors shadow-sm"
                    >
                      Save Record Update
                    </button>
                  </div>
                </div>
              )}

              {/* Data Table */}
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-xs text-slate-800">
                  <thead className="bg-slate-50 text-slate-500 font-mono text-[11px] uppercase tracking-widest border-b border-slate-200">
                    <tr>
                      <th className="p-3">Sys ID</th>
                      {schema.fields.slice(1, 6).map(f => (
                        <th key={f.name} className="p-3">
                          {f.label}
                        </th>
                      ))}
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-sans">
                    {filteredRecords.map(rec => (
                      <tr key={rec.sys_id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-3 font-mono text-indigo-600 font-semibold">{rec.sys_id}</td>
                        {schema.fields.slice(1, 6).map(f => {
                          const val = rec[f.name];
                          return (
                            <td key={f.name} className="p-3 max-w-[200px] truncate">
                              {typeof val === 'boolean' ? (
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    val ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  {val ? 'TRUE' : 'FALSE'}
                                </span>
                              ) : (
                                String(val ?? '')
                              )}
                            </td>
                          );
                        })}
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => {
                                setEditingRecord(rec);
                                setIsCreatingNew(false);
                              }}
                              className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-indigo-600"
                              title="Edit Record"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteRecord(rec.sys_id)}
                              className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-rose-600"
                              title="Delete Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredRecords.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-6 text-center text-slate-400 text-xs">
                          No records found in table {selectedTable}.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: Table Schema Inspector */}
          {activeTab === 'schema' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <span>Table Schema Definition: {schema.tableLabel}</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Internal Dictionary Definition and Field Types for {schema.tableName}
                </p>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-xs text-slate-800">
                  <thead className="bg-slate-50 font-mono text-[11px] text-slate-500 uppercase tracking-widest border-b border-slate-200">
                    <tr>
                      <th className="p-3">Field Name</th>
                      <th className="p-3">Label</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Mandatory</th>
                      <th className="p-3">Choices / Ref</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {schema.fields.map(f => (
                      <tr key={f.name} className="hover:bg-slate-50">
                        <td className="p-3 font-semibold text-indigo-600">{f.name}</td>
                        <td className="p-3 text-slate-800 font-sans">{f.label}</td>
                        <td className="p-3 text-amber-700 font-bold">{f.type}</td>
                        <td className="p-3">
                          {f.mandatory ? (
                            <span className="text-rose-600 font-bold">YES</span>
                          ) : (
                            <span className="text-slate-400">NO</span>
                          )}
                        </td>
                        <td className="p-3 text-slate-500 font-sans text-[11px]">
                          {f.choices ? f.choices.map(c => c.value).join(', ') : f.referenceTable || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: GlideRecord JavaScript Sandbox */}
          {activeTab === 'sandbox' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                    <Terminal className="w-4 h-4 text-indigo-600" />
                    <span>GlideRecord Server Script Evaluator</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Write server-side ServiceNow scripts using GlideRecord and gs API
                  </p>
                </div>

                <button
                  onClick={() => onAskAiArchitect(scriptCode, 'evaluate_script')}
                  className="flex items-center space-x-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded text-xs font-bold transition-colors"
                >
                  <Bot className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Ask AI Architect to Review Code</span>
                </button>
              </div>

              <div className="space-y-2">
                <textarea
                  value={scriptCode}
                  onChange={e => setScriptCode(e.target.value)}
                  rows={10}
                  className="w-full bg-slate-900 font-mono text-xs text-slate-100 p-4 rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500 leading-relaxed shadow-inner"
                />

                <div className="flex justify-end space-x-2">
                  <button
                    onClick={handleRunScript}
                    className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded text-xs shadow-sm transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    <span>Execute Script</span>
                  </button>
                </div>
              </div>

              {/* Execution Console Output */}
              {scriptResult && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] font-bold text-slate-400">
                    <span>Execution Output Console</span>
                    <span className="text-emerald-400">
                      Modified {scriptResult.recordsModifiedCount} Records
                    </span>
                  </div>

                  {scriptResult.infoMessages.map((msg, idx) => (
                    <div key={idx} className="text-emerald-400">
                      [gs.addInfoMessage] {msg}
                    </div>
                  ))}

                  {scriptResult.logOutput.map((log, idx) => (
                    <div key={idx} className="text-slate-300">
                      {log}
                    </div>
                  ))}

                  {scriptResult.error && (
                    <div className="text-rose-400 flex items-center space-x-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{scriptResult.error}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Flow Designer Visualizer */}
          {activeTab === 'flow' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                    <Workflow className="w-4 h-4 text-indigo-600" />
                    <span>ServiceNow Flow Designer Visualizer</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Automated GRC, IRM & SecOps workflow trigger pipelines</p>
                </div>

                <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
                  <button
                    onClick={() => setFlowType('secops_escalation')}
                    className={`px-3 py-1 rounded ${
                      flowType === 'secops_escalation' ? 'bg-white text-indigo-700 font-bold shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    SecOps Escalation
                  </button>
                  <button
                    onClick={() => setFlowType('risk_approval')}
                    className={`px-3 py-1 rounded ${
                      flowType === 'risk_approval' ? 'bg-white text-amber-700 font-bold shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    Risk Approval
                  </button>
                </div>
              </div>

              {/* Interactive Flow Visual Step Cards */}
              <div className="space-y-4">
                {flowType === 'secops_escalation' && (
                  <div className="space-y-3">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                      <span className="text-[10px] uppercase font-mono font-bold text-indigo-600">
                        Trigger 1: Record Updated
                      </span>
                      <p className="text-xs font-bold text-slate-900">
                        When record inserted/updated in <code className="bg-white border border-slate-300 text-indigo-600 px-1 py-0.5 rounded">sn_secops_vulnerability</code>
                      </p>
                      <p className="text-xs text-slate-600">Condition: CVSS v3.1 Score &gt;= 9.0 AND SLA Status = &quot;Breached&quot;</p>
                    </div>

                    <div className="flex justify-center">
                      <div className="w-0.5 h-6 bg-indigo-300" />
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                      <span className="text-[10px] uppercase font-mono font-bold text-amber-600">
                        Action 1: GRC Issue Generation
                      </span>
                      <p className="text-xs font-bold text-slate-900">
                        Create Record in <code className="bg-white border border-slate-300 text-amber-700 px-1 py-0.5 rounded">sn_grc_issue</code>
                      </p>
                      <p className="text-xs text-slate-600">Set Priority = 1 - Critical | Source = SecOps Incident Escalation</p>
                    </div>

                    <div className="flex justify-center">
                      <div className="w-0.5 h-6 bg-indigo-300" />
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                      <span className="text-[10px] uppercase font-mono font-bold text-indigo-600">
                        Action 2: Recalculate IRM Residual Risk
                      </span>
                      <p className="text-xs font-bold text-slate-900">
                        Execute Script Step on <code className="bg-white border border-slate-300 text-indigo-600 px-1 py-0.5 rounded">sn_risk_risk</code>
                      </p>
                      <p className="text-xs text-slate-600">Increment Residual Score +6 for linked Mission-Critical CIs</p>
                    </div>
                  </div>
                )}

                {flowType === 'risk_approval' && (
                  <div className="space-y-3">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                      <span className="text-[10px] uppercase font-mono font-bold text-amber-600">
                        Trigger: Risk Score Threshold
                      </span>
                      <p className="text-xs font-bold text-slate-900">
                        When record updated in <code className="bg-white border border-slate-300 text-amber-700 px-1 py-0.5 rounded">sn_risk_risk</code>
                      </p>
                      <p className="text-xs text-slate-600">Condition: Inherent Risk Score &gt;= 20</p>
                    </div>

                    <div className="flex justify-center">
                      <div className="w-0.5 h-6 bg-amber-300" />
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                      <span className="text-[10px] uppercase font-mono font-bold text-indigo-600">
                        Action: CISO Governance Board Approval Task
                      </span>
                      <p className="text-xs font-bold text-slate-900">Ask for Approval: CISO Governance Group</p>
                      <p className="text-xs text-slate-600">
                        If Approved -&gt; Set Risk Response Strategy to &quot;Mitigate&quot; | If Rejected -&gt; Request Exception
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
