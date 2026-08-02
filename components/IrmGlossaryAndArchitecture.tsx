'use client';

import React, { useState } from 'react';
import {
  Book,
  Search,
  Shield,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Layers,
  ArrowRight,
  GitBranch,
  Check,
  RefreshCw,
  Info,
  HelpCircle,
  Database,
  Lock,
  Zap,
  Users,
  Building2,
  Workflow,
  Server,
  Activity,
  BarChart3,
  Globe,
  Sliders,
  ShieldAlert,
  Clock,
  Code
} from 'lucide-react';

interface TerminologyItem {
  id: string;
  term: string;
  acronym?: string;
  tableName?: string;
  category: 'policy' | 'risk' | 'entity' | 'audit' | 'secops' | 'vrm' | 'bcm';
  shortDefinition: string;
  whatItDoesInInstance: string;
  keyFields?: string[];
  exampleScenario: string;
}

const IRM_TERMINOLOGY_DATA: TerminologyItem[] = [
  {
    id: 'term_policy',
    term: 'Policy',
    tableName: 'sn_compliance_policy',
    category: 'policy',
    shortDefinition: 'An official organizational directive or statement of intent designed to guide behavior, ensure regulatory adherence, and mitigate operational risk.',
    whatItDoesInInstance: 'Stores high-level governance policies (e.g. Password & Access Control Policy, Data Privacy Policy). It manages policy lifecycles (Draft, In Review, Published, Retired), handles policy acknowledgement campaigns across employees, and links directly to Control Objectives.',
    keyFields: ['name', 'number', 'state', 'policy_statement', 'category', 'owner', 'review_frequency'],
    exampleScenario: 'An enterprise publishes an "AI & Machine Learning Governance Policy". ServiceNow distributes policy acknowledgement tasks to 5,000 employees and tracks real-time acknowledgement compliance.'
  },
  {
    id: 'term_control_obj',
    term: 'Control Objective (Policy Statement)',
    tableName: 'sn_compliance_control_objective',
    category: 'policy',
    shortDefinition: 'A re-usable template defining specific compliance requirements that must be enforced across targeted entities.',
    whatItDoesInInstance: 'Acts as the bridge between abstract Policies/Authority Citations and real-world Controls. When linked to an Entity Type (e.g. "Production Linux Servers"), ServiceNow automatically instantiates an active Control (`sn_compliance_control`) for every server in that Entity Type.',
    keyFields: ['name', 'category', 'description', 'enforcement_frequency', 'attestation_respondent'],
    exampleScenario: 'Control Objective: "Multi-Factor Authentication (MFA) must be enforced for all privileged admin access." Linking this to 100 Production CIs creates 100 individual Controls.'
  },
  {
    id: 'term_control',
    term: 'Control',
    tableName: 'sn_compliance_control',
    category: 'policy',
    shortDefinition: 'An active, instantiated compliance mechanism applied to a specific Entity (e.g., CI, Department, Application) to prevent or detect risks.',
    whatItDoesInInstance: 'Tracks the real-time compliance status (Compliant, Non-Compliant, In Attestation) for a specific asset or entity. If an automated indicator test fails, the Control status flips to "Non-Compliant" and automatically generates a GRC Issue (`sn_grc_issue`).',
    keyFields: ['name', 'status', 'entity', 'control_objective', 'owner', 'assigned_to'],
    exampleScenario: 'Control "MFA Enforced on Payment Gateway CI #809". When a SecOps vulnerability scanner detects MFA missing, this Control automatically switches to Non-Compliant.'
  },
  {
    id: 'term_auth_doc',
    term: 'Authority Document',
    tableName: 'sn_compliance_authority_document',
    category: 'policy',
    shortDefinition: 'An external regulatory framework, standard, or law imported into ServiceNow GRC.',
    whatItDoesInInstance: 'Serves as the master repository for external regulations like ISO 27001, NIST SP 800-53, SOC 2, HIPAA, GDPR, or PCI-DSS. It breaks down external mandates into individual Citations.',
    keyFields: ['name', 'source', 'type', 'publisher', 'effective_date'],
    exampleScenario: 'Importing the "NIST SP 800-53 Rev 5" Authority Document provides 1,000+ pre-formatted security citations.'
  },
  {
    id: 'term_citation',
    term: 'Citation',
    tableName: 'sn_compliance_citation',
    category: 'policy',
    shortDefinition: 'A specific section, clause, or paragraph within an Authority Document.',
    whatItDoesInInstance: 'Represents atomic regulatory rules (e.g., NIST AC-2: Account Management). Citations are mapped directly to internal Control Objectives to prove 100% regulatory coverage to external auditors.',
    keyFields: ['name', 'number', 'authority_document', 'section', 'text'],
    exampleScenario: 'Mapping Citation "ISO 27001 A.9.4.2 (Secure Log-on Procedures)" to your internal "Password Complexity Control Objective".'
  },
  {
    id: 'term_entity',
    term: 'Entity (Target)',
    tableName: 'sn_grc_entity',
    category: 'entity',
    shortDefinition: 'A specific object, asset, business unit, system, or vendor that is scoped for risk and compliance monitoring.',
    whatItDoesInInstance: 'Translates raw records (CMDB CIs, User Groups, Departments, Vendors) into GRC-scoped items. Every Risk and Control in ServiceNow is anchored to an Entity.',
    keyFields: ['name', 'table', 'document', 'owner', 'entity_type'],
    exampleScenario: 'Transforming CMDB record `cmdb_ci_server` "Prod-DB-Primary" into a GRC Entity allows auditors to assign specific controls and risk scores to that database.'
  },
  {
    id: 'term_entity_type',
    term: 'Entity Type',
    tableName: 'sn_grc_entity_type',
    category: 'entity',
    shortDefinition: 'A dynamic or static grouping rule that collects related Entities based on filter criteria.',
    whatItDoesInInstance: 'Automates scoping! When you add a new server to CMDB where `environment=production`, the Entity Type "All Production Servers" automatically includes it and immediately generates all required Controls and Risks for it.',
    keyFields: ['name', 'description', 'table', 'filter_condition'],
    exampleScenario: 'Entity Type "PCI-Scoped CIs" automatically queries all CIs where `pci_relevant=true`.'
  },
  {
    id: 'term_risk_stmt',
    term: 'Risk Statement',
    tableName: 'sn_risk_definition',
    category: 'risk',
    shortDefinition: 'A standardized risk scenario template describing a potential threat or exposure.',
    whatItDoesInInstance: 'Acts as the re-usable risk template (e.g., "Unauthorized Access to Sensitive Customer Data"). When linked to an Entity Type, ServiceNow automatically creates individual Risk records (`sn_risk_risk`) for each Entity.',
    keyFields: ['name', 'category', 'description', 'assessment_methodology'],
    exampleScenario: 'Risk Statement "Ransomware Vulnerability on Unpatched Systems" generates 50 Risk records across 50 server entities.'
  },
  {
    id: 'term_risk',
    term: 'Risk Record',
    tableName: 'sn_risk_risk',
    category: 'risk',
    shortDefinition: 'An active risk instance evaluated against a specific Entity.',
    whatItDoesInInstance: 'Calculates Inherent Risk (risk without controls) and Residual Risk (remaining risk after controls are applied). Tracks risk scores (Impact x Likelihood), risk responses (Mitigate, Accept, Avoid, Transfer), and risk tolerance thresholds.',
    keyFields: ['name', 'entity', 'risk_statement', 'inherent_score', 'residual_score', 'risk_response', 'state'],
    exampleScenario: 'Risk on Payment Gateway CI: Inherent Score = 25 (Critical). After applying MFA Control, Residual Score drops to 5 (Low).'
  },
  {
    id: 'term_risk_methodology',
    term: 'Risk Assessment Methodology (RAM)',
    tableName: 'sn_risk_advanced_methodology',
    category: 'risk',
    shortDefinition: 'A customizable framework that defines how risks are scored (Qualitative vs Quantitative).',
    whatItDoesInInstance: 'Defines risk matrix dimensions (5x5 Impact/Likelihood grid), financial ALE (Annualized Loss Expectancy) formulas, and automated risk scoring engines in Advanced Risk Management (RAM).',
    keyFields: ['name', 'assessment_type', 'matrix_dimensions', 'scoring_formula'],
    exampleScenario: 'Configuring a RAM that calculates Financial Risk Exposure ($ Loss = Single Loss Expectancy x Annual Rate of Occurrence).'
  },
  {
    id: 'term_vrm',
    term: 'Vendor Risk Assessment',
    tableName: 'sn_vrm_assessment',
    category: 'vrm',
    shortDefinition: 'A structured evaluation sent to third-party suppliers to assess security and compliance risks.',
    whatItDoesInInstance: 'Provides a secure external Vendor Portal where vendors complete SIG (Standardized Information Gathering) questionnaires and submit SOC2 evidence without needing internal ServiceNow licenses.',
    keyFields: ['vendor', 'assessment_template', 'risk_rating', 'state', 'due_date'],
    exampleScenario: 'Sending an annual Vendor Security Questionnaire to AWS or Salesforce to verify SOC2 Type II compliance.'
  },
  {
    id: 'term_bcm',
    term: 'Business Impact Analysis (BIA)',
    tableName: 'sn_bcm_bia',
    category: 'bcm',
    shortDefinition: 'An assessment that quantifies the financial and operational impact of business service disruptions.',
    whatItDoesInInstance: 'Defines Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) for critical business processes, linking them to CMDB CIs and BCM Disaster Recovery Plans.',
    keyFields: ['business_service', 'rto', 'rpo', 'financial_impact_per_hour', 'state'],
    exampleScenario: 'BIA determines that Core Payment Gateway downtime costs $50,000/hour, setting an emergency RTO of 15 minutes.'
  },
  {
    id: 'term_indicator',
    term: 'Indicator & Indicator Task',
    tableName: 'sn_compliance_indicator_task',
    category: 'audit',
    shortDefinition: 'Automated background queries or manual attestations that continuously verify control effectiveness.',
    whatItDoesInInstance: 'Replaces periodic manual audits with continuous automated monitoring! An automated script indicator queries ServiceNow tables (e.g. checking if backup logs ran successfully today) and updates control compliance automatically.',
    keyFields: ['name', 'control', 'method', 'script', 'execution_frequency', 'result'],
    exampleScenario: 'Every night at 12 AM, an indicator script checks if any user accounts have unassigned roles. If found, it marks the Control as Non-Compliant.'
  },
  {
    id: 'term_issue',
    term: 'GRC Issue & Remediation',
    tableName: 'sn_grc_issue',
    category: 'audit',
    shortDefinition: 'A documented gap, non-compliance event, or control failure requiring investigation and corrective action.',
    whatItDoesInInstance: 'Logs compliance defects discovered by automated indicators, SecOps vulnerability findings, or audit findings. Manages CAPA (Corrective and Preventive Action) workflows and tracks remediation SLAs.',
    keyFields: ['number', 'short_description', 'state', 'source', 'assigned_to', 'due_date'],
    exampleScenario: 'When a control fails, an Issue is created and assigned to the System Administrator with a 14-day remediation SLA.'
  },
  {
    id: 'term_audit_engagement',
    term: 'Audit Engagement & Test Plan',
    tableName: 'sn_audit_engagement',
    category: 'audit',
    shortDefinition: 'A structured audit project scoped to evaluate internal controls, risk management, or regulatory compliance.',
    whatItDoesInInstance: 'Organizes internal or external audits. Audit teams create Test Plans (`sn_audit_test_plan`), gather evidence, interview control owners, and publish official Audit Reports directly in ServiceNow.',
    keyFields: ['number', 'short_description', 'audit_type', 'state', 'lead_auditor', 'scope'],
    exampleScenario: 'Annual SOC 2 Type II Audit Engagement. Auditors generate evidence requests without asking IT teams via email, pulling verified audit logs automatically.'
  },
  {
    id: 'term_secops_link',
    term: 'SecOps VR/SIR Integration',
    tableName: 'sn_secops_vulnerability',
    category: 'secops',
    shortDefinition: 'The real-time link between Security Operations (Security Incident Response & Vulnerability Response) and IRM Controls.',
    whatItDoesInInstance: 'Connects technical security findings (e.g., Qualys or CrowdStrike vulnerability scans) directly to business risks and compliance controls. High-severity zero-day exploits automatically impact risk scores.',
    keyFields: ['cve_id', 'cvss_score', 'cmdb_ci', 'state', 'associated_risk_id'],
    exampleScenario: 'A Critical CVSS 9.8 vulnerability detected on a production database immediately raises its linked IRM Residual Risk score to "Critical".'
  }
];

