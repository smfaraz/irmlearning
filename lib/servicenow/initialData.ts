import { LearningMission, ServiceNowTableSchema, ExamQuestion, Achievement, UserProgress, ServiceNowRecord, AuditRecord, SecOpsIncident } from './types';

export const SERVICENOW_SCHEMAS: ServiceNowTableSchema[] = [
  {
    tableName: 'sn_compliance_policy',
    tableLabel: 'Policy (sn_compliance_policy)',
    module: 'grc',
    fields: [
      { name: 'sys_id', label: 'Sys ID', type: 'sys_id' },
      { name: 'number', label: 'Number', type: 'string', mandatory: true },
      { name: 'name', label: 'Policy Name', type: 'string', mandatory: true },
      { name: 'type', label: 'Policy Type', type: 'choice', choices: [
        { label: 'Policy', value: 'policy' },
        { label: 'Standard', value: 'standard' },
        { label: 'Procedure', value: 'procedure' },
        { label: 'Framework', value: 'framework' }
      ]},
      { name: 'state', label: 'State', type: 'choice', choices: [
        { label: 'Draft', value: 'draft' },
        { label: 'Review', value: 'review' },
        { label: 'Awaiting Approval', value: 'approval' },
        { label: 'Published', value: 'published' },
        { label: 'Retired', value: 'retired' }
      ]},
      { name: 'owner', label: 'Policy Owner', type: 'string' },
      { name: 'framework_compliance', label: 'Target Framework', type: 'choice', choices: [
        { label: 'ISO/IEC 27001:2022', value: 'ISO27001' },
        { label: 'NIST CSF v2.0', value: 'NIST_CSF' },
        { label: 'SOC 2 Type II', value: 'SOC2' },
        { label: 'PCI-DSS v4.0', value: 'PCI_DSS' },
        { label: 'HIPAA Security Rule', value: 'HIPAA' }
      ]},
      { name: 'valid_until', label: 'Review Date', type: 'date' }
    ]
  },
  {
    tableName: 'sn_compliance_control',
    tableLabel: 'Control (sn_compliance_control)',
    module: 'grc',
    fields: [
      { name: 'sys_id', label: 'Sys ID', type: 'sys_id' },
      { name: 'number', label: 'Number', type: 'string', mandatory: true },
      { name: 'name', label: 'Control Title', type: 'string', mandatory: true },
      { name: 'status', label: 'Control Status', type: 'choice', choices: [
        { label: 'Draft', value: 'draft' },
        { label: 'Attest', value: 'attest' },
        { label: 'Monitor', value: 'monitor' },
        { label: 'Compliant', value: 'compliant' },
        { label: 'Non-Compliant', value: 'non_compliant' }
      ]},
      { name: 'control_objective', label: 'Control Objective', type: 'string' },
      { name: 'enforcement', label: 'Enforcement Frequency', type: 'choice', choices: [
        { label: 'Continuous Automated', value: 'continuous' },
        { label: 'Monthly Attestation', value: 'monthly' },
        { label: 'Quarterly Audit', value: 'quarterly' },
        { label: 'Annual Review', value: 'annual' }
      ]},
      { name: 'owning_group', label: 'Owning Assignment Group', type: 'string' },
      { name: 'automated_indicator', label: 'Automated Indicator Script Active', type: 'boolean' }
    ]
  },
  {
    tableName: 'sn_risk_risk',
    tableLabel: 'Risk (sn_risk_risk)',
    module: 'irm',
    fields: [
      { name: 'sys_id', label: 'Sys ID', type: 'sys_id' },
      { name: 'number', label: 'Number', type: 'string', mandatory: true },
      { name: 'name', label: 'Risk Statement / Event', type: 'string', mandatory: true },
      { name: 'risk_category', label: 'Category', type: 'choice', choices: [
        { label: 'Cybersecurity & Tech', value: 'cyber' },
        { label: 'Operational & Resilience', value: 'operational' },
        { label: 'Regulatory & Legal', value: 'regulatory' },
        { label: 'Third-Party Vendor', value: 'vendor' },
        { label: 'Financial Data Security', value: 'financial' }
      ]},
      { name: 'inherent_score', label: 'Inherent Risk Score (1-25)', type: 'integer' },
      { name: 'residual_score', label: 'Residual Risk Score (1-25)', type: 'integer' },
      { name: 'ale_cost', label: 'Annualized Loss Expectancy ($)', type: 'decimal' },
      { name: 'risk_response', label: 'Risk Response Strategy', type: 'choice', choices: [
        { label: 'Mitigate (Control)', value: 'mitigate' },
        { label: 'Transfer (Insurance)', value: 'transfer' },
        { label: 'Avoid (Terminate Process)', value: 'avoid' },
        { label: 'Accept (Within Appetite)', value: 'accept' }
      ]},
      { name: 'approval_status', label: 'Governance Approval', type: 'choice', choices: [
        { label: 'Pending Assessment', value: 'pending' },
        { label: 'Approved by CISO', value: 'approved' },
        { label: 'Escalated to Enterprise Risk Board', value: 'escalated' }
      ]}
    ]
  },
  {
    tableName: 'sn_secops_vulnerability',
    tableLabel: 'Vulnerability Item (sn_vulc_vulnerability)',
    module: 'secops',
    fields: [
      { name: 'sys_id', label: 'Sys ID', type: 'sys_id' },
      { name: 'number', label: 'VIT Number', type: 'string', mandatory: true },
      { name: 'cve_id', label: 'CVE Identifier', type: 'string', mandatory: true },
      { name: 'cvss_score', label: 'CVSS v3.1 Score', type: 'decimal' },
      { name: 'state', label: 'State', type: 'choice', choices: [
        { label: 'Open', value: 'open' },
        { label: 'Under Investigation', value: 'investigating' },
        { label: 'Awaiting Patch', value: 'awaiting_patch' },
        { label: 'Resolved', value: 'resolved' },
        { label: 'Risk Accepted', value: 'risk_accepted' }
      ]},
      { name: 'cmdb_ci', label: 'Target Configuration Item (CI)', type: 'string' },
      { name: 'escalated_to_risk', label: 'Escalated to IRM Risk', type: 'boolean' }
    ]
  },
  {
    tableName: 'sn_grc_issue',
    tableLabel: 'GRC Issue / Remediation (sn_grc_issue)',
    module: 'grc',
    fields: [
      { name: 'sys_id', label: 'Sys ID', type: 'sys_id' },
      { name: 'number', label: 'Issue Number', type: 'string' },
      { name: 'short_description', label: 'Issue Summary', type: 'string' },
      { name: 'source', label: 'Issue Source', type: 'choice', choices: [
        { label: 'SecOps Incident Escalation', value: 'secops' },
        { label: 'Audit Observation', value: 'audit' },
        { label: 'Automated Control Indicator Failure', value: 'indicator_failure' },
        { label: 'Manual Management Finding', value: 'manual' }
      ]},
      { name: 'state', label: 'State', type: 'choice', choices: [
        { label: 'Draft', value: 'draft' },
        { label: 'Remediation Plan', value: 'remediation' },
        { label: 'Verification', value: 'verification' },
        { label: 'Closed', value: 'closed' }
      ]},
      { name: 'priority', label: 'Priority', type: 'choice', choices: [
        { label: '1 - Critical', value: 'critical' },
        { label: '2 - High', value: 'high' },
        { label: '3 - Moderate', value: 'moderate' }
      ]}
    ]
  },
  {
    tableName: 'cmdb_ci',
    tableLabel: 'Configuration Item (cmdb_ci)',
    module: 'itsm',
    fields: [
      { name: 'sys_id', label: 'Sys ID', type: 'sys_id' },
      { name: 'name', label: 'CI Name', type: 'string' },
      { name: 'class', label: 'CI Class', type: 'choice', choices: [
        { label: 'Linux Server (cmdb_ci_linux_server)', value: 'linux_server' },
        { label: 'Cloud Database (cmdb_ci_database)', value: 'database' },
        { label: 'API Gateway (cmdb_ci_appl)', value: 'api_gateway' },
        { label: 'Payment Gateway (cmdb_ci_service)', value: 'business_service' }
      ]},
      { name: 'environment', label: 'Environment', type: 'choice', choices: [
        { label: 'Production', value: 'production' },
        { label: 'Staging', value: 'staging' },
        { label: 'Development', value: 'development' }
      ]},
      { name: 'criticality', label: 'Business Criticality', type: 'choice', choices: [
        { label: '1 - Mission Critical', value: 'mission_critical' },
        { label: '2 - High Impact', value: 'high_impact' },
        { label: '3 - Moderate Impact', value: 'moderate_impact' }
      ]},
      { name: 'sys_updated_by', label: 'Last Managed By', type: 'string' }
    ]
  }
];

