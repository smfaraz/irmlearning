export type ServiceNowModule = 'itsm' | 'itam' | 'grc' | 'irm' | 'secops' | 'audit';

export type UserRole = 'admin' | 'grc_manager' | 'risk_assessor' | 'secops_analyst' | 'auditor';

export interface ServiceNowRecord {
  sys_id: string;
  sys_created_on: string;
  sys_created_by: string;
  sys_updated_on: string;
  sys_updated_by: string;
  [key: string]: any;
}

export interface TableSchemaField {
  name: string;
  label: string;
  type: 'string' | 'choice' | 'reference' | 'integer' | 'decimal' | 'boolean' | 'date' | 'sys_id';
  choices?: { label: string; value: string }[];
  referenceTable?: string;
  mandatory?: boolean;
  description?: string;
}

export interface ServiceNowTableSchema {
  tableName: string;
  tableLabel: string;
  module: ServiceNowModule;
  fields: TableSchemaField[];
}

export interface AuditRecord {
  sys_id: string;
  tablename: string;
  documentkey: string; // Target record sys_id
  fieldname: string;
  oldvalue: string;
  newvalue: string;
  sys_created_on: string;
  sys_created_by: string;
  reason?: string;
  hashSignature: string; // Cryptographic hash for immutable audit
  status: 'verified' | 'flagged' | 'reconciled';
}

export interface SecOpsIncident {
  sys_id: string;
  number: string;
  short_description: string;
  category: 'malware' | 'phishing' | 'unauthorized_access' | 'vulnerability_exploit' | 'data_exfiltration';
  severity: '1_critical' | '2_high' | '3_moderate' | '4_low';
  state: 'new' | 'investigating' | 'containment' | 'resolved' | 'escalated_to_risk';
  cmdb_ci: string;
  assigned_to: string;
  associated_risk_id?: string;
  associated_issue_id?: string;
  cve_id?: string;
  sys_created_on: string;
}

export interface LabTask {
  id: string;
  title: string;
  instructions: string;
  hint: string;
  type: 'configure_record' | 'write_script' | 'flow_designer' | 'assess_risk' | 'reconcile_audit';
  targetTable?: string;
  expectedCondition?: {
    field: string;
    operator: 'equals' | 'contains' | 'greater_than' | 'not_empty';
    value: any;
  };
  sampleScriptInitial?: string;
  expectedScriptSubstring?: string[];
  xpReward: number;
}

export interface LearningMission {
  id: string;
  sequenceOrder: number;
  title: string;
  subtitle: string;
  category: 'Core Setup' | 'Policy & Compliance' | 'Risk & IRM' | 'SecOps Integration' | 'Audit Automation';
  certificationFocus: 'CIS-Risk' | 'CIS-RCM' | 'CIS-SIR' | 'CSA';
  description: string;
  realWorldScenario: string;
  prerequisites: string[];
  tasks: LabTask[];
  badgeUnlockedOnCompletion?: {
    id: string;
    title: string;
    description: string;
    iconName: string;
  };
}

export interface ExamQuestion {
  id: string;
  domain: 'IRM Risk Identification' | 'Compliance Control Testing' | 'SecOps Escalations' | 'Audit & System Configuration' | 'ServiceNow Data Model & Scripting';
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  servicenowDocReference: string;
  examType: 'CIS-Risk' | 'CIS-RCM' | 'CIS-SIR';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'learning' | 'hands_on' | 'exam' | 'secops' | 'audit';
  iconName: string;
  unlockedAt?: string;
  progress: number; // 0 to 100
}

export interface UserProgress {
  xp: number;
  level: number;
  completedMissionIds: string[];
  completedTaskIds: string[];
  examScores: {
    examId: string;
    date: string;
    score: number; // percentage
    totalQuestions: number;
  }[];
  streakDays: number;
  lastActiveDate: string;
  unlockedAchievements: string[];
  domainMastery: {
    irm: number; // percentage 0-100
    grc: number;
    secops: number;
    itsm_itam: number;
    audit: number;
  };
}