// LIFECYCLE STAGE DATA
interface LifecycleStage {
  id: number;
  title: string;
  subtitle: string;
  primaryTable: string;
  roles: string[];
  processSummary: string;
  inputArtifacts: string[];
  outboundArtifacts: string[];
  glideScriptExample: string;
  slaKpi: string;
}

const HIGH_GRADE_LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 1,
    title: '1. Regulatory Ingestion & Governance Frameworks',
    subtitle: 'Authority Documents, Citations & Policy Definition',
    primaryTable: 'sn_compliance_authority_document / sn_compliance_policy',
    roles: ['sn_compliance.admin', 'ciso_governance_lead'],
    processSummary: 'Compliance officers import industry regulations (NIST, ISO, SOC2, HIPAA, PCI-DSS) into Authority Documents. These are parsed into Citations and mapped to organizational Policies (`sn_compliance_policy`) and reusable Control Objectives.',
    inputArtifacts: ['Regulatory Gazette PDFs', 'NIST SP 800-53 Rev 5 CSV', 'ISO 27001 Standard'],
    outboundArtifacts: ['sn_compliance_citation', 'sn_compliance_policy', 'sn_compliance_control_objective'],
    glideScriptExample: `// Sample Business Rule: Auto-map Citation to Control Objective
var grCitation = new GlideRecord('sn_compliance_citation');
grCitation.addQuery('authority_document.name', 'CONTAINS', 'NIST SP 800-53');
grCitation.query();
while (grCitation.next()) {
  var grObjective = new GlideRecord('sn_compliance_control_objective');
  grObjective.initialize();
  grObjective.name = "Enforce " + grCitation.name;
  grObjective.citation = grCitation.getUniqueValue();
  grObjective.insert();
}`,
    slaKpi: '100% Coverage of Mandated Regulatory Citations to Internal Control Objectives'
  },
  {
    id: 2,
    title: '2. Asset Discovery & Scoping Engine',
    subtitle: 'Entity Types & CMDB Binding',
    primaryTable: 'sn_grc_entity_type / sn_grc_entity',
    roles: ['sn_grc.admin', 'cmdb_asset_manager'],
    processSummary: 'Scoping translates technical infrastructure (servers, databases, vendors, business services) into GRC Entities. Entity Types use dynamic CMDB filter rules (e.g., `environment=production` AND `pci_scoped=true`) to continuously monitor new assets.',
    inputArtifacts: ['CMDB `cmdb_ci_server`', 'Business Services `cmdb_ci_service`', 'Vendor Registry'],
    outboundArtifacts: ['sn_grc_entity', 'sn_grc_m2m_entity_element'],
    glideScriptExample: `// Automatic Entity Generation Engine Trigger
var grEntityType = new GlideRecord('sn_grc_entity_type');
if (grEntityType.get('name', 'All PCI Scoped CIs')) {
  var entityGenerator = new sn_grc.EntityGenerator();
  entityGenerator.generateEntitiesForType(grEntityType.getUniqueValue());
}`,
    slaKpi: '< 5 Minutes Time-To-Scope when new CIs are added to CMDB'
  },
  {
    id: 3,
    title: '3. Advanced Risk Identification & Assessment (RAM)',
    subtitle: 'Qualitative & Quantitative ALE Financial Scoring',
    primaryTable: 'sn_risk_risk / sn_risk_advanced_methodology',
    roles: ['sn_risk.manager', 'cro_risk_committee'],
    processSummary: 'Risk Statements describe potential threat scenarios. Linked to Entities, they generate active Risk records. Advanced Risk Management (RAM) calculates Inherent Risk, applies Control Effectiveness multipliers, and computes Residual Financial Loss Expectancy (ALE = SLE x ARO).',
    inputArtifacts: ['Threat Intelligence Feeds', 'Inherent Impact Matrix', 'Risk Appetite Thresholds'],
    outboundArtifacts: ['sn_risk_risk (Residual Score)', 'Risk Heatmap Coordinates', 'Financial Risk Exposure ($)'],
    glideScriptExample: `// RAM Quantitative Scoring Formula Engine
var sle = current.single_loss_expectancy; // e.g. $100,000
var aro = current.annualized_rate_occurrence; // e.g. 2.5 times/yr
var controlMitigationPct = current.control_effectiveness_factor; // e.g. 0.80 (80% effective)

current.inherent_ale = sle * aro; // $250,000
current.residual_ale = current.inherent_ale * (1 - controlMitigationPct); // $50,000
current.update();`,
    slaKpi: 'Annual Risk Assessments completed for 100% Tier-1 Enterprise Assets'
  },
  {
    id: 4,
    title: '4. Control Instantiation & Continuous Automated Monitoring',
    subtitle: 'Automated Script Indicators & Real-Time Telemetry',
    primaryTable: 'sn_compliance_control / sn_compliance_indicator_task',
    roles: ['sn_compliance.user', 'secops_automation_lead'],
    processSummary: 'When a Control Objective is bound to an Entity Type, ServiceNow auto-creates active Control records. Automated Script Indicators run background queries on system logs, patch status, and IAM roles to continuously test controls without manual auditor intervention.',
    inputArtifacts: ['Syslog Tables', 'IAM Assignment Logs', 'Qualys API Scans'],
    outboundArtifacts: ['sn_compliance_indicator_result', 'Control Compliance Status (Compliant/Non-Compliant)'],
    glideScriptExample: `// Automated Indicator Script Execution
var result = 'passed';
var grLogs = new GlideRecord('syslog');
grLogs.addQuery('level', 'ERROR');
grLogs.addQuery('sys_created_on', '>=', gs.daysAgo(1));
grLogs.query();
if (grLogs.getRowCount() > 500) {
  result = 'failed';
  current.control.status = 'non_compliant';
  current.control.update();
}
current.result = result;`,
    slaKpi: 'Continuous Real-Time Monitoring coverage on > 85% of Technical Controls'
  },
  {
    id: 5,
    title: '5. VRM, Exception Handling & CAPA Issue Remediation',
    subtitle: 'Third-Party Risk, Vendor Portals & SLA Escalations',
    primaryTable: 'sn_grc_issue / sn_vrm_vendor / sn_grc_remediation',
    roles: ['sn_vrm.evaluator', 'remediation_owner', 'vendor_manager'],
    processSummary: 'When an indicator fails, a SecOps scan flags a vulnerability, or a Vendor SIG questionnaire exposes a risk, ServiceNow logs a GRC Issue. CAPA (Corrective & Preventive Action) workflows assign remediation tasks with strict SLA countdowns.',
    inputArtifacts: ['Failed Indicator Task', 'SecOps CVE Scan', 'Vendor SIG Assessment Gap'],
    outboundArtifacts: ['sn_grc_issue', 'sn_grc_remediation_task', 'Policy Exception Request'],
    glideScriptExample: `// Auto-create GRC Issue on Control Failure
if (current.status.changesTo('non_compliant')) {
  var grIssue = new GlideRecord('sn_grc_issue');
  grIssue.initialize();
  grIssue.short_description = 'Control Failure: ' + current.name;
  grIssue.assigned_to = current.owner;
  grIssue.priority = 1; // High Priority
  grIssue.due_date = gs.daysAgoStart(-14); // 14-Day Remediation SLA
  grIssue.insert();
}`,
    slaKpi: 'Zero Critical GRC Issues breached beyond 30-day Remediation SLA'
  },
  {
    id: 6,
    title: '6. Audit Fieldwork, Cryptographic Evidence & Executive Reporting',
    subtitle: 'Audit Engagements, Test Plans & Board Heatmaps',
    primaryTable: 'sn_audit_engagement / sn_audit_test_plan / sn_audit_finding',
    roles: ['sn_audit.auditor', 'internal_audit_director', 'board_audit_committee'],
    processSummary: 'Internal and external auditors launch Audit Engagements. Instead of requesting evidence over email, ServiceNow Audit Management automatically attaches immutable indicator results and policy history directly to Audit Test Plans, generating instant Audit Reports.',
    inputArtifacts: ['Audit Scope Document', 'Indicator Proof Artifacts', 'Control Attestation Logs'],
    outboundArtifacts: ['sn_audit_finding', 'Audit Opinion Report', 'CISO Board Executive Dashboard'],
    glideScriptExample: `// Auto-attach Verified Evidence to Audit Test Plan
var grEvidence = new GlideRecord('sn_audit_evidence');
grEvidence.initialize();
grEvidence.test_plan = current.sys_id;
grEvidence.source_record = current.control.indicator_result;
grEvidence.verification_status = 'verified_authentic';
grEvidence.insert();`,
    slaKpi: '80% Reduction in Manual Audit Evidence Collection Hours'
  }
];