export const INITIAL_TABLE_DATA: Record<string, ServiceNowRecord[]> = {
  sn_compliance_policy: [
    {
      sys_id: 'pol_1001',
      number: 'POL001001',
      name: 'Enterprise Data Protection & Encryption Standard',
      type: 'policy',
      state: 'published',
      owner: 'Sarah Connor (CISO)',
      framework_compliance: 'ISO27001',
      valid_until: '2027-12-31',
      sys_created_on: '2026-01-10 08:30:00',
      sys_created_by: 'admin',
      sys_updated_on: '2026-01-10 08:30:00',
      sys_updated_by: 'admin'
    },
    {
      sys_id: 'pol_1002',
      number: 'POL001002',
      name: 'SOC 2 Access Control & Least Privilege Policy',
      type: 'standard',
      state: 'published',
      owner: 'David Miller (Compliance Director)',
      framework_compliance: 'SOC2',
      valid_until: '2026-11-15',
      sys_created_on: '2026-02-01 09:15:00',
      sys_created_by: 'admin',
      sys_updated_on: '2026-02-01 09:15:00',
      sys_updated_by: 'admin'
    }
  ],
  sn_compliance_control: [
    {
      sys_id: 'ctrl_2001',
      number: 'CTRL002001',
      name: 'MFA Enforcement on All Production Systems',
      status: 'compliant',
      control_objective: 'Ensure zero unauthenticated administrative sessions across production CIs.',
      enforcement: 'continuous',
      owning_group: 'SecOps Infrastructure Team',
      automated_indicator: true,
      sys_created_on: '2026-01-15 10:00:00',
      sys_created_by: 'admin',
      sys_updated_on: '2026-07-28 14:22:00',
      sys_updated_by: 'automated_indicator_job'
    },
    {
      sys_id: 'ctrl_2002',
      number: 'CTRL002002',
      name: 'Quarterly Critical Vulnerability Remediation (SLA 14 Days)',
      status: 'non_compliant',
      control_objective: 'Remediate CVSS >= 9.0 vulnerabilities on critical assets within 14 calendar days.',
      enforcement: 'continuous',
      owning_group: 'Vulnerability Mgmt Taskforce',
      automated_indicator: true,
      sys_created_on: '2026-02-10 11:30:00',
      sys_created_by: 'secops_lead',
      sys_updated_on: '2026-07-30 08:10:00',
      sys_updated_by: 'secops_lead'
    }
  ],
  sn_risk_risk: [
    {
      sys_id: 'risk_3001',
      number: 'RSK003001',
      name: 'Unpatched Zero-Day Exploit on Payment Gateway CIs',
      risk_category: 'cyber',
      inherent_score: 25,
      residual_score: 16,
      ale_cost: 1250000.00,
      risk_response: 'mitigate',
      approval_status: 'approved',
      sys_created_on: '2026-03-01 12:00:00',
      sys_created_by: 'risk_assessor',
      sys_updated_on: '2026-07-29 16:45:00',
      sys_updated_by: 'risk_assessor'
    },
    {
      sys_id: 'risk_3002',
      number: 'RSK003002',
      name: 'Cloud Vendor Sub-processor Data Privacy Breach',
      risk_category: 'vendor',
      inherent_score: 20,
      residual_score: 12,
      ale_cost: 650000.00,
      risk_response: 'transfer',
      approval_status: 'pending',
      sys_created_on: '2026-04-12 15:20:00',
      sys_created_by: 'vendor_risk_mgr',
      sys_updated_on: '2026-07-25 09:00:00',
      sys_updated_by: 'vendor_risk_mgr'
    }
  ],
  sn_secops_vulnerability: [
    {
      sys_id: 'vit_4001',
      number: 'VIT004001',
      cve_id: 'CVE-2026-10492 (Remote Code Execution in Core Gateway)',
      cvss_score: 9.8,
      state: 'open',
      cmdb_ci: 'prod-pay-gateway-01 (Payment Gateway)',
      escalated_to_risk: true,
      sys_created_on: '2026-07-29 18:00:00',
      sys_created_by: 'qualys_connector',
      sys_updated_on: '2026-07-30 02:11:00',
      sys_updated_by: 'secops_auto_rules'
    }
  ],
  sn_grc_issue: [
    {
      sys_id: 'iss_5001',
      number: 'ISS005001',
      short_description: 'SLA Breach: Unpatched High-Severity CVE on Payment Gateway CI',
      source: 'secops',
      state: 'remediation',
      priority: 'critical',
      sys_created_on: '2026-07-30 02:12:00',
      sys_created_by: 'secops_auto_rules',
      sys_updated_on: '2026-07-30 03:00:00',
      sys_updated_by: 'sys_admin'
    }
  ],
  cmdb_ci: [
    {
      sys_id: 'ci_6001',
      name: 'prod-pay-gateway-01',
      class: 'business_service',
      environment: 'production',
      criticality: 'mission_critical',
      sys_created_on: '2026-01-01 00:00:00',
      sys_created_by: 'system',
      sys_updated_on: '2026-07-30 00:00:00',
      sys_updated_by: 'cmdb_discovery'
    },
    {
      sys_id: 'ci_6002',
      name: 'prod-db-postgres-cluster',
      class: 'database',
      environment: 'production',
      criticality: 'mission_critical',
      sys_created_on: '2026-01-01 00:00:00',
      sys_created_by: 'system',
      sys_updated_on: '2026-07-30 00:00:00',
      sys_updated_by: 'cmdb_discovery'
    }
  ]
};

