import { ServiceNowRecord } from './types';

export interface ScriptExecutionResult {
  success: boolean;
  infoMessages: string[];
  errorMessages: string[];
  logOutput: string[];
  recordsModifiedCount: number;
  error?: string;
}

export function executeServiceNowScript(
  code: string,
  tableData: Record<string, ServiceNowRecord[]>,
  updateTableDataCallback?: (tableName: string, updatedRecords: ServiceNowRecord[]) => void
): ScriptExecutionResult {
  const infoMessages: string[] = [];
  const errorMessages: string[] = [];
  const logOutput: string[] = [];
  let recordsModifiedCount = 0;

  // Deep clone table data to operate safely
  const tables: Record<string, ServiceNowRecord[]> = JSON.parse(JSON.stringify(tableData));

  // Mock gs object
  const gs = {
    addInfoMessage: (msg: any) => {
      infoMessages.push(String(msg));
    },
    addErrorMessage: (msg: any) => {
      errorMessages.push(String(msg));
    },
    log: (msg: any, source?: string) => {
      logOutput.push(`[${source || 'Script'}] ${String(msg)}`);
    },
    getUserName: () => 'sys_admin',
    getUserID: () => 'usr_admin_99',
    hasRole: (role: string) => true,
    nowDateTime: () => new Date().toISOString().replace('T', ' ').slice(0, 19)
  };

  // Mock GlideRecord constructor generator
  function GlideRecord(tableName: string) {
    let targetTable = tables[tableName] || [];
    let currentQueryFilters: Array<{ field: string; operator: string; value: any }> = [];
    let queryIndex = -1;
    let queryResults: ServiceNowRecord[] = [];
    let currentRecord: ServiceNowRecord | null = null;

    return {
      tableName,
      initialize: function () {
        currentRecord = {
          sys_id: 'sys_' + Math.random().toString(36).substring(2, 9),
          number: 'REC' + Math.floor(100000 + Math.random() * 900000),
          sys_created_on: gs.nowDateTime(),
          sys_created_by: 'sys_admin',
          sys_updated_on: gs.nowDateTime(),
          sys_updated_by: 'sys_admin'
        };
      },
      addQuery: function (field: string, operatorOrValue: any, value?: any) {
        let op = '=';
        let val = operatorOrValue;
        if (value !== undefined) {
          op = operatorOrValue;
          val = value;
        }
        currentQueryFilters.push({ field, operator: op, value: val });
      },
      query: function () {
        queryResults = targetTable.filter(rec => {
          for (const filter of currentQueryFilters) {
            const recVal = rec[filter.field];
            if (filter.operator === '=' || filter.operator === 'equals') {
              if (String(recVal) !== String(filter.value)) return false;
            } else if (filter.operator === '!=' || filter.operator === 'NOT EQUAL') {
              if (String(recVal) === String(filter.value)) return false;
            } else if (filter.operator === '>' || filter.operator === '>') {
              if (!(Number(recVal) > Number(filter.value))) return false;
            } else if (filter.operator === '>=' || filter.operator === '>=') {
              if (!(Number(recVal) >= Number(filter.value))) return false;
            } else if (filter.operator === '<' || filter.operator === '<') {
              if (!(Number(recVal) < Number(filter.value))) return false;
            } else if (filter.operator === 'contains') {
              if (!String(recVal).toLowerCase().includes(String(filter.value).toLowerCase())) return false;
            }
          }
          return true;
        });
        queryIndex = -1;
      },
      next: function () {
        queryIndex++;
        if (queryIndex < queryResults.length) {
          currentRecord = queryResults[queryIndex];
          return true;
        }
        currentRecord = null;
        return false;
      },
      getValue: function (fieldName: string) {
        return currentRecord ? currentRecord[fieldName] : undefined;
      },
      setValue: function (fieldName: string, value: any) {
        if (currentRecord) {
          currentRecord[fieldName] = value;
        }
      },
      insert: function () {
        if (!currentRecord) this.initialize();
        if (currentRecord) {
          targetTable.push(currentRecord);
          tables[tableName] = targetTable;
          recordsModifiedCount++;
          if (updateTableDataCallback) {
            updateTableDataCallback(tableName, targetTable);
          }
          return currentRecord.sys_id;
        }
        return null;
      },
      update: function () {
        if (currentRecord) {
          currentRecord.sys_updated_on = gs.nowDateTime();
          const idx = targetTable.findIndex(r => r.sys_id === currentRecord?.sys_id);
          if (idx !== -1) {
            targetTable[idx] = { ...currentRecord };
            tables[tableName] = targetTable;
            recordsModifiedCount++;
            if (updateTableDataCallback) {
              updateTableDataCallback(tableName, targetTable);
            }
          }
        }
      },
      getRowCount: function () {
        return queryResults.length;
      }
    };
  }

  try {
    // Construct execution scope
    const sandboxFn = new Function('GlideRecord', 'gs', code);
    sandboxFn(GlideRecord, gs);
    return {
      success: true,
      infoMessages,
      errorMessages,
      logOutput,
      recordsModifiedCount
    };
  } catch (err: any) {
    return {
      success: false,
      infoMessages,
      errorMessages,
      logOutput,
      recordsModifiedCount: 0,
      error: err?.message || 'Syntax/Runtime Error during script execution'
    };
  }
}