// SUB-MODULE MATRIX DATA
interface SubModuleItem {
  id: string;
  title: string;
  acronym: string;
  scopeName: string;
  colorTheme: string;
  description: string;
  keyTables: string[];
  primaryRoles: string[];
  keyCapabilities: string[];
  integrationPoints: string[];
}

const IRM_SUB_MODULES: SubModuleItem[] = [
  {
    id: 'policy_compliance',
    title: 'Policy & Compliance Management',
    acronym: 'PCM',
    scopeName: 'sn_compliance',
    colorTheme: 'indigo',
    description: 'Establishes enterprise governance, translates regulatory frameworks into actionable policies, and automates control compliance monitoring.',
    keyTables: ['sn_compliance_policy', 'sn_compliance_control_objective', 'sn_compliance_control', 'sn_compliance_indicator_task', 'sn_compliance_citation'],
    primaryRoles: ['sn_compliance.admin', 'sn_compliance.developer', 'ciso_governance_lead'],
    keyCapabilities: ['Authority Document parsing (NIST/ISO/SOC2)', 'Policy Acknowledgement campaigns', 'Automated Script Indicator execution', 'Control Attestation workflows'],
    integrationPoints: ['CMDB CIs', 'ServiceNow Knowledge Base', 'Microsoft Teams / Email notifications']
  },
  {
    id: 'advanced_risk',
    title: 'Advanced Risk Management & RAM',
    acronym: 'ARM',
    scopeName: 'sn_risk_advanced',
    colorTheme: 'amber',
    description: 'Delivers qualitative heatmaps and quantitative financial risk modeling (ALE/SLE), tracking risk appetite thresholds across organizational hierarchies.',
    keyTables: ['sn_risk_risk', 'sn_risk_definition', 'sn_risk_advanced_methodology', 'sn_risk_kri', 'sn_risk_loss_event'],
    primaryRoles: ['sn_risk.manager', 'cro_risk_committee', 'risk_assessor'],
    keyCapabilities: ['5x5 & 3x3 Dynamic Risk Heatmaps', 'Quantitative Annual Loss Expectancy ($ Loss)', 'Key Risk Indicator (KRI) threshold alerts', 'Operational Loss Event tracking'],
    integrationPoints: ['Financial ERP Systems', 'Executive Performance Dashboards', 'CMDB Business Services']
  },
  {
    id: 'vendor_risk',
    title: 'Vendor & Third-Party Risk Management',
    acronym: 'VRM',
    scopeName: 'sn_vrm',
    colorTheme: 'rose',
    description: 'Evaluates third-party suppliers, manages vendor security questionnaires (SIG/CAIQ), and tracks fourth-party supply chain vulnerabilities.',
    keyTables: ['sn_vrm_vendor', 'sn_vrm_assessment', 'sn_vrm_questionnaire', 'sn_vrm_issue', 'sn_vrm_tiering'],
    primaryRoles: ['sn_vrm.evaluator', 'vendor_manager', 'third_party_assessor'],
    keyCapabilities: ['External Vendor Assessment Portal', 'Automated SIG Lite/Full Questionnaires', 'Vendor Tiering Engine (Tier 1 Critical to Tier 4 Low)', 'BitSight & SecurityScorecard Integration'],
    integrationPoints: ['Procurement / SAP', 'External Vendor Portal', 'Security Rating APIs (BitSight)']
  },
  {
    id: 'operational_resilience',
    title: 'Operational Resilience & BCM',
    acronym: 'ORM/BCM',
    scopeName: 'sn_bcm',
    colorTheme: 'emerald',
    description: 'Ensures business continuity by calculating RTO/RPO limits, conducting Business Impact Analyses (BIA), and testing disaster recovery plans.',
    keyTables: ['sn_bcm_bia', 'sn_bcm_plan', 'sn_bcm_exercise', 'sn_bcm_event', 'sn_bcm_dependency'],
    primaryRoles: ['sn_bcm.admin', 'business_continuity_manager', 'crisis_director'],
    keyCapabilities: ['Business Impact Analysis (BIA) scoring', 'RTO (Recovery Time) & RPO calculations', 'Disaster Recovery Simulation Exercises', 'Critical Business Service Dependency Mapping'],
    integrationPoints: ['IT Service Management (ITSM)', 'CMDB Business Maps', 'Notification & Paging Systems']
  },
  {
    id: 'audit_management',
    title: 'Audit Management & Engagement',
    acronym: 'AM',
    scopeName: 'sn_audit',
    colorTheme: 'purple',
    description: 'Streamlines internal and external audits, manages the audit universe, auto-gathers cryptographic evidence, and tracks audit finding responses.',
    keyTables: ['sn_audit_engagement', 'sn_audit_test_plan', 'sn_audit_finding', 'sn_audit_observation', 'sn_audit_evidence'],
    primaryRoles: ['sn_audit.auditor', 'internal_audit_director', 'audit_committee_member'],
    keyCapabilities: ['Risk-Based Audit Universe planning', 'Automated Evidence Collection', 'Audit Observation & Finding CAPA workflows', 'Audit Opinion & Board Reporting'],
    integrationPoints: ['All GRC Tables', 'Cryptographic Log Vaults', 'Executive PDF Report Engine']
  },
  {
    id: 'secops_integration',
    title: 'SecOps & Vulnerability Integration',
    acronym: 'SecOps-IRM',
    scopeName: 'sn_secops',
    colorTheme: 'cyan',
    description: 'Connects real-time security events (Vulnerability Response & Security Incident Response) directly to compliance controls and risk scores.',
    keyTables: ['sn_secops_vulnerability', 'sn_vul_entry', 'sn_si_incident', 'sn_secops_risk_mapping'],
    primaryRoles: ['sn_secops.admin', 'soc_analyst', 'vulnerability_manager'],
    keyCapabilities: ['Zero-Day CVE Vulnerability to Control mapping', 'Real-time CVSS v3.1 score ingestion', 'Automated Control non-compliance triggers', 'Security Incident Residual Risk escalation'],
    integrationPoints: ['Qualys', 'Tenable', 'CrowdStrike', 'Microsoft Defender', 'Splunk SIEM']
  }
];