export const INITIAL_AUDIT_LOGS: AuditRecord[] = [
  {
    sys_id: 'aud_9001',
    tablename: 'sn_compliance_control',
    documentkey: 'ctrl_2002',
    fieldname: 'status',
    oldvalue: 'attest',
    newvalue: 'non_compliant',
    sys_created_on: '2026-07-30 08:10:00',
    sys_created_by: 'secops_indicator_job',
    reason: 'Automated indicator run detected SLA breach on VIT004001',
    hashSignature: '8f92a3e1b74c90d2e85a639b1d02e482fc7711d9a04efc38190011ab43981100',
    status: 'verified'
  },
  {
    sys_id: 'aud_9002',
    tablename: 'sn_risk_risk',
    documentkey: 'risk_3001',
    fieldname: 'residual_score',
    oldvalue: '10',
    newvalue: '16',
    sys_created_on: '2026-07-29 16:45:00',
    sys_created_by: 'risk_assessor',
    reason: 'Risk score increased following new CVE-2026-10492 threat telemetry',
    hashSignature: '1b2a3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    status: 'verified'
  }
];

export const INITIAL_SECOPS_INCIDENTS: SecOpsIncident[] = [
  {
    sys_id: 'sec_8001',
    number: 'SIR008001',
    short_description: 'Suspected Remote Code Execution Exploit Attempt on Payment Gateway',
    category: 'vulnerability_exploit',
    severity: '1_critical',
    state: 'escalated_to_risk',
    cmdb_ci: 'prod-pay-gateway-01',
    assigned_to: 'Tier 3 Incident Response Lead',
    associated_risk_id: 'risk_3001',
    associated_issue_id: 'iss_5001',
    cve_id: 'CVE-2026-10492',
    sys_created_on: '2026-07-29 18:05:00'
  },
  {
    sys_id: 'sec_8002',
    number: 'SIR008002',
    short_description: 'Anomalous Bulk Data Download via Staging API Gateway',
    category: 'data_exfiltration',
    severity: '2_high',
    state: 'investigating',
    cmdb_ci: 'staging-api-gateway-02',
    assigned_to: 'DLP Analyst Group',
    sys_created_on: '2026-07-30 01:20:00'
  }
];

export const LEARNING_MISSIONS: LearningMission[] = [
  {
    id: 'mission_1',
    sequenceOrder: 1,
    title: 'Mission 1: GRC & Policy Architecture Foundation',
    subtitle: 'Structuring SOC 2 & ISO 27001 Policies in ServiceNow',
    category: 'Core Setup',
    certificationFocus: 'CIS-RCM',
    description: 'Master the ServiceNow Policy & Compliance core data structure. Learn how Policies parent Control Objectives, which instantiate Controls across Configuration Items (CIs).',
    realWorldScenario: 'FinTech Corp is preparing for a SOC 2 Type II external audit. As the Senior ServiceNow GRC Developer, you must publish the Access Control Policy and attach a new Continuous Control for Multi-Factor Authentication.',
    prerequisites: [],
    tasks: [
      {
        id: 'm1_t1',
        title: 'Step 1: Set Control Status to "attest"',
        instructions: 'Navigate to the Control table (`sn_compliance_control`). Locate control `CTRL002001` (MFA Enforcement) or create a new control, and set its status field to `attest` to trigger owner verification.',
        hint: 'Use the Table Explorer in ServiceNow Studio or edit the CTRL002001 record to change status to "attest".',
        type: 'configure_record',
        targetTable: 'sn_compliance_control',
        expectedCondition: {
          field: 'status',
          operator: 'equals',
          value: 'attest'
        },
        xpReward: 150
      },
      {
        id: 'm1_t2',
        title: 'Step 2: Write a Business Rule for Automated Policy Validation',
        instructions: 'Write a ServiceNow server script that queries `sn_compliance_policy` using `GlideRecord`. If a policy has `framework_compliance == "SOC2"` and state is `draft`, log a message with `gs.addInfoMessage()`.',
        hint: 'Example pattern:\nvar gr = new GlideRecord("sn_compliance_policy");\ngr.addQuery("framework_compliance", "SOC2");\ngr.query();\nwhile(gr.next()) { gs.addInfoMessage("Found SOC2 Policy: " + gr.getValue("name")); }',
        type: 'write_script',
        sampleScriptInitial: `// ServiceNow Server Script / Business Rule\nvar gr = new GlideRecord("sn_compliance_policy");\ngr.addQuery("framework_compliance", "SOC2");\ngr.query();\nwhile(gr.next()) {\n  gs.addInfoMessage("Policy: " + gr.getValue("name") + " | State: " + gr.getValue("state"));\n}`,
        expectedScriptSubstring: ['GlideRecord', 'sn_compliance_policy', 'addQuery', 'query'],
        xpReward: 250
      }
    ],
    badgeUnlockedOnCompletion: {
      id: 'badge_rcm_architect',
      title: 'Policy Framework Architect',
      description: 'Mastered ServiceNow Policy & Compliance data modeling and GlideRecord automation.',
      iconName: 'ShieldCheck'
    }
  },
  {
    id: 'mission_2',
    sequenceOrder: 2,
    title: 'Mission 2: Advanced IRM Risk Scoring & Quantitative ALE',
    subtitle: 'Calculating Inherent vs Residual Risk & ALE Matrix',
    category: 'Risk & IRM',
    certificationFocus: 'CIS-Risk',
    description: 'Dive deep into Integrated Risk Management (IRM). Implement quantitative risk assessment models using ALE = SLE (Single Loss Expectancy) * ARO (Annualized Rate of Occurrence).',
    realWorldScenario: 'An enterprise cloud service provider faces a potential zero-day breach risk. You must calculate the Annualized Loss Expectancy ($1.25M), adjust the Residual Risk score from 10 to 16, and trigger automated risk board approval.',
    prerequisites: ['mission_1'],
    tasks: [
      {
        id: 'm2_t1',
        title: 'Step 1: Adjust Residual Risk Score & ALE Cost',
        instructions: 'Open `sn_risk_risk` table in the ServiceNow Studio. Edit risk record `RSK003001` to update the `residual_score` to 18 and set `ale_cost` to 1500000.00 to reflect new threat metrics.',
        hint: 'In the ServiceNow Studio Table Explorer, select sn_risk_risk, click RSK003001, and update residual_score = 18.',
        type: 'configure_record',
        targetTable: 'sn_risk_risk',
        expectedCondition: {
          field: 'residual_score',
          operator: 'equals',
          value: 18
        },
        xpReward: 200
      },
      {
        id: 'm2_t2',
        title: 'Step 2: Script Automated Risk Score Recalculator',
        instructions: 'Write a script that calculates ALE dynamically: `ale = (sle_impact * aro_frequency)`. Iterate through all `sn_risk_risk` records with inherent_score > 20 and print their updated residual scores.',
        hint: 'var gr = new GlideRecord("sn_risk_risk");\ngr.addQuery("inherent_score", ">", 20);\ngr.query();\nwhile(gr.next()) { ... }',
        type: 'write_script',
        sampleScriptInitial: `// IRM Risk Calculator Script\nvar riskGr = new GlideRecord("sn_risk_risk");\nriskGr.addQuery("inherent_score", ">=", 20);\nriskGr.query();\nwhile (riskGr.next()) {\n  var inherent = parseInt(riskGr.getValue("inherent_score"));\n  var ale = parseFloat(riskGr.getValue("ale_cost"));\n  gs.addInfoMessage("High Risk Record: " + riskGr.getValue("number") + " | ALE: $" + ale);\n}`,
        expectedScriptSubstring: ['sn_risk_risk', 'inherent_score', 'query', 'addInfoMessage'],
        xpReward: 300
      }
    ],
    badgeUnlockedOnCompletion: {
      id: 'badge_risk_master',
      title: 'CIS-Risk Master Practitioner',
      description: 'Demonstrated mastery in quantitative IRM risk scoring and automated risk escalation logic.',
      iconName: 'Flame'
    }
  },
  {
    id: 'mission_3',
    sequenceOrder: 3,
    title: 'Mission 3: SecOps Vulnerability Response to GRC Escalation',
    subtitle: 'Connecting Critical CVEs to Automated GRC Issues',
    category: 'SecOps Integration',
    certificationFocus: 'CIS-SIR',
    description: 'Build seamless bridge workflows between SecOps Vulnerability Items (`sn_vulc_vulnerability`) or Security Incidents (`sn_secops_incident`) and GRC Remediation Issues (`sn_grc_issue`).',
    realWorldScenario: 'Qualys scans detected a CVSS 9.8 critical vulnerability on production payment gateways. Your automated Business Rule must automatically generate a GRC Issue with Priority 1 - Critical if SLA remediations breach 14 days.',
    prerequisites: ['mission_2'],
    tasks: [
      {
        id: 'm3_t1',
        title: 'Step 1: Escalate Critical Vulnerability Record',
        instructions: 'Locate `VIT004001` in the `sn_secops_vulnerability` table. Set `escalated_to_risk` to `true` and change its state to `investigating`.',
        hint: 'Use the SecOps table view in ServiceNow Studio to update record VIT004001.',
        type: 'configure_record',
        targetTable: 'sn_secops_vulnerability',
        expectedCondition: {
          field: 'escalated_to_risk',
          operator: 'equals',
          value: true
        },
        xpReward: 250
      },
      {
        id: 'm3_t2',
        title: 'Step 2: Build SecOps-to-GRC Auto-Escalation Script',
        instructions: 'Write a script that queries all open Vulnerability Items where `cvss_score >= 9.0`. For each matching VIT, insert or update a corresponding record in `sn_grc_issue`.',
        hint: 'var vit = new GlideRecord("sn_secops_vulnerability");\nvit.addQuery("cvss_score", ">=", 9.0);\nvit.query();\nif (vit.next()) { ... }',
        type: 'write_script',
        sampleScriptInitial: `// SecOps to GRC Auto-Escalator\nvar vit = new GlideRecord("sn_secops_vulnerability");\nvit.addQuery("cvss_score", ">=", 9.0);\nvit.query();\nwhile (vit.next()) {\n  var issue = new GlideRecord("sn_grc_issue");\n  issue.initialize();\n  issue.setValue("short_description", "Critical CVE Escalation: " + vit.getValue("cve_id"));\n  issue.setValue("priority", "critical");\n  issue.setValue("source", "secops");\n  issue.insert();\n  gs.addInfoMessage("Created GRC Issue for " + vit.getValue("cve_id"));\n}`,
        expectedScriptSubstring: ['sn_secops_vulnerability', 'cvss_score', 'sn_grc_issue', 'insert'],
        xpReward: 350
      }
    ],
    badgeUnlockedOnCompletion: {
      id: 'badge_secops_bridge',
      title: 'SecOps-GRC Integration Specialist',
      description: 'Engineered automated vulnerability escalation workflows connecting SecOps directly to GRC risk governance.',
      iconName: 'Zap'
    }
  },
  {
    id: 'mission_4',
    sequenceOrder: 4,
    title: 'Mission 4: Continuous Audit Trails & Cryptographic Evidence',
    subtitle: 'Building Tamper-Proof Audit Logging with sys_audit',
    category: 'Audit Automation',
    certificationFocus: 'CIS-RCM',
    description: 'Ensure compliance readiness for stringent regulatory authorities (FDA, FINRA, FedRAMP, GDPR). Configure automated change detection in `sys_audit` with cryptographic hash signatures.',
    realWorldScenario: 'An enterprise auditor requested an audit evidence packet for all control status changes over the past 30 days. You must construct an automated evidence collector script that queries `sys_audit` and validates record checksums.',
    prerequisites: ['mission_3'],
    tasks: [
      {
        id: 'm4_t1',
        title: 'Step 1: Inspect and Reconcile Flagged Audit Log',
        instructions: 'Open the Audit & SecOps Center. Inspect audit record `aud_9001` or `aud_9002` and perform a tamper verification check to confirm record integrity.',
        hint: 'Navigate to the Audit Trail tab in the app, click "Run Cryptographic Check" on the active log.',
        type: 'reconcile_audit',
        xpReward: 200
      },
      {
        id: 'm4_t2',
        title: 'Step 2: Script Immutable Audit Trail Extractor',
        instructions: 'Write a script querying `sys_audit` (or simulated audit table) for all field updates on `sn_compliance_control`. Output the old and new values using `gs.addInfoMessage()`.',
        hint: 'var aud = new GlideRecord("sys_audit");\naud.addQuery("tablename", "sn_compliance_control");\naud.query();\nwhile(aud.next()) { gs.addInfoMessage(aud.getValue("fieldname") + ": " + aud.getValue("oldvalue") + " -> " + aud.getValue("newvalue")); }',
        type: 'write_script',
        sampleScriptInitial: `// Audit Trail Collector Script\nvar aud = new GlideRecord("sys_audit");\naud.addQuery("tablename", "sn_compliance_control");\naud.query();\nwhile (aud.next()) {\n  gs.addInfoMessage("Audit Event: " + aud.getValue("fieldname") + " changed from [" + aud.getValue("oldvalue") + "] to [" + aud.getValue("newvalue") + "]");\n}`,
        expectedScriptSubstring: ['sys_audit', 'tablename', 'sn_compliance_control', 'query'],
        xpReward: 350
      }
    ],
    badgeUnlockedOnCompletion: {
      id: 'badge_audit_sentinel',
      title: 'Automated Audit Trail Sentinel',
      description: 'Mastered real-time continuous audit logging and evidence collection mechanics.',
      iconName: 'Lock'
    }
  }
];