export function IrmGlossaryAndArchitecture() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'full_lifecycle' | 'sub_modules' | 'event_simulation' | 'policy_guide' | 'glossary'>('architecture');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Lifecycle Explorer State
  const [selectedStageId, setSelectedStageId] = useState<number>(1);
  const [stageDetailView, setStageDetailView] = useState<'overview' | 'tables' | 'script' | 'kpi'>('overview');

  // Event Simulator State
  const [simStep, setSimStep] = useState<number>(1);
  const [simIsRunning, setSimIsRunning] = useState<boolean>(false);

  // Policy Builder Simulator State
  const [simPolicyName, setSimPolicyName] = useState('Enterprise Data Privacy & Security Policy');
  const [simCategory, setSimCategory] = useState('Information Security');
  const [simControlObjective, setSimControlObjective] = useState('Enforce TLS 1.3 Encryption & MFA for All External Endpoints');
  const [simEntityType, setSimEntityType] = useState('Payment Gateway & Financial CIs');
  const [simPolicyState, setSimPolicyState] = useState<'draft' | 'review' | 'published' | 'retired'>('draft');

  // Filter terms
  const filteredTerms = IRM_TERMINOLOGY_DATA.filter(term => {
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;
    const matchesSearch =
      term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.shortDefinition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (term.tableName && term.tableName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (term.acronym && term.acronym.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const selectedStage = HIGH_GRADE_LIFECYCLE_STAGES.find(s => s.id === selectedStageId) || HIGH_GRADE_LIFECYCLE_STAGES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200 shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <span>ServiceNow Enterprise IRM Lifecycle & Architecture Center</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              High-grade GRC workflows, all sub-modules matrix, policy definition guide, and interactive incident simulator
            </p>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex flex-wrap items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs gap-1">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-1.5 rounded font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'architecture'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('full_lifecycle')}
            className={`px-3 py-1.5 rounded font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'full_lifecycle'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>High-Grade Lifecycle</span>
          </button>

          <button
            onClick={() => setActiveTab('sub_modules')}
            className={`px-3 py-1.5 rounded font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'sub_modules'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Sub-Modules</span>
          </button>

          <button
            onClick={() => setActiveTab('event_simulation')}
            className={`px-3 py-1.5 rounded font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'event_simulation'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Incident Cascade</span>
          </button>

          <button
            onClick={() => setActiveTab('policy_guide')}
            className={`px-3 py-1.5 rounded font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'policy_guide'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Policy Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('glossary')}
            className={`px-3 py-1.5 rounded font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'glossary'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Book className="w-3.5 h-3.5" />
            <span>Glossary</span>
          </button>
        </div>
      </div>

      {/* TAB 1: OVERVIEW & CORE INSTANCE MECHANICS */}
      {activeTab === 'architecture' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Shield className="w-5 h-5 text-indigo-600" />
              <span>What Integrated Risk Management (IRM / GRC) Actually Does in a ServiceNow Instance</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              In a ServiceNow instance, <strong>Integrated Risk Management (IRM)</strong> (formerly GRC) is not just a passive document repository. It is a <strong>real-time, data-driven automation engine</strong> built directly on top of the ServiceNow CMDB and enterprise record tables. It connects high-level regulatory mandates (NIST, ISO, SOC2, HIPAA) down to operational IT assets, automated code checks, and security incidents.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 space-y-2">
                <div className="flex items-center space-x-2 text-indigo-700 font-bold text-xs">
                  <FileText className="w-4 h-4" />
                  <span>1. Policy & Governance</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Defines organizational directives, maps external citations (ISO/NIST), and creates reusable Control Objectives.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-amber-100 bg-amber-50/50 space-y-2">
                <div className="flex items-center space-x-2 text-amber-800 font-bold text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>2. Risk Management</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Calculates Inherent & Residual Risk across Entity CIs using qualitative matrices or quantitative ALE financial formulas.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/50 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>3. Compliance & Indicators</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Runs scheduled background indicator tasks (`sn_compliance_indicator_task`) to continuously test control compliance.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rose-100 bg-rose-50/50 space-y-2">
                <div className="flex items-center space-x-2 text-rose-800 font-bold text-xs">
                  <Zap className="w-4 h-4 text-rose-600" />
                  <span>4. Issue & SecOps Action</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Auto-generates GRC Issues (`sn_grc_issue`) when controls fail or SecOps vulnerability scans breach SLA thresholds.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Core Workflow Architecture Diagram */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                  <GitBranch className="w-4 h-4 text-indigo-600" />
                  <span>ServiceNow IRM Table Relationship & Execution Architecture</span>
                </h4>
                <p className="text-xs text-slate-500">How records flow seamlessly from Regulation to Enforcement</p>
              </div>
              <span className="text-[11px] font-mono text-indigo-600 font-bold bg-indigo-50 px-2.5 py-1 rounded border border-indigo-200">
                sn_grc + sn_compliance + sn_risk
              </span>
            </div>

            {/* Architecture Node Map */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Regulation Source</span>
                    <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">sn_compliance_authority_document</span>
                  </div>
                  <div className="font-bold text-xs text-slate-900">Authority Document & Citations</div>
                  <p className="text-[11px] text-slate-600">e.g., NIST SP 800-53 AC-2 (Account Management)</p>
                </div>

                <div className="p-4 rounded-xl border-2 border-indigo-200 bg-indigo-50/60 space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">Reusable Template</span>
                    <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border border-indigo-200 text-indigo-800">sn_compliance_control_objective</span>
                  </div>
                  <div className="font-bold text-xs text-indigo-950">Control Objective (Policy Statement)</div>
                  <p className="text-[11px] text-indigo-900/80">e.g., &quot;MFA Enforced for All Privileged System Users&quot;</p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Scoping Engine</span>
                    <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">sn_grc_entity_type</span>
                  </div>
                  <div className="font-bold text-xs text-slate-900">Entity Type & Entities</div>
                  <p className="text-[11px] text-slate-600">Dynamic Filter: All Production Servers & Payment CIs</p>
                </div>
              </div>

              <div className="flex items-center justify-center py-1">
                <div className="flex items-center space-x-2 text-indigo-600 font-bold text-xs bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-200 shadow-sm">
                  <span>Automatic ServiceNow Instantiation Engine</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border-2 border-emerald-300 bg-emerald-50/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Instantiated Instance Record</span>
                    <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-300 text-emerald-900">sn_compliance_control</span>
                  </div>
                  <div className="font-bold text-xs text-emerald-950">Active Control Record</div>
                  <p className="text-[11px] text-emerald-900">MFA Control on Payment Gateway CI #809 (Status: Compliant)</p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Continuous Testing</span>
                    <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">sn_compliance_indicator_task</span>
                  </div>
                  <div className="font-bold text-xs text-slate-900">Automated Indicator Task</div>
                  <p className="text-[11px] text-slate-600">Nightly GlideRecord script queries system login logs</p>
                </div>

                <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700">Remediation Task</span>
                    <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border border-rose-200 text-rose-800">sn_grc_issue</span>
                  </div>
                  <div className="font-bold text-xs text-rose-950">GRC Issue & CAPA</div>
                  <p className="text-[11px] text-rose-900/80">Auto-generated when Control flips to Non-Compliant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HIGH-GRADE ENTERPRISE IRM LIFECYCLE PIPELINE */}
      {activeTab === 'full_lifecycle' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <GitBranch className="w-5 h-5 text-indigo-600" />
                  <span>The High-Grade 6-Phase ServiceNow Enterprise IRM Lifecycle</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Click any stage in the pipeline below to inspect exact roles, tables, GlideRecord scripts, and SLA metrics</p>
              </div>
              <span className="text-xs font-mono font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded border border-indigo-200">
                End-to-End Enterprise Standard
              </span>
            </div>

            {/* Stage Selector Pipeline Bar */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-2 pt-2">
              {HIGH_GRADE_LIFECYCLE_STAGES.map(stg => (
                <button
                  key={stg.id}
                  onClick={() => setSelectedStageId(stg.id)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    selectedStageId === stg.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-300'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">Stage {stg.id}</div>
                  <div className="text-xs font-bold truncate mt-0.5">{stg.title.split('.')[1]?.trim()}</div>
                  <div className="text-[9px] font-mono truncate opacity-70 mt-1">{stg.primaryTable.split('/')[0]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Stage Detail Inspector */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-4 gap-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-indigo-100 text-indigo-800">
                    Phase {selectedStage.id} of 6
                  </span>
                  <h4 className="font-bold text-slate-900 text-base">{selectedStage.title}</h4>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{selectedStage.subtitle}</p>
              </div>

              {/* View Switcher Tabs */}
              <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs shrink-0">
                <button
                  onClick={() => setStageDetailView('overview')}
                  className={`px-3 py-1 rounded font-bold transition-all ${
                    stageDetailView === 'overview' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Overview & Roles
                </button>
                <button
                  onClick={() => setStageDetailView('tables')}
                  className={`px-3 py-1 rounded font-bold transition-all ${
                    stageDetailView === 'tables' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Tables & Artifacts
                </button>
                <button
                  onClick={() => setStageDetailView('script')}
                  className={`px-3 py-1 rounded font-bold transition-all ${
                    stageDetailView === 'script' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  GlideRecord Script
                </button>
                <button
                  onClick={() => setStageDetailView('kpi')}
                  className={`px-3 py-1 rounded font-bold transition-all ${
                    stageDetailView === 'kpi' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  SLA & Metrics
                </button>
              </div>
            </div>

            {/* Detail View 1: Overview & Roles */}
            {stageDetailView === 'overview' && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
                    <Info className="w-4 h-4 text-indigo-600" />
                    <span>Business Process Description</span>
                  </span>
                  <p className="text-slate-700 leading-relaxed">{selectedStage.processSummary}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 space-y-2">
                    <span className="font-bold text-indigo-900 text-xs flex items-center space-x-1.5">
                      <Users className="w-4 h-4 text-indigo-600" />
                      <span>Primary ServiceNow Roles Required</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedStage.roles.map(role => (
                        <span key={role} className="px-2 py-1 rounded bg-white border border-indigo-200 font-mono text-[11px] text-indigo-800 font-bold">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/50 space-y-2">
                    <span className="font-bold text-emerald-900 text-xs flex items-center space-x-1.5">
                      <Database className="w-4 h-4 text-emerald-600" />
                      <span>Primary Instance Schema Table</span>
                    </span>
                    <code className="block bg-white p-2 rounded border border-emerald-200 font-mono text-[11px] text-emerald-900 font-bold">
                      {selectedStage.primaryTable}
                    </code>
                  </div>
                </div>
              </div>
            )}

            {/* Detail View 2: Tables & Artifacts */}
            {stageDetailView === 'tables' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <span className="font-bold text-slate-900 text-xs flex items-center space-x-1 text-amber-700">
                    <ArrowRight className="w-4 h-4" />
                    <span>Inbound Data / Trigger Artifacts</span>
                  </span>
                  <ul className="space-y-1.5 pt-1">
                    {selectedStage.inputArtifacts.map(art => (
                      <li key={art} className="flex items-center space-x-2 text-slate-700">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{art}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <span className="font-bold text-slate-900 text-xs flex items-center space-x-1 text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Outbound Generated Artifacts & Records</span>
                  </span>
                  <ul className="space-y-1.5 pt-1">
                    {selectedStage.outboundArtifacts.map(art => (
                      <li key={art} className="flex items-center space-x-2 text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{art}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Detail View 3: GlideRecord Code Example */}
            {stageDetailView === 'script' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span className="flex items-center space-x-1.5">
                    <Code className="w-4 h-4 text-indigo-600" />
                    <span>Server-Side GlideRecord Script / Business Rule Execution</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">ServiceNow Server JS</span>
                </div>
                <pre className="bg-slate-900 text-indigo-200 p-4 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800">
                  <code>{selectedStage.glideScriptExample}</code>
                </pre>
              </div>
            )}

            {/* Detail View 4: SLA & Metrics */}
            {stageDetailView === 'kpi' && (
              <div className="p-5 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-2 text-xs">
                <span className="font-bold text-indigo-900 text-sm flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  <span>Target SLA & Key Performance Indicator (KPI)</span>
                </span>
                <p className="text-slate-800 font-semibold text-xs leading-relaxed">
                  {selectedStage.slaKpi}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: ALL IRM SUB-MODULES MATRIX */}
      {activeTab === 'sub_modules' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              <span>ServiceNow IRM Sub-Module Matrix & Architecture Hub</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              ServiceNow Integrated Risk Management is composed of 6 tightly coupled sub-modules that share a unified CMDB and Entity baseline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {IRM_SUB_MODULES.map(mod => (
              <div
                key={mod.id}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 hover:border-indigo-300 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                          {mod.acronym}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm">{mod.title}</h4>
                      </div>
                      <code className="text-[10px] font-mono text-slate-500 mt-1 block">Scope: {mod.scopeName}</code>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {mod.description}
                  </p>

                  <div className="space-y-2 pt-1 text-xs">
                    <div>
                      <span className="font-bold text-slate-900 text-[11px] block mb-1">Key Tables:</span>
                      <div className="flex flex-wrap gap-1">
                        {mod.keyTables.map(tbl => (
                          <span key={tbl} className="text-[10px] font-mono bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-700">
                            {tbl}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900 text-[11px] block mb-1">Core Capabilities:</span>
                      <ul className="space-y-1">
                        {mod.keyCapabilities.map(cap => (
                          <li key={cap} className="flex items-center space-x-1.5 text-[11px] text-slate-600">
                            <Check className="w-3 h-3 text-indigo-600 shrink-0" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mt-4 text-[11px]">
                  <span className="font-bold text-slate-700 block mb-0.5">Integration Surface:</span>
                  <p className="text-slate-500">{mod.integrationPoints.join(' • ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: INTERACTIVE INCIDENT CASCADE SIMULATOR */}
      {activeTab === 'event_simulation' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-amber-600" />
                  <span>Real-Time IRM Cross-Module Threat Event Cascade Simulator</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Simulate how a single zero-day vulnerability cascades across all 6 IRM sub-modules automatically</p>
              </div>
              <button
                onClick={() => {
                  setSimIsRunning(true);
                  if (simStep >= 6) setSimStep(1);
                  else setSimStep(prev => prev + 1);
                }}
                className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-lg shadow-sm hover:bg-indigo-700 flex items-center space-x-2 transition-all"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span>{simStep === 6 ? 'Restart Cascade' : 'Advance Threat Step (' + simStep + '/6)'}</span>
              </button>
            </div>

            {/* Cascade Steps */}
            <div className="space-y-3">
              {[
                {
                  step: 1,
                  subModule: 'SecOps & Vulnerability Response',
                  event: 'Qualys Scan detects CVE-2026-9912 (CVSS 9.8 Critical Zero-Day API Exploit) on Payment Gateway CI #809.',
                  instanceAction: 'Record inserted into `sn_secops_vulnerability`. State set to "Open / Unpatched".'
                },
                {
                  step: 2,
                  subModule: 'Vendor Risk Management (VRM)',
                  event: 'Payment Gateway is hosted by Third-Party Vendor "FinPay Global Services".',
                  instanceAction: 'VRM Engine (`sn_vrm_vendor`) updates Vendor Security Health Score from "Low Risk" to "Critical Threat".'
                },
                {
                  step: 3,
                  subModule: 'Entity Engine Scoping',
                  event: 'Payment Gateway CI is linked to Entity Type "Tier-1 Production Financial Systems".',
                  instanceAction: 'ServiceNow Entity Engine identifies 18 dependent CMDB CIs and triggers recalculation on all linked Controls.'
                },
                {
                  step: 4,
                  subModule: 'Advanced Risk Management (RAM)',
                  event: 'Risk Statement "Unauthorized Financial Data Exfiltration" recalculated.',
                  instanceAction: 'RAM Engine updates Residual Financial Loss Exposure from $120,000 to $3,200,000 ALE ($ Loss).'
                },
                {
                  step: 5,
                  subModule: 'Policy & Compliance Controls',
                  event: 'Control "API Signature & Encryption Enforced on Endpoint #809" tested by automated indicator.',
                  instanceAction: 'Control status flips to "NON-COMPLIANT". Audit trail logs timestamped exception event.'
                },
                {
                  step: 6,
                  subModule: 'Audit & Remediation (CAPA)',
                  event: 'Automated GRC Issue created and routed to SecOps Lead with Emergency 24-Hour Remediation SLA.',
                  instanceAction: 'Record inserted in `sn_grc_issue`. Real-time alert dispatched to CISO Board Dashboard.'
                }
              ].map(st => (
                <div
                  key={st.step}
                  className={`p-4 rounded-xl border transition-all ${
                    st.step <= simStep
                      ? 'bg-white border-indigo-300 shadow-sm ring-1 ring-indigo-200'
                      : 'bg-slate-50 border-slate-200 opacity-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-7 h-7 rounded-full font-bold text-xs flex items-center justify-center ${
                        st.step <= simStep ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {st.step}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">{st.subModule}</span>
                        <h5 className="font-bold text-slate-900 text-xs mt-0.5">{st.event}</h5>
                      </div>
                    </div>
                    {st.step <= simStep && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Triggered in Instance
                      </span>
                    )}
                  </div>

                  {st.step <= simStep && (
                    <div className="mt-3 bg-slate-900 text-emerald-400 p-2.5 rounded font-mono text-[11px] border border-slate-800">
                      <span className="text-slate-400">GlideRecord Action:</span> {st.instanceAction}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: HOW A POLICY IS DEFINED IN SERVICENOW */}
      {activeTab === 'policy_guide' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  <span>How a Policy is Defined & Managed in a ServiceNow Instance</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">The complete lifecycle from draft governance to employee acknowledgement</p>
              </div>
              <span className="text-xs font-mono font-bold bg-indigo-100 text-indigo-800 px-3 py-1 rounded">
                Table: sn_compliance_policy
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">1</div>
                <h4 className="font-bold text-slate-900 text-xs">Define Policy Metadata</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  In <code>sn_compliance_policy</code>, specify the Policy Name, Policy Statement text, Owner, Approvers, and Review Frequency (e.g. Annual).
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">2</div>
                <h4 className="font-bold text-slate-900 text-xs">Attach Control Objectives</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Link reusable Control Objectives (<code>sn_compliance_control_objective</code>). A Policy contains 1 or many objectives specifying exact requirements.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">3</div>
                <h4 className="font-bold text-slate-900 text-xs">Map to Citations & Scope</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Map the objectives to external Citations (NIST, ISO) and assign to an Entity Type. ServiceNow automatically instantiates Controls across target assets.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">4</div>
                <h4 className="font-bold text-slate-900 text-xs">Publish & Acknowledgements</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Once approved by CISO/Governance, set state to Published. Generate Policy Acknowledgement tasks (<code>sn_compliance_policy_ack</code>) for staff.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Policy Lifecycle State Machine Transitions</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono pt-2">
                <div className="bg-white border border-slate-300 px-3 py-1.5 rounded text-slate-700 font-bold shadow-sm">
                  1. Draft
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <div className="bg-amber-50 border border-amber-300 px-3 py-1.5 rounded text-amber-900 font-bold shadow-sm">
                  2. In Review
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <div className="bg-blue-50 border border-blue-300 px-3 py-1.5 rounded text-blue-900 font-bold shadow-sm">
                  3. Awaiting Approval
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <div className="bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded text-emerald-900 font-bold shadow-sm">
                  4. Published
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <div className="bg-slate-200 border border-slate-300 px-3 py-1.5 rounded text-slate-600 font-bold">
                  5. Retired
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-amber-600" />
                  <span>Interactive ServiceNow Policy Definition Simulator</span>
                </h4>
                <p className="text-xs text-slate-500">Build a Policy and see how ServiceNow instantiates downstream controls in real-time</p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                Live Instance Simulation
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-4 text-xs font-sans">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Policy Name (sn_compliance_policy.name)</label>
                  <input
                    type="text"
                    value={simPolicyName}
                    onChange={e => setSimPolicyName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-900 focus:outline-none focus:border-indigo-500 font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={simCategory}
                    onChange={e => setSimCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-900 focus:outline-none focus:border-indigo-500 font-semibold"
                  >
                    <option value="Information Security">Information Security</option>
                    <option value="Data Privacy & Protection">Data Privacy & Protection</option>
                    <option value="Financial Risk & Compliance">Financial Risk & Compliance</option>
                    <option value="Vendor Risk Management">Vendor Risk Management</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Control Objective Title</label>
                  <input
                    type="text"
                    value={simControlObjective}
                    onChange={e => setSimControlObjective(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Target Entity Type Scoping</label>
                  <select
                    value={simEntityType}
                    onChange={e => setSimEntityType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-900 focus:outline-none focus:border-indigo-500 font-semibold"
                  >
                    <option value="Payment Gateway & Financial CIs">Payment Gateway & Financial CIs (12 Entities)</option>
                    <option value="All Production Linux Databases">All Production Linux Databases (48 Entities)</option>
                    <option value="Customer Data Repositories">Customer Data Repositories (18 Entities)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Workflow Lifecycle State</label>
                  <div className="flex space-x-2">
                    {(['draft', 'review', 'published'] as const).map(state => (
                      <button
                        key={state}
                        onClick={() => setSimPolicyState(state)}
                        className={`flex-1 py-1.5 rounded font-bold uppercase tracking-wider text-[10px] border transition-colors ${
                          simPolicyState === state
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                            : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {state}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-900 text-slate-100 rounded-xl p-5 font-mono text-xs space-y-3 border border-slate-800 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-amber-400 font-bold flex items-center space-x-1">
                    <Database className="w-3.5 h-3.5" />
                    <span>Instance Record Representation</span>
                  </span>
                  <span className="text-[10px] text-indigo-300">sys_id: pol_8902148a</span>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  <div><span className="text-slate-400">table:</span> <span className="text-emerald-400">sn_compliance_policy</span></div>
                  <div><span className="text-slate-400">name:</span> <span className="text-amber-300">&quot;{simPolicyName}&quot;</span></div>
                  <div><span className="text-slate-400">category:</span> <span className="text-slate-200">&quot;{simCategory}&quot;</span></div>
                  <div><span className="text-slate-400">state:</span> <span className="text-indigo-400 font-bold uppercase">&quot;{simPolicyState}&quot;</span></div>
                  <div><span className="text-slate-400">valid_from:</span> <span className="text-slate-300">2026-08-01</span></div>
                </div>

                <div className="pt-2 border-t border-slate-800 space-y-1.5">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Downstream Generated Records:</div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800 space-y-1 text-[10px]">
                    <div className="text-indigo-300">└─ sn_compliance_control_objective: &quot;{simControlObjective}&quot;</div>
                    <div className="text-slate-400 pl-3">└─ sn_grc_entity_type: &quot;{simEntityType}&quot;</div>
                    <div className="text-emerald-400 pl-6 font-bold">
                      └─&gt; Auto-generated Controls: {simPolicyState === 'published' ? 'Active & Monitoring' : 'Pending Publication'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: TERMINOLOGY & GLOSSARY LIBRARY */}
      {activeTab === 'glossary' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search term, table name (sn_compliance...), keyword..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs w-full sm:w-auto">
                {[
                  { id: 'all', label: 'All Terms' },
                  { id: 'policy', label: 'Policy & Compliance' },
                  { id: 'risk', label: 'Risk Management' },
                  { id: 'vrm', label: 'Vendor Risk' },
                  { id: 'bcm', label: 'Resilience/BCM' },
                  { id: 'entity', label: 'Scoping & Entities' },
                  { id: 'audit', label: 'Audit & Indicators' },
                  { id: 'secops', label: 'SecOps Links' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                      selectedCategory === cat.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTerms.map(item => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3 hover:border-indigo-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                      <span>{item.term}</span>
                      {item.acronym && (
                        <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-200">
                          {item.acronym}
                        </span>
                      )}
                    </h4>
                    {item.tableName && (
                      <code className="text-[10px] font-mono text-indigo-600 bg-indigo-50/60 px-1.5 py-0.5 rounded mt-1 inline-block border border-indigo-100">
                        {item.tableName}
                      </code>
                    )}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                    {item.category}
                  </span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {item.shortDefinition}
                </p>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5 text-xs">
                  <div className="font-bold text-slate-900 text-[11px] flex items-center space-x-1 text-indigo-700">
                    <Workflow className="w-3.5 h-3.5" />
                    <span>What it does in a ServiceNow Instance:</span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    {item.whatItDoesInInstance}
                  </p>
                </div>

                <div className="bg-indigo-50/50 p-3 rounded-lg border border-indigo-100 text-xs">
                  <span className="font-bold text-indigo-900 text-[10px] uppercase tracking-wider block mb-0.5">Real World Scenario:</span>
                  <p className="text-slate-700 text-[11px] italic">&quot;{item.exampleScenario}&quot;</p>
                </div>
              </div>
            ))}
          </div>

          {filteredTerms.length === 0 && (
            <div className="text-center py-12 bg-white border border-slate-200 rounded-xl p-8 space-y-2">
              <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-xs font-bold text-slate-700">No matching IRM terms found</p>
              <p className="text-xs text-slate-500">Try adjusting your search keywords or filter category.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