export const CERTIFICATION_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'q1',
    examType: 'CIS-Risk',
    domain: 'IRM Risk Identification',
    question: 'In ServiceNow Integrated Risk Management (IRM), what is the fundamental structural difference between a Risk Statement (sn_risk_definition) and a Risk Instance (sn_risk_risk)?',
    options: [
      'A Risk Statement represents a generic reusable risk template in the risk library, whereas a Risk Instance represents that risk applied to a specific entity or asset.',
      'Risk Statements are used exclusively for financial risks, while Risk Instances are used for IT technical risks.',
      'Risk Instances can only be created by external auditors, whereas Risk Statements are populated by CMDB Discovery.',
      'There is no functional difference; they are synonymous legacy tables in ServiceNow.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Correct! In ServiceNow IRM, Risk Statements define reusable enterprise risk definitions in the risk library. When mapped to Entities (such as Business Services, CIs, or Vendors), ServiceNow generates individual Risk Instances (sn_risk_risk) to track inherent and residual risk scores per entity.',
    servicenowDocReference: 'ServiceNow Product Docs: IRM Entity Scoping & Risk Statement Mapping'
  },
  {
    id: 'q2',
    examType: 'CIS-RCM',
    domain: 'Compliance Control Testing',
    question: 'How does an Automated Indicator in ServiceNow Policy & Compliance Management automatically evaluate Control compliance status?',
    options: [
      'By sending a daily email prompt to the CISO asking for manual approval.',
      'By executing a scheduled script or database query against target CIs/tables and evaluating defined thresholds to create an Indicator Task or update Control status.',
      'By modifying the underlying database schema of the CMDB automatically without admin privileges.',
      'By running a client script in the user browser whenever an incident is opened.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Correct! Automated Indicators run scheduled server-side scripts or table queries against target ServiceNow records (e.g., checking if all servers have patches applied). If thresholds are violated, the indicator automatically flags the Control as non-compliant and generates a GRC Issue.',
    servicenowDocReference: 'ServiceNow Product Docs: Compliance Indicators & Automated Testing Engine'
  },
  {
    id: 'q3',
    examType: 'CIS-SIR',
    domain: 'SecOps Escalations',
    question: 'When integrating ServiceNow Security Incident Response (SIR) or Vulnerability Response (VR) with GRC/IRM, what trigger criteria should ideally spawn a GRC Issue record?',
    options: [
      'Every single low-severity event log entry received from a SIEM.',
      'When a Security Incident or Vulnerability breaches defined SLAs (e.g. CVSS >= 9.0 unpatched for > 14 days) or involves mission-critical CIs.',
      'Only when the user manually exports a CSV file and uploads it to GRC.',
      'When an IT asset is decommissioned from the CMDB.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Correct! Automated SecOps-to-GRC integration triggers when security events violate risk appetite thresholds (e.g. high CVSS vulnerabilities on mission-critical CIs unpatched past SLA limits). This ensures governance board visibility without noise.',
    servicenowDocReference: 'ServiceNow SecOps & GRC Integration Architecture Guide'
  },
  {
    id: 'q4',
    examType: 'CIS-Risk',
    domain: 'ServiceNow Data Model & Scripting',
    question: 'In server-side ServiceNow JavaScript (Business Rules or Script Includes), which GlideRecord syntax correctly updates a Risk record status to "mitigate"?',
    options: [
      'var gr = GlideRecord("sn_risk_risk"); gr.get("sys_id_123"); gr.setValue("risk_response", "mitigate"); gr.update();',
      'var gr = new GlideRecord("sn_risk_risk"); if (gr.get("sys_id_123")) { gr.risk_response = "mitigate"; gr.update(); }',
      'document.getElementById("risk_response").value = "mitigate";',
      'select * from sn_risk_risk where sys_id = "sys_id_123" update risk_response = "mitigate";'
    ],
    correctAnswerIndex: 1,
    explanation: 'Correct! In ServiceNow server-side JavaScript, `new GlideRecord("table")` is instantiated, `gr.get(sys_id)` retrieves the specific record, field values are updated, and `gr.update()` commits the transaction to the database.',
    servicenowDocReference: 'ServiceNow Developer Program: GlideRecord API Reference'
  },
  {
    id: 'q5',
    examType: 'CIS-RCM',
    domain: 'Audit & System Configuration',
    question: 'What guarantees the integrity of ServiceNow sys_audit records during enterprise regulatory audits?',
    options: [
      'Sys_audit records are client-side local storage variables that can be cleared at any time.',
      'Sys_audit is a protected system table that automatically captures table name, document key, field changes, user ID, and timestamp, preventing standard users from editing audit history.',
      'Audit logs are sent via unencrypted plaintext emails.',
      'Auditors must manually write down changes on paper logs.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Correct! The sys_audit system table in ServiceNow acts as an immutable system-level log for change tracking. It tracks field-level deltas, timestamps, and user identities, ensuring regulatory compliance (FDA 21 CFR Part 11, SOC 2, HIPAA).',
    servicenowDocReference: 'ServiceNow Platform Security & Audit Trail Mechanics'
  }
];

export const ACHIEVEMENTS_LIST: Achievement[] = [
  {
    id: 'ach_first_script',
    title: 'GlideRecord Initiate',
    description: 'Execute your first ServiceNow server-side script in the Studio Sandbox.',
    category: 'hands_on',
    iconName: 'Code',
    progress: 0
  },
  {
    id: 'ach_m1_complete',
    title: 'Policy Framework Architect',
    description: 'Complete Mission 1 and configure SOC 2 / ISO 27001 policy controls.',
    category: 'learning',
    iconName: 'ShieldCheck',
    progress: 0
  },
  {
    id: 'ach_m2_complete',
    title: 'Quantitative Risk Analyst',
    description: 'Complete Mission 2 and model Inherent vs Residual ALE risk matrices.',
    category: 'learning',
    iconName: 'Flame',
    progress: 0
  },
  {
    id: 'ach_secops_bridge',
    title: 'Zero-Day SecOps Hunter',
    description: 'Bridge critical Vulnerability Items (VITs) directly into GRC Issues.',
    category: 'secops',
    iconName: 'Zap',
    progress: 0
  },
  {
    id: 'ach_audit_trail',
    title: 'Tamper-Proof Sentinel',
    description: 'Run continuous audit trail cryptographic verification on sys_audit.',
    category: 'audit',
    iconName: 'Lock',
    progress: 0
  },
  {
    id: 'ach_exam_ready',
    title: 'CIS-Risk & CIS-RCM Certification Ready',
    description: 'Score 80%+ on the ServiceNow Certification Practice Exam.',
    category: 'exam',
    iconName: 'Award',
    progress: 0
  }
];

export const DEFAULT_USER_PROGRESS: UserProgress = {
  xp: 120,
  level: 1,
  completedMissionIds: [],
  completedTaskIds: [],
  examScores: [],
  streakDays: 3,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  unlockedAchievements: [],
  domainMastery: {
    irm: 45,
    grc: 50,
    secops: 30,
    itsm_itam: 60,
    audit: 35
  }
};
