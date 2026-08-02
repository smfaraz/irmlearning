'use client';

import React, { useState } from 'react';
import {
  PlayCircle,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Layers,
  Search,
  ChevronRight,
  ChevronDown,
  Award,
  Zap,
  Shield,
  FileText,
  Clock,
  RotateCcw,
  Check,
  X,
  Building,
  Activity,
  AlertTriangle,
  ArrowRight,
  Filter,
  Users,
  BrainCircuit,
  Maximize2
} from 'lucide-react';

export interface VideoModule {
  id: number;
  title: string;
  track: 'scoping' | 'compliance' | 'risk' | 'audit' | 'resilience';
  trackLabel: string;
  durationEst: string;
  summary: string;
  minuteByMinute: { timestamp: string; topic: string; details: string }[];
  keyConcepts: string[];
  tablesAndRoles: { tableOrRole: string; description: string }[];
  examInterviewTakeaway: string;
  quizQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const IRM_PLAYLIST_DATA: VideoModule[] = [
  {
    id: 1,
    title: 'Video 1: Entities & Automated Scoping',
    track: 'scoping',
    trackLabel: '1. Entities & Scoping',
    durationEst: '27 mins',
    summary: 'Introductory guide to ServiceNow IRM focusing on Entities, Entity Hierarchy, Class Rules, Filters, and automated scoping.',
    minuteByMinute: [
      { timestamp: '0:00 - 4:00', topic: 'Intro to IRM & Entity Definition', details: 'Moving from reactive risk to design-based management. Defines an Entity (people, processes, objects whose risk must be managed).' },
      { timestamp: '4:00 - 7:00', topic: 'Backend Navigation & Workspace', details: 'Locating Entities in the Compliance Workspace. Manual creation is avoided in favor of automated scoping.' },
      { timestamp: '7:00 - 10:00', topic: 'Entity Hierarchy & Classes', details: 'Entity Classes serve as conceptual tags (e.g., Location, Application) for standardized categorization.' },
      { timestamp: '10:00 - 12:00', topic: 'Entity Class Rules', details: 'Rules that automatically assign classes at the table level (e.g. filtering cmn_location).' },
      { timestamp: '12:00 - 15:00', topic: 'Entity Types & Tiers', details: 'Entity Types standardize compliance scoping. Entity Tiers prioritize critical business items.' },
      { timestamp: '15:00 - 18:00', topic: 'Entity Filters Demonstration', details: 'Building dynamic conditions (e.g., active Business Applications) to auto-capture records as Entities.' },
      { timestamp: '18:00 - 20:00', topic: 'Assignment & Owner Setup', details: 'Setting default owner and handling empty owner fields (e.g., "do not create").' },
      { timestamp: '20:00 - 23:00', topic: 'Downstream Control Generation', details: 'Linking an Entity Type to a Control Objective automatically creates actual Controls for all matched entities.' },
      { timestamp: '23:00 - 27:24', topic: 'Summary & Key Takeaways', details: 'Transitioning from manual spreadsheets to an automated, hierarchical risk universe.' }
    ],
    keyConcepts: [
      'Entity (sn_grc_profile)',
      'Entity Class (sn_grc_profile_class)',
      'Entity Class Rules',
      'Entity Type (sn_grc_profile_type)',
      'Entity Filters',
      'Dynamic Downstream Control Generation'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_grc_profile', description: 'Target table storing generated Entity records' },
      { tableOrRole: 'sn_grc_profile_type', description: 'Groups entities dynamically for compliance and risk scoping' },
      { tableOrRole: 'cmn_location', description: 'Core table commonly referenced in Entity Class Rules for locations' }
    ],
    examInterviewTakeaway: 'Never create Entities manually in production! Always define Entity Filters on Entity Types linked to Control Objectives for dynamic scoping.',
    quizQuestion: {
      question: 'What automatically triggers the creation of actual Control records on scoped Entities in ServiceNow IRM?',
      options: [
        'Manual script execution by a System Administrator',
        'Linking an Entity Type to a Control Objective',
        'Creating an Entity Class Rule',
        'Publishing an Authority Document'
      ],
      correctIndex: 1,
      explanation: 'When an Entity Type is linked to a Control Objective, ServiceNow automatically instantiates a Control record for every Entity associated with that Entity Type.'
    }
  },
  {
    id: 2,
    title: 'Video 2: Policy & Compliance Management Fundamentals',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '20 mins',
    summary: 'Centralizing policies, standards, and internal controls to satisfy internal requirements and external regulations (HIPAA, GDPR, PCI).',
    minuteByMinute: [
      { timestamp: '3:45', topic: 'Authority Documents', details: 'External regulations or standards (e.g. HIPAA, GDPR, PCI-DSS, NCA ECC).' },
      { timestamp: '4:51', topic: 'Citations', details: 'Individual requirements or specific clauses extracted from Authority Documents.' },
      { timestamp: '5:40', topic: 'Entities & Entity Types in Compliance', details: 'The specific assets, departments, or applications to which compliance applies.' },
      { timestamp: '7:00 - 8:35', topic: 'Policies vs. Control Objectives', details: 'Policies define what the business MUST do; Control Objectives define specific goals to achieve policies.' },
      { timestamp: '9:25', topic: 'Controls', details: 'The actual implementation of a control objective on a specific entity.' },
      { timestamp: '12:00', topic: 'Compliance Lifecycle Workflow', details: 'Transitions from Draft -> Published -> Retired states.' },
      { timestamp: '11:35 - 19:50', topic: 'Practical Operations', details: 'Creating policy records, configuring Policy Acknowledgements, Policy Exceptions, and Review/Approval.' }
    ],
    keyConcepts: [
      'Authority Documents (sn_compliance_authority_document)',
      'Citations (sn_compliance_citation)',
      'Control Objectives (sn_compliance_policy_statement)',
      'Policies (sn_compliance_policy)',
      'Policy Exceptions'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_compliance_policy', description: 'Stores internal policy documents' },
      { tableOrRole: 'sn_compliance_control_objective', description: 'Defines reusable control standards linked to citations and policies' },
      { tableOrRole: 'sn_compliance_control', description: 'Individual control records generated on specific entities' }
    ],
    examInterviewTakeaway: 'IRM Consultants do NOT memorize regulatory clause text! They import Authority Documents & Citations, then link them to reusable Control Objectives.',
    quizQuestion: {
      question: 'What is the structural difference between a Policy and a Control Objective in ServiceNow?',
      options: [
        'Policies are external laws; Control Objectives are internal code scripts',
        'Policies define high-level business mandates; Control Objectives define specific, measurable goals to satisfy those mandates',
        'Control Objectives generate Authority Documents, while Policies generate Citations',
        'They are identical records stored in the same table with no hierarchy'
      ],
      correctIndex: 1,
      explanation: 'Policies state overall organizational requirements (what the business must do), whereas Control Objectives define standardized, actionable standards that can be tested across entities.'
    }
  },
  {
    id: 3,
    title: 'Video 3: Policy Acknowledgement & Retiring Policies',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '18 mins',
    summary: 'Comprehensive walkthrough of Policy Acknowledgement campaigns, end-user Employee Center portal experience, and retiring policies.',
    minuteByMinute: [
      { timestamp: '5:26 - 9:13', topic: 'Setting Up Audience', details: 'Defining target audiences via Compliance Workspace or backend using filter conditions (e.g., active employees, specific roles).' },
      { timestamp: '9:20 - 12:55', topic: 'Running Acknowledgement Campaigns', details: 'Creating campaign records for published policies, setting response schedules, and clicking Request Acknowledgement.' },
      { timestamp: '13:12 - 16:00', topic: 'End-User Portal Experience', details: 'Employees receive notifications and review/accept pending policies via Employee Center.' },
      { timestamp: '16:03 - 17:05', topic: 'Retiring a Policy', details: 'Retiring an approved policy automatically cancels any associated active acknowledgement campaigns.' },
      { timestamp: '17:07 - 18:36', topic: 'Article Templates', details: 'Using Script, HTML, or XML templates for consistent policy documentation format.' }
    ],
    keyConcepts: [
      'Acknowledgement Campaign',
      'Audience Filter',
      'Employee Center Integration',
      'Policy Retirement Cleanup',
      'Article Templates'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_compliance_policy_acknowledgement', description: 'Tracks employee policy acceptance campaigns' },
      { tableOrRole: 'Employee Center', description: 'Unified portal for end-users to acknowledge policies' }
    ],
    examInterviewTakeaway: 'When an approved policy is set to "Retired", ServiceNow automatically cancels all linked active acknowledgement campaigns to prevent orphaned user tasks.',
    quizQuestion: {
      question: 'What happens to active Policy Acknowledgement campaigns when a parent Policy is changed to the "Retired" state?',
      options: [
        'They remain active indefinitely until manually deleted',
        'All associated active campaigns are automatically cancelled by the system',
        'They trigger urgent escalation tasks to the CISO',
        'The system generates duplicate campaigns in Draft state'
      ],
      correctIndex: 1,
      explanation: 'Retiring a policy automatically cleans up active workflows by cancelling any pending policy acknowledgement campaigns associated with it.'
    }
  },
  {
    id: 4,
    title: 'Video 4: Policy Exceptions & Extensions Workflow',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '22 mins',
    summary: 'Role-based walkthrough of Policy Exceptions, GRC admin properties, validity periods, extensions, and attestation triggers.',
    minuteByMinute: [
      { timestamp: '0:00 - 2:00', topic: 'Policy Exceptions Concept', details: 'Temporary relief mechanism when an entity cannot meet a specific control requirement.' },
      { timestamp: '2:00 - 5:15', topic: 'GRC Administration Properties', details: 'Configuring extension limits, reminder notifications, and preventing requesters from approving their own requests.' },
      { timestamp: '5:15 - 8:50', topic: 'Requester Persona (Able Tutor)', details: 'Creating a new Policy Exception request covering justification, priority, and rationale fields.' },
      { timestamp: '8:50 - 11:15', topic: 'Source Types for Exceptions', details: 'Exceptions can originate from Policies, Control Objectives, Individual Controls, or Issues.' },
      { timestamp: '11:15 - 13:40', topic: 'Validity Period & Approval Workflow', details: 'Setting validity dates within property limits (e.g. 30 days) and triggering manager approvals.' },
      { timestamp: '13:40 - 16:55', topic: 'Approver Persona Review', details: 'Reviewing and approving exception requests via Employee Center or backend workspace.' },
      { timestamp: '16:55 - 22:17', topic: 'Policy Exception Extensions', details: 'Requesting an extension with date validation, finalizing approval, and triggering control attestations upon closure.' }
    ],
    keyConcepts: [
      'Policy Exception (sn_compliance_policy_exception)',
      'Source Types (Control, Policy, Issue)',
      'GRC Administration Properties',
      'Approval Workflow & Extension Limits',
      'Control Attestation Trigger'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_compliance_policy_exception', description: 'Table managing policy exception requests and validity periods' },
      { tableOrRole: 'Able Tutor', description: 'Standard demo persona used for requester/control owner scenarios' }
    ],
    examInterviewTakeaway: 'GRC properties strictly enforce governance rules—such as preventing requesters from approving their own policy exceptions and setting maximum extension limits.',
    quizQuestion: {
      question: 'Which sources can a Policy Exception request be created from in ServiceNow IRM?',
      options: [
        'Only from a published Policy record',
        'From Policies, Control Objectives, Individual Controls, or Issues',
        'Only from closed Incident tickets',
        'From CMDB CI records directly without GRC context'
      ],
      correctIndex: 1,
      explanation: 'ServiceNow allows users to log Policy Exceptions against multiple GRC artifacts: Policies, Control Objectives, individual Controls, or remediation Issues.'
    }
  },
  {
    id: 5,
    title: 'Video 5: Control Lifecycle & Attestations',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '29 mins',
    summary: 'Detailed breakdown of the Control Lifecycle stages (Draft, Attest, Review, Monitor, Retire), owner assignments, and survey evidence.',
    minuteByMinute: [
      { timestamp: '0:00 - 7:00', topic: 'Control Generation & Navigation', details: 'Generating controls via Control Objectives + Entity Types; reviewing control form fields.' },
      { timestamp: '7:00 - 9:00', topic: 'Control Lifecycle Stages', details: 'Overview of Draft, Attest, Review, Monitor, and Retire stages; weight and frequency settings.' },
      { timestamp: '9:00 - 10:45', topic: 'Assignment & Entity Owner Sync', details: 'Using the "Sync with Entity Owner" field to align control responsibility.' },
      { timestamp: '10:45 - 15:40', topic: 'Attest State & Evidence Gathering', details: 'Sending attestation surveys to Able Tutor, answering questions, attaching evidence documents.' },
      { timestamp: '15:40 - 18:00', topic: 'Review & Monitor States', details: 'Compliance Admin verifies evidence in Review, then transitions control to Monitor state (marking Compliant).' },
      { timestamp: '18:00 - 22:00', topic: 'Retirement & Roles', details: 'Retiring unnecessary controls; comparing Control Owners (enforcers) vs Auditors (verifiers).' },
      { timestamp: '22:00 - 29:05', topic: 'Indicator Templates Intro', details: 'Technical deep dive into indicator settings: Method (manual/scripted), frequency, and results.' }
    ],
    keyConcepts: [
      'Control Lifecycle (Draft -> Attest -> Review -> Monitor -> Retire)',
      'Attestation Survey',
      'Sync with Entity Owner',
      'Control Compliance Status',
      'Control Owner vs Auditor Roles'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_compliance_control', description: 'Primary table for individual control instances' },
      { tableOrRole: 'Control Owner', description: 'Responsible for implementing and attesting to the control' },
      { tableOrRole: 'Compliance Admin', description: 'Verifies evidence during Review state before moving to Monitor' }
    ],
    examInterviewTakeaway: 'When a control evidence survey is verified by a Compliance Admin in the "Review" stage, transitioning it to "Monitor" marks the control as Compliant.',
    quizQuestion: {
      question: 'In which state does a ServiceNow Control record sit when an end-user is actively filling out an evidence survey?',
      options: ['Draft', 'Attest', 'Review', 'Monitor'],
      correctIndex: 1,
      explanation: 'In the "Attest" state, ServiceNow sends attestation survey tasks to the control owner to answer questions and attach evidence.'
    }
  },
  {
    id: 6,
    title: 'Video 6: Control Indicators for Automated Compliance',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '17 mins',
    summary: 'Automating compliance monitoring with Control Indicators, 360° views, methods (Manual, Basic, Scripted), schedules, and target types.',
    minuteByMinute: [
      { timestamp: '0:00 - 2:00', topic: 'Shift to Automated Monitoring', details: 'Replacing manual emails/spreadsheets with continuous indicator templates in Compliance Workspace.' },
      { timestamp: '2:00 - 6:00', topic: 'Control Lifecycle & 360° View', details: 'Linking indicator templates to Control Objectives, Citations, and Policies; exploring the 360° view visualization.' },
      { timestamp: '6:00 - 8:00', topic: 'Indicator Methods', details: 'Comparing Manual (user task), Basic (table query condition), and Scripted (JavaScript logic) indicators.' },
      { timestamp: '8:00 - 10:00', topic: 'Target Types & Evaluation', details: 'Target types: None, Percentage, and Count, determining Pass/Fail thresholds.' },
      { timestamp: '10:00 - 14:00', topic: 'Schedules & Execution', details: 'Configuring collection frequencies, first run dates, and executing indicator tasks across entities.' },
      { timestamp: '14:00 - 17:27', topic: 'Closing Indicator Tasks & Results', details: 'Closing tasks, generating Passed/Failed evidence results, and viewing updated 360° metrics.' }
    ],
    keyConcepts: [
      'Indicator Template (sn_compliance_indicator_template)',
      'Indicator Task (sn_compliance_indicator_task)',
      '3 Methods: Manual, Basic, Scripted',
      'Target Types (None, Percentage, Count)',
      '360° View Visualization'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_compliance_indicator_template', description: 'Defines continuous testing rules for control objectives' },
      { tableOrRole: 'sn_compliance_indicator_task', description: 'Individual scheduled test tasks spawned for specific controls' }
    ],
    examInterviewTakeaway: 'The 3 Indicator Methods are: Manual (user submits proof), Basic (simple table query condition), and Scripted (custom GlideRecord script logic).',
    quizQuestion: {
      question: 'Which Indicator Method should you choose if you need to query multiple related tables via complex GlideRecord logic to test compliance?',
      options: ['Manual', 'Basic', 'Scripted', 'Attestation'],
      correctIndex: 2,
      explanation: 'Scripted indicators allow developers to write custom JavaScript script logic to query complex database relationships and calculate pass/fail status.'
    }
  },
  {
    id: 7,
    title: 'Video 7: Compliance Scoring Logic & Rollup Algorithms',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '15 mins',
    summary: 'Mastering ServiceNow IRM compliance scoring logic, weighted vs non-weighted math formulas, score rollups, and the "Chef & Cooking" analogy.',
    minuteByMinute: [
      { timestamp: '0:00 - 4:00', topic: 'Compliance Data Flow Hierarchy', details: 'Tracking scores from Authority Documents -> Citations -> Control Objectives -> Entities -> Controls.' },
      { timestamp: '4:00 - 6:00', topic: 'Mathematical Formula', details: 'Calculating % compliance: Compliant controls / Total applicable controls.' },
      { timestamp: '6:00 - 7:45', topic: 'Chef & Cooking Analogy', details: 'Explaining control weighting where ingredients represent controls with varying critical impact.' },
      { timestamp: '7:45 - 9:30', topic: 'Weighted Scoring Breakdown', details: 'Why a critical control failure (like "burnt toast") drags the overall compliance percentage down dramatically.' },
      { timestamp: '9:30 - 10:35', topic: 'Non-Weighted (Simple Counting)', details: 'Treating all controls as having equal value regardless of severity.' },
      { timestamp: '10:35 - 15:26', topic: 'Instance Walkthrough & Rollups', details: 'Evaluating 81 controls in a workspace; observing score rollups to Policy and Authority Document levels.' }
    ],
    keyConcepts: [
      'Compliance Score Formula',
      'Weighted Scoring vs Non-Weighted',
      'Burnt Toast Analogy (Critical Control Impact)',
      'Score Rollup to Policy & Authority Document',
      'Compliance Score Scheduled Job'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_compliance_policy', description: 'Receives rolled-up compliance score percentage' },
      { tableOrRole: 'sn_compliance_authority_document', description: 'Displays aggregated compliance across all underlying citations' }
    ],
    examInterviewTakeaway: 'Weighted scoring allows critical controls to carry higher numerical weight—meaning a single critical control failure significantly lowers the rolled-up Policy score.',
    quizQuestion: {
      question: 'What happens when a high-weight control fails under Weighted Compliance Scoring?',
      options: [
        'It has the exact same small impact as a low-weight control',
        'It significantly reduces the rolled-up compliance score for the parent Policy and Authority Document',
        'The system automatically deletes the parent Policy record',
        'It converts the score to a negative percentage'
      ],
      correctIndex: 1,
      explanation: 'Under weighted scoring, controls with higher weight values exert greater mathematical influence on the rolled-up compliance score.'
    }
  },
  {
    id: 8,
    title: 'Video 8: Common Controls & Multi-Entity Inherited Compliance',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '20 mins',
    summary: 'Streamlining compliance across IT, Finance, Sales, and HR using Common Controls with Primary Entity and Reliant Entities.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:00', topic: 'Common Controls Concept', details: 'Testing a central control once and inheriting the result across multiple entities to eliminate duplicate testing.' },
      { timestamp: '3:00 - 6:20', topic: 'Use Case: User Access Review', details: 'Applying a single User Access Review control to IT, Finance, Sales, and HR via Primary vs Reliant Entities.' },
      { timestamp: '6:20 - 8:30', topic: 'Converting Standard to Common Control', details: 'Using the UI Action in Compliance Workspace (available ONLY in Draft or Attest states).' },
      { timestamp: '8:30 - 11:30', topic: 'Managing Reliant Relationships', details: 'Adding Reliant Entities and Entity Types to the newly designated Common Control.' },
      { timestamp: '11:30 - 16:30', topic: '360° View & Compliance Score v2 Job', details: 'Visualizing relationships and confirming how evidence on Primary Entity updates Reliant Entity scores.' },
      { timestamp: '16:30 - 19:47', topic: 'End-to-End Evidence Submission', details: 'Impersonating Able Tutor to submit attestation evidence, approving as admin, moving to Monitor state.' }
    ],
    keyConcepts: [
      'Common Control',
      'Primary Entity vs. Reliant Entities',
      'Standard Control Conversion UI Action',
      'Compliance Score v2 Scheduled Job',
      'Inherited Attestation Results'
    ],
    tablesAndRoles: [
      { tableOrRole: 'Primary Entity', description: 'The main entity where control testing and attestation actually takes place' },
      { tableOrRole: 'Reliant Entities', description: 'Entities that inherit compliance status from the Primary Entity' }
    ],
    examInterviewTakeaway: 'A Standard Control can ONLY be converted to a Common Control when it is in the "Draft" or "Attest" state.',
    quizQuestion: {
      question: 'In which lifecycle states is the "Convert to Common Control" UI Action available on a Control record?',
      options: [
        'Only when the Control is in "Monitor" or "Retired"',
        'Only when the Control is in "Draft" or "Attest"',
        'In any state without restriction',
        'Only after an Audit Engagement is closed'
      ],
      correctIndex: 1,
      explanation: 'ServiceNow restricts converting a standard control to a common control to early lifecycle states: Draft or Attest.'
    }
  },
  {
    id: 9,
    title: 'Video 9: Risk Management Frameworks (RMF) & Risk Library',
    track: 'risk',
    trackLabel: '3. Risk & ARA',
    durationEst: '14 mins',
    summary: 'Introduction to Enterprise Risk Management Frameworks (FISMA, NIST), Risk Library, Risk Frameworks, and Risk Statements.',
    minuteByMinute: [
      { timestamp: '0:00 - 4:00', topic: 'Risk Concept & Business Need', details: 'Defining risk as the probability of negative loss vs calculated reward for business growth.' },
      { timestamp: '4:00 - 8:00', topic: 'Core RMF Components', details: 'Identification (risk universe), Measurement & Assessment, Mitigation, Reporting & Monitoring, Governance.' },
      { timestamp: '8:00 - 10:00', topic: 'Industry Frameworks (FISMA/NIST)', details: 'Benefits of standardized RMFs for supply chain security and asset protection.' },
      { timestamp: '10:00 - 13:41', topic: 'Risk Library & Risk Statements', details: 'Navigating to Risk Library; viewing Risk Frameworks and Risk Statements (which act as reusable templates/menus).' }
    ],
    keyConcepts: [
      'Risk Definition',
      'Risk Universe',
      'Risk Framework (sn_risk_framework)',
      'Risk Statement (sn_risk_definition)',
      'FISMA & NIST Mapping'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_risk_framework', description: 'High-level container for industry risk frameworks' },
      { tableOrRole: 'sn_risk_definition', description: 'Reusable risk statement templates in the Risk Library' }
    ],
    examInterviewTakeaway: 'Risk Statements act as reusable templates ("menu items") in the Risk Library that define risk title, description, category, and default scoring parameters.',
    quizQuestion: {
      question: 'What is the role of a "Risk Statement" in ServiceNow Risk Management?',
      options: [
        'An individual incident ticket logged by a user',
        'A reusable template in the Risk Library used to automatically generate (instantiate) risks across entities',
        'A legal contract signed with external vendors',
        'A static PDF report emailed to auditors'
      ],
      correctIndex: 1,
      explanation: 'Risk Statements serve as master templates defining potential threats. When linked to Entity Types, ServiceNow generates specific Risk instances.'
    }
  },
  {
    id: 10,
    title: 'Video 10: Risk Statements, Instantiation & Financial ALE Math',
    track: 'risk',
    trackLabel: '3. Risk & ARA',
    durationEst: '25 mins',
    summary: 'Classic vs Advanced Risk, Risk Hierarchy & Instantiation, Financial loss formulas (SLE, ARO, ALE), and Risk Rollup & Tolerance.',
    minuteByMinute: [
      { timestamp: '0:00 - 4:00', topic: 'Classic vs Advanced Risk Management', details: 'Classic uses top-down fixed factors (impact/likelihood); Advanced is customizable and bottom-up via risk events.' },
      { timestamp: '4:00 - 7:00', topic: 'Risk Hierarchy & Instantiation', details: 'Connecting an Entity Type to a Risk Statement automatically instantiates specific risk records for all entities.' },
      { timestamp: '7:00 - 11:00', topic: 'Risk Statement Form Fields', details: 'Fields like Name, Description, Framework, and Advanced Risk rollup fields.' },
      { timestamp: '11:00 - 15:00', topic: 'Financial Loss Metrics (SLE, ARO, ALE)', details: 'Defining SLE (Single Loss Expectancy), ARO (Annualized Rate of Occurrence), and ALE (Annualized Loss Expectancy = SLE * ARO).' },
      { timestamp: '15:00 - 19:00', topic: 'Risk Rollup & Organizational Tolerance', details: 'Calculating total risk impact based on underlying entity risks; setting loss thresholds.' },
      { timestamp: '19:00 - 24:42', topic: 'Connecting Risk Statement to Control Objective', details: 'Linking risks to controls and observing background jobs completing record instantiation.' }
    ],
    keyConcepts: [
      'Classic vs Advanced Risk',
      'Risk Instantiation',
      'SLE (Single Loss Expectancy)',
      'ARO (Annualized Rate of Occurrence)',
      'ALE (Annualized Loss Expectancy = SLE * ARO)',
      'Risk Rollup & Tolerance'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_risk_risk', description: 'Individual instantiated risk records assigned to specific entities' },
      { tableOrRole: 'sn_risk.admin', description: 'Admin role required for managing risk statements and instantiation rules' }
    ],
    examInterviewTakeaway: 'The formula for Annualized Loss Expectancy is ALE = SLE * ARO (Single Loss Expectancy multiplied by Annualized Rate of Occurrence).',
    quizQuestion: {
      question: 'If a server breach causes a Single Loss Expectancy (SLE) of $50,000 and has an Annualized Rate of Occurrence (ARO) of 0.2 (once every 5 years), what is the ALE?',
      options: ['$50,000', '$10,000', '$250,000', '$5,000'],
      correctIndex: 1,
      explanation: 'ALE = SLE * ARO = $50,000 * 0.2 = $10,000 per year.'
    }
  },
  {
    id: 11,
    title: 'Video 11: Classic Risk Lifecycle & Response Strategies',
    track: 'risk',
    trackLabel: '3. Risk & ARA',
    durationEst: '13 mins',
    summary: 'Navigating the Classic Risk Lifecycle (Draft, Assess, Respond, Review, Monitor, Retire), Inherent vs Residual risk, and the 4 Risk Response types.',
    minuteByMinute: [
      { timestamp: '0:00 - 2:00', topic: 'Classic Risk States', details: 'Draft -> Assess -> Respond -> Review -> Monitor -> Retire.' },
      { timestamp: '2:00 - 4:00', topic: 'Sync with Entity Owner', details: 'Auto-populating Assessment Responder from the linked Entity.' },
      { timestamp: '4:00 - 6:00', topic: 'Inherent vs Residual Risk', details: 'Inherent Risk = risk before controls; Residual Risk = remaining risk after controls are applied.' },
      { timestamp: '6:00 - 8:00', topic: 'Taking Risk Assessment', details: 'Able Tutor answering impact and likelihood assessment questions.' },
      { timestamp: '8:00 - 10:00', topic: '4 Primary Risk Response Types', details: 'Accept, Avoid, Mitigate, Transfer — creating Risk Response Tasks.' },
      { timestamp: '10:00 - 13:03', topic: 'Review, Monitor & Activity Journal', details: 'Closing response tasks, monitoring with Risk Indicators, tracking in Activity Journal.' }
    ],
    keyConcepts: [
      'Classic Risk Lifecycle',
      'Inherent Risk vs Residual Risk',
      '4 Response Types: Accept, Avoid, Mitigate, Transfer',
      'Risk Response Task (sn_risk_response_task)',
      'Risk Indicators'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_risk_response_task', description: 'Task record generated during the Respond state to execute risk treatment' }
    ],
    examInterviewTakeaway: 'The four primary risk response strategies in ServiceNow GRC are: Accept, Avoid, Mitigate, and Transfer.',
    quizQuestion: {
      question: 'Which risk response strategy involves purchasing cybersecurity insurance or outsourcing operations to a third party?',
      options: ['Accept', 'Avoid', 'Mitigate', 'Transfer'],
      correctIndex: 3,
      explanation: 'Transferring risk passes the financial or operational impact to a third party (e.g. via insurance or contracts).'
    }
  },
  {
    id: 12,
    title: 'Video 12: Advanced Risk Assessment (ARA) Fundamentals',
    track: 'risk',
    trackLabel: '3. Risk & ARA',
    durationEst: '10 mins',
    summary: 'Introduction to Advanced Risk Assessment (ARA), 5 lifecycle steps, system properties, Inherent/Residual/Target risk, and Control Effectiveness.',
    minuteByMinute: [
      { timestamp: '0:00 - 2:50', topic: 'Why Switch to ARA?', details: 'Digitizes full lifecycle, customizable scoring logic, qualitative & quantitative methodologies.' },
      { timestamp: '2:50 - 4:40', topic: '5 Steps in Risk Lifecycle', details: '1. Identification, 2. Analysis, 3. Evaluation, 4. Treatment, 5. Monitoring.' },
      { timestamp: '4:40 - 5:40', topic: 'Enabling ARA System Property', details: 'Enabled via "Migrate to Advanced Risk Assessments" property in instance settings.' },
      { timestamp: '5:40 - 6:35', topic: 'Inherent Risk Calculation', details: 'Baseline risk score derived by multiplying Impact x Likelihood before controls.' },
      { timestamp: '6:35 - 7:25', topic: 'Control Effectiveness Types', details: '3 Control types: Preventive (stops issues), Detective (discovers issues), Corrective (fixes issues).' },
      { timestamp: '7:25 - 9:25', topic: 'Residual & Target Risk', details: 'Residual Risk = remaining risk post-controls; Target Risk = desired risk level after response plan.' }
    ],
    keyConcepts: [
      'Advanced Risk Assessment (ARA)',
      '3 Control Types: Preventive, Detective, Corrective',
      'Inherent Risk, Residual Risk, Target Risk',
      'System Property Migration',
      'Qualitative vs Quantitative ARA'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_risk_advanced', description: 'Scope for Advanced Risk Assessment engine' }
    ],
    examInterviewTakeaway: 'ARA introduces "Target Risk"—the desired risk posture an organization aims to achieve after executing treatment plans—along with 3 control effectiveness types (Preventive, Detective, Corrective).',
    quizQuestion: {
      question: 'What are the three Control Effectiveness categories evaluated under Advanced Risk Assessment?',
      options: [
        'Draft, Review, Retired',
        'Preventive, Detective, Corrective',
        'High, Medium, Low',
        'Manual, Basic, Scripted'
      ],
      correctIndex: 1,
      explanation: 'ARA categorizes control effectiveness into Preventive (stops occurrence), Detective (identifies occurrence), and Corrective (remediates impact).'
    }
  },
  {
    id: 13,
    title: 'Video 13: ARA Workflows & Risk Assessment Methodology (RAM)',
    track: 'risk',
    trackLabel: '3. Risk & ARA',
    durationEst: '30 mins',
    summary: 'Technical walkthrough of RAM configuration in Xanadu release, permanent migration properties, sn_risk.admin role, and scope definition.',
    minuteByMinute: [
      { timestamp: '0:00 - 4:00', topic: '4 Critical Steps for ARA', details: '1. Setting up RAM, 2. Defining Scope, 3. Performing Assessment, 4. Monitoring Results.' },
      { timestamp: '4:00 - 6:20', topic: 'Permanent Migration Warning', details: 'Enabling "Migrate to Advanced Risk Assessments" is a PERMANENT, non-reversible property change!' },
      { timestamp: '6:20 - 19:40', topic: 'Setting Up the RAM', details: 'Requires sn_risk.admin role. Choose Risk vs Object assessment context, configure workflows, business rules, and scoring logic.' },
      { timestamp: '19:40 - 21:30', topic: 'Troubleshooting RAM Publishing Errors', details: 'Common errors when publishing a RAM before defining scoring logic or adding assessment factors.' },
      { timestamp: '21:30 - 30:06', topic: 'Scope Definition & Assessment Initiation', details: 'Selecting Entity Class (e.g. Business Service), linking Entities, defining Assessor, Approver, Reassessment Frequency, pulling Risk Statements.' }
    ],
    keyConcepts: [
      'Risk Assessment Methodology (RAM)',
      'Risk Context vs Object Context',
      'Permanent Migration Property',
      'sn_risk.admin Role',
      'Assessor & Approver Routing'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_risk_advanced_ram', description: 'Table storing Risk Assessment Methodology configurations' },
      { tableOrRole: 'sn_risk.admin', description: 'Required role to create, configure, and publish RAMs' }
    ],
    examInterviewTakeaway: 'The "Migrate to Advanced Risk Assessments" property change is PERMANENT and CANNOT be reversed once enabled!',
    quizQuestion: {
      question: 'What happens when you enable the "Migrate to Advanced Risk Assessments" system property in ServiceNow?',
      options: [
        'It can be toggled on and off at any time without impact',
        'It is a permanent, non-reversible configuration change that shifts the instance to Advanced Risk engine',
        'It automatically deletes all CMDB CI records',
        'It revokes all user roles in the system'
      ],
      correctIndex: 1,
      explanation: 'ServiceNow explicitly warns administrators that migrating to Advanced Risk Assessments is a permanent, non-reversible property change.'
    }
  },
  {
    id: 14,
    title: 'Video 14: Executing Advanced Risk Assessments Step-by-Step',
    track: 'risk',
    trackLabel: '3. Risk & ARA',
    durationEst: '15 mins',
    summary: 'Executing a live risk assessment for "Bond Trading" entity with assessor John Rutak via GRC Workspace, score overrides, and submission troubleshooting.',
    minuteByMinute: [
      { timestamp: '0:00 - 4:00', topic: 'Initiating Assessment & Navigation', details: 'Assessor John Rutak locating tasks via Employee Center and GRC Workspace.' },
      { timestamp: '4:00 - 5:50', topic: 'Inherent Risk Questionnaire', details: 'Answering impact/likelihood questions; observing calculated score (Moderate) and demonstrating manual score overrides.' },
      { timestamp: '5:50 - 6:50', topic: 'Control Assessment & Residual Risk', details: 'When no controls are linked, Residual Risk defaults to calculated Inherent Risk.' },
      { timestamp: '6:50 - 9:00', topic: 'Risk Response Task (Mitigate)', details: 'Selecting Mitigate response, documenting mitigation plan and priority task.' },
      { timestamp: '9:00 - 12:30', topic: 'Managing Issues & Submission Errors', details: 'Handling associated issues; intentionally missing requirements to demonstrate error validation (marking N/A).' },
      { timestamp: '12:30 - 15:10', topic: 'Monitor State & Reassess Function', details: 'Transitioning assessment to Monitor state; using Reassess button for future update cycles.' }
    ],
    keyConcepts: [
      'Assessor Execution Persona (John Rutak)',
      'Inherent Risk Questionnaire',
      'Manual Score Override',
      'Control Assessment Phase',
      'Reassess Function'
    ],
    tablesAndRoles: [
      { tableOrRole: 'John Rutak', description: 'Standard demo persona representing an Entity Owner / Assessor' },
      { tableOrRole: 'Reassess Button', description: 'UI Action allowing assessors to trigger a fresh RAM assessment cycle' }
    ],
    examInterviewTakeaway: 'If no controls are linked to an entity during a RAM assessment, the calculated Residual Risk score defaults to the Inherent Risk score.',
    quizQuestion: {
      question: 'During a RAM assessment, what score is calculated for Residual Risk if NO controls are linked to the assessed Entity?',
      options: [
        'Zero (No Risk)',
        'It automatically defaults to equal the Inherent Risk score',
        'The assessment aborts with a fatal system error',
        'It defaults to the maximum possible score regardless of inherent risk'
      ],
      correctIndex: 1,
      explanation: 'Without controls to mitigate threat, the Residual Risk remaining on the entity equals its Inherent Risk.'
    }
  },
  {
    id: 15,
    title: 'Video 15: Factors in Advanced Risk Assessment (ARA)',
    track: 'risk',
    trackLabel: '3. Risk & ARA',
    durationEst: '21 mins',
    summary: 'In-depth technical guide to Factors (Manual, Automated, Scripted Automated, Group), guidance text, qualitative score transform, and publishing requirements.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:00', topic: 'Concept of Factors', details: 'Factors are questions used to gather evaluation data. 4 Types: Manual, Automated, Scripted Automated, Group.' },
      { timestamp: '3:00 - 4:45', topic: 'Manual Factors', details: 'Subjective human inputs (Choice, Text, Currency, Percentage).' },
      { timestamp: '4:45 - 6:45', topic: 'Automated & Scripted Automated Factors', details: 'Automated fetches real-time table data; Scripted Automated uses JavaScript to pull complex metrics.' },
      { timestamp: '6:45 - 10:00', topic: 'Factor Configuration & Guidance Text', details: 'Setting Factor Contribution (Qualitative vs Quantitative), User Response Type, Display Order, Guidance Text.' },
      { timestamp: '10:00 - 18:15', topic: 'Score Transform & Data Sources', details: 'Converting numeric values into rating intervals (Low, Med, High); applying table filters and aggregations.' },
      { timestamp: '18:15 - 20:30', topic: 'Group Factors', details: 'Combining multiple individual factor responses into a single overall impact score.' },
      { timestamp: '20:30 - 21:47', topic: 'Publishing Requirement Warning', details: 'Factors MUST be set to "Published" state before they can be selected when configuring a RAM!' }
    ],
    keyConcepts: [
      '4 Factor Types (Manual, Automated, Scripted Automated, Group)',
      'Factor Contribution',
      'Guidance Text',
      'Transform Qualitative Score',
      'Factor Published State Requirement'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_risk_advanced_factor', description: 'Table storing assessment questions/factors' }
    ],
    examInterviewTakeaway: 'Factors MUST be set to "Published" state in order to be selected during RAM methodology configuration!',
    quizQuestion: {
      question: 'What state MUST a Factor record be in before it can be added to a Risk Assessment Methodology (RAM)?',
      options: ['Draft', 'Review', 'Published', 'Retired'],
      correctIndex: 2,
      explanation: 'ServiceNow RAM configuration filters for Published factor records. Draft or unpublished factors will not appear in the RAM factor selector.'
    }
  },
  {
    id: 16,
    title: 'Video 16: Audit Management Overview & Core Concepts',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '27 mins',
    summary: 'Sandeep Dutta walkthrough of ServiceNow Audit Management suite, plugins (sn_audit, sn_audit_ws), Native UI vs Audit Workspace, and Observations to Issues.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:28', topic: 'Audit Automation Benefits', details: 'Shifting from reactive to proactive auditing using risk & compliance data.' },
      { timestamp: '3:29 - 6:40', topic: 'Users & Key Activities', details: 'Independent auditors and internal audit teams evaluating control design, testing controls, and tracking observations.' },
      { timestamp: '6:41 - 9:15', topic: '4 Core Audit Objectives', details: 'Risk identification, Effective control design, Control monitoring, Timely deficiency remediation.' },
      { timestamp: '9:16 - 12:08', topic: 'Plugin Installation', details: 'Installing GRC Audit Management (sn_audit) and Audit Management Workspace (sn_audit_ws).' },
      { timestamp: '12:09 - 19:24', topic: 'Native UI vs Audit Workspace', details: 'Native UI for admin tasks; Audit Workspace for daily auditor work, task management, and issue tracking.' },
      { timestamp: '19:25 - 24:39', topic: 'Auditable Units & Audit Lifecycle', details: 'Comparing Compliance vs Audit libraries; executing Planning, Engagements, Evidence Requests, Observations.' },
      { timestamp: '24:40 - 27:29', topic: 'Issue Management & Conclusion', details: 'Transitioning Observations (design failures/missing controls) into rated Issues.' }
    ],
    keyConcepts: [
      'Audit Management Plugins (sn_audit, sn_audit_ws)',
      'Native UI vs Audit Workspace',
      'Auditable Units',
      'Observations -> Issues Workflow',
      '4 Core Audit Objectives'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_audit_engagement', description: 'Stores audit engagement projects' },
      { tableOrRole: 'sn_audit_observation', description: 'Initial auditor findings before escalating to formal Issues' }
    ],
    examInterviewTakeaway: 'Audit findings start as "Observations" (e.g. design failures or missing controls) before being formally rated and converted into "Issues".',
    quizQuestion: {
      question: 'In ServiceNow Audit Management, what artifact is created first during fieldwork before being rated and converted into a formal Issue?',
      options: ['Attestation', 'Observation', 'Citation', 'Entity Class'],
      correctIndex: 1,
      explanation: 'Auditors log Observations during fieldwork. If an observation represents a control deficiency, it is converted into an Issue for tracking remediation.'
    }
  },
  {
    id: 17,
    title: 'Video 17: Audit Engagement Process & Lifecycle Stages',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '23 mins',
    summary: 'In-depth guide to Audit Engagements, 3 pillars, lifecycle stages (Scope, Validate, Fieldwork, Awaiting Approval, Follow-up, Closed), ING prefix, and report templates.',
    minuteByMinute: [
      { timestamp: '0:00 - 1:53', topic: '3 Pillars of Audit Management', details: '1. Create & Plan, 2. Conduct & Report, 3. Follow-up & Close.' },
      { timestamp: '1:53 - 11:15', topic: 'Lifecycle Stages', details: 'Scope -> Validate -> Fieldwork -> Awaiting Approval -> Follow-up -> Closed.' },
      { timestamp: '11:15 - 19:47', topic: 'System Walkthrough & Fields', details: 'Navigating All Engagements (ING prefix), audit types (Internal, SOX, IT), roles (SN Audit Admin/Manager), Schedule tab, Plan vs Actual dates.' },
      { timestamp: '19:52 - 23:00', topic: 'Results, Reporting & Troubleshooting', details: 'Satisfactory vs Inadequate opinions; Word/Classic templates; troubleshooting empty Validate stage due to entity mapping.' }
    ],
    keyConcepts: [
      'Engagement Lifecycle Stages (Scope -> Validate -> Fieldwork -> Awaiting Approval -> Follow-up -> Closed)',
      'ING Numbering Prefix',
      '3 Pillars of Audit',
      'Plan Dates vs Actual Dates',
      'Report Generation'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_audit.admin', description: 'Role managing audit configurations and engagement templates' },
      { tableOrRole: 'INGxxxxxxx', description: 'Standard record number prefix for Audit Engagements' }
    ],
    examInterviewTakeaway: 'The 6 sequential stages of an Audit Engagement are: Scope -> Validate -> Fieldwork -> Awaiting Approval -> Follow-up -> Closed.',
    quizQuestion: {
      question: 'What is the standard record number prefix for Audit Engagement records in ServiceNow?',
      options: ['AUD', 'ING', 'GRC', 'RISK'],
      correctIndex: 1,
      explanation: 'ServiceNow Audit Engagement records are numbered using the "ING" prefix (e.g. ING0010001).'
    }
  },
  {
    id: 18,
    title: 'Video 18: Audit Engagement Walkthrough & Test Plans',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '30 mins',
    summary: 'External audit execution, Validate state auto-populating risk controls, Fieldwork tasks (Walkthrough, Control Test), approver workflows, and Test Templates.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:30', topic: 'External Audit Initiation', details: 'Defining objectives, plan start/end dates, assigning auditors and approvers.' },
      { timestamp: '3:30 - 5:00', topic: 'Validate & Plan State Automation', details: 'Moving record to Validate automatically populates relevant risk controls and test plans based on scoped entities.' },
      { timestamp: '5:00 - 12:00', topic: 'Fieldwork Audit Tasks', details: 'Creating Walkthrough, Control Test, and Interview tasks in Fieldwork state using Audit Admin/Manager/Light roles.' },
      { timestamp: '12:00 - 13:30', topic: 'Approval Workflow', details: 'Impersonating approver Zachary to move engagement into Follow-up state.' },
      { timestamp: '13:30 - 20:15', topic: 'Completion & Report Templates', details: 'Closing requirement checks; generating reports into GRC Knowledge Base via XML/HTML/Script templates.' },
      { timestamp: '20:15 - 29:46', topic: 'Test Plans & Test Templates', details: 'Creating standardized test templates defining Design Expectations vs Operational Expectations; generating Control Tests.' }
    ],
    keyConcepts: [
      'Validate State Auto-Population',
      'Fieldwork Audit Task Types (Walkthrough, Control Test, Interview)',
      'Design Expectations vs Operational Expectations',
      'Test Templates',
      'GRC Knowledge Base Report Export'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_audit_test_plan', description: 'Table defining reusable test procedures for controls' }
    ],
    examInterviewTakeaway: 'Advancing an engagement to "Validate & Plan" state automatically pulls in all linked risk controls and test plans associated with the mapped entities.',
    quizQuestion: {
      question: 'When creating a Test Template for auditing controls, what two expectation types must be defined?',
      options: [
        'High Expectations and Low Expectations',
        'Design Expectations and Operational Expectations',
        'Draft Expectations and Retired Expectations',
        'Internal Expectations and External Expectations'
      ],
      correctIndex: 1,
      explanation: 'Test Templates separate control evaluation into Design Expectations (is the control designed effectively?) and Operational Expectations (is the control operating effectively over time?).'
    }
  },
  {
    id: 19,
    title: 'Video 19: Audit Planning & PPM Integration',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '26 mins',
    summary: 'Systematic audit management using Audit Plans, 6-step planning workflow, PPM Standard integration auto-generating project records, and resource cost tracking.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:45', topic: 'Audit Planning Basics', details: 'Audit plan acts as a project framework for managing multiple engagements (cost control, evidence gathering, scope).' },
      { timestamp: '3:45 - 6:45', topic: '6-Step Planning Workflow', details: '1. Purpose, 2. Risk, 3. Scope, 4. Schedule, 5. Resources, 6. Cost. PPM Standard integration auto-generates projects.' },
      { timestamp: '6:45 - 12:45', topic: 'Instance Walkthrough', details: 'Reviewing Draft state fields (Time Frame, Budget, Resources) and triggering approval requests.' },
      { timestamp: '12:45 - 14:30', topic: 'Engagement Management Rules', details: 'Modifying engagements in Draft/Awaiting Approval/Approved. Parent Plan can only be changed in Scope/Validate/Fieldwork.' },
      { timestamp: '14:30 - 26:07', topic: 'Resource Plans & Workbenches', details: 'Tracking auditor costs via Resource Plans; using Audit Engagement Workbench and Audit Workspace.' }
    ],
    keyConcepts: [
      'Audit Plan (sn_audit_plan)',
      '6 Planning Steps (Purpose, Risk, Scope, Schedule, Resources, Cost)',
      'PPM Standard Integration',
      'Parent Plan Validation Rules',
      'Resource Plans & Cost Tracking'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_audit_plan', description: 'Master plan container grouping multiple audit engagements' },
      { tableOrRole: 'PPM Standard Plugin', description: 'Plugin enabling automatic Project record generation from Audit Plans' }
    ],
    examInterviewTakeaway: 'The 6 steps of the Audit Planning workflow are: Purpose, Risk, Scope, Schedule, Resources, and Cost.',
    quizQuestion: {
      question: 'Which plugin enables ServiceNow to automatically generate Project records when an Audit Engagement moves into Validate or Fieldwork states?',
      options: [
        'Project Portfolio Management (PPM) Standard',
        'Customer Service Management (CSM)',
        'IT Service Management (ITSM) Core',
        'Software Asset Management (SAM)'
      ],
      correctIndex: 0,
      explanation: 'With PPM Standard installed and proper roles assigned, ServiceNow automatically generates project records for audit engagements to track schedule and resources.'
    }
  },
  {
    id: 20,
    title: 'Video 20: Milestones in Audit Management',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '19 mins',
    summary: 'Tracking engagement progress using Milestones, checkpoint best practices, sn_audit.user role, schedule validation rules, and converting audit tasks.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:36', topic: 'Milestone Concept', details: 'Checkpoints that track audit engagement progress and interact with task states to drive completion.' },
      { timestamp: '3:36 - 6:46', topic: 'Best Practices & Implementation Checklist', details: 'Assigning owners with sn_audit.user role, linking tasks, and setting up checkpoints.' },
      { timestamp: '6:46 - 9:11', topic: 'Engagement Scenarios', details: 'Planned vs in-progress audits; accountability gains.' },
      { timestamp: '9:11 - 11:15', topic: 'Troubleshooting Non-Closing Engagements', details: 'Resolving pending tasks or profile role misconfigurations preventing closure.' },
      { timestamp: '11:15 - 19:24', topic: 'Workspace Live Demo & Converting Tasks', details: 'Creating milestones in Audit Workspace; schedule validation rule (due dates MUST fall within engagement start/end); converting open audit tasks into milestones.' }
    ],
    keyConcepts: [
      'Audit Milestone',
      'Schedule Validation Rule',
      'Task-to-Milestone Conversion',
      'sn_audit.user Role',
      'Autocomplete and Close'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_audit_milestone', description: 'Table managing audit checkpoint milestones' }
    ],
    examInterviewTakeaway: 'Milestone due dates MUST fall strictly within the planned start date and planned end date of the parent Audit Engagement.',
    quizQuestion: {
      question: 'What strict validation rule applies to the Due Date of an Audit Milestone in ServiceNow?',
      options: [
        'The due date must be in the past',
        'The due date must fall within the parent engagement’s planned start and end dates',
        'Milestones do not have due dates',
        'The due date must be exactly 365 days after creation'
      ],
      correctIndex: 1,
      explanation: 'ServiceNow enforces schedule validation ensuring all milestone due dates sit within the bounds of the engagement’s planned timeframe.'
    }
  },
  {
    id: 21,
    title: 'Video 21: Digital Evidence Requests Workflow',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '26 mins',
    summary: 'Electronic Evidence Requests replacing email, digital lifecycle, sn_audit.user role, confidentiality restrictions, SharePoint URLs, and reviewer options.',
    minuteByMinute: [
      { timestamp: '0:00 - 4:30', topic: 'Intro to Evidence Requests', details: 'Verifying processes via digital documentation instead of manual email attachments.' },
      { timestamp: '4:30 - 5:45', topic: 'Digital Workflow Benefits', details: 'Electronic requests with immediate document upload capabilities.' },
      { timestamp: '5:45 - 9:00', topic: 'Evidence Request Lifecycle', details: 'Request Initiation -> Collection -> Task Generation -> Evidence Provision -> Review & Approval -> Closure.' },
      { timestamp: '9:00 - 13:15', topic: 'Roles & Confidentiality', details: 'Permissions with sn_audit.user role; restricting document visibility exclusively to assigned users.' },
      { timestamp: '13:15 - 18:45', topic: 'Handling Sensitive Evidence & PII', details: 'Providing direct attachments or secure URLs (SharePoint); adding approvers for confidential PII data.' },
      { timestamp: '18:45 - 26:09', topic: 'Reviewer Options & Stakeholder Duties', details: 'Reviewer actions: Accept, Request Revision, Cancel, Delete. Coordination across 3 lines of defense.' }
    ],
    keyConcepts: [
      'Digital Evidence Request',
      'Evidence Request Lifecycle',
      'Confidentiality & Role Restrictions',
      'SharePoint Secure URLs & PII Approvers',
      '4 Reviewer Actions (Accept, Revision, Cancel, Delete)'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_audit_request', description: 'Table tracking evidence requests and uploaded documentation' },
      { tableOrRole: 'sn_audit.user', description: 'Role required to raise and manage evidence requests' }
    ],
    examInterviewTakeaway: 'During evidence review, the requester has 4 options: Accept, Request Revision, Cancel, or Delete.',
    quizQuestion: {
      question: 'Which reviewer action should an auditor select if an uploaded evidence document is illegible or incomplete?',
      options: ['Accept', 'Request Revision', 'Delete', 'Retire'],
      correctIndex: 1,
      explanation: 'Selecting "Request Revision" sends the task back to the responder with feedback explaining what additional information is needed.'
    }
  },
  {
    id: 22,
    title: 'Video 22: Requesting Evidence Deep Dive & Zurich Release Roles',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '25 mins',
    summary: 'Requesting evidence in Audit Management Workspace, specialized Zurich release roles, 3 creation methods, collection details, and cross-platform capabilities.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:00', topic: 'Zurich Release Specialized Roles', details: 'Shift from legacy sn_audit.user to new specialized roles for evidence responders.' },
      { timestamp: '3:00 - 6:00', topic: 'Audit Management Workspace', details: 'Dashboard navigation, engagement tracking, monitoring tasks and issues.' },
      { timestamp: '6:00 - 9:00', topic: '3 Primary Creation Methods', details: '1. My Evidence module, 2. Engagement record directly, 3. Source tables (Entities/Controls).' },
      { timestamp: '9:00 - 18:00', topic: 'Form Walkthrough & Collection Details', details: 'Fields like requestor, type, source table, reason, due dates; linking data sets and providing instructions.' },
      { timestamp: '18:00 - 25:05', topic: 'Task Automation & Compliance Workspace Triggering', details: 'Clicking "Request Evidence" auto-generates tasks and triggers requests from Compliance Workspace.' }
    ],
    keyConcepts: [
      'Zurich Release Specialized Roles',
      '3 Creation Methods (My Evidence, Engagement, Source Tables)',
      'Evidence Collection Details',
      'Automated Task Generation',
      'Cross-Platform Triggering'
    ],
    tablesAndRoles: [
      { tableOrRole: 'My Evidence Module', description: 'Central workspace hub for creating and tracking evidence tasks' },
      { tableOrRole: 'sn_grc.advanced_evidence_responder', description: 'Specialized role introduced in recent releases for business users' }
    ],
    examInterviewTakeaway: 'Evidence Requests can be created via 3 methods: the My Evidence module, directly within an Engagement record, or from Source Tables (Entities/Controls).',
    quizQuestion: {
      question: 'What are the three primary methods for creating an Evidence Request in ServiceNow Audit Management?',
      options: [
        'Via email, phone call, or physical letter',
        'Through "My Evidence" module, directly inside an Engagement record, or from Source Tables (Entities/Controls)',
        'Only by modifying the CMDB database schema',
        'By running an automated MID Server background script'
      ],
      correctIndex: 1,
      explanation: 'ServiceNow supports creating evidence requests from the My Evidence workspace, from an active Engagement, or directly on GRC source records.'
    }
  },
  {
    id: 23,
    title: 'Video 23: Fulfilling Evidence Requests for Business Users',
    track: 'audit',
    trackLabel: '4. Audit Management',
    durationEst: '18 mins',
    summary: 'Business user guide to fulfilling evidence requests, required roles (sn_grc.business_user), accepting vs reassigning security rules, and revision cycles.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:00', topic: 'Business User Roles', details: 'Prerequisites: sn_grc.business_user or sn_grc.advanced_evidence_responder roles; locating assigned tasks.' },
      { timestamp: '3:00 - 5:45', topic: 'Managing & Reassigning Tasks', details: 'Accepting work vs reassigning to a teammate (reassigning removes original assignee access for security).' },
      { timestamp: '5:45 - 8:30', topic: 'Submitting Evidence', details: 'Shifting to Work in Progress, attaching files, adding SharePoint URLs, submitting for review.' },
      { timestamp: '8:30 - 14:00', topic: 'Auditor Review & Revision Cycle', details: 'Handling auditor feedback, correcting bad URLs, resubmitting for final review.' },
      { timestamp: '14:00 - 17:50', topic: 'Finalizing & Closing Requests', details: 'Providing explanations for missing documentation, auditor acceptance, and closing the parent request.' }
    ],
    keyConcepts: [
      'Business User Roles (sn_grc.business_user)',
      'Task Reassignment Security Rule',
      'Work in Progress State',
      'Revision Cycle',
      'Request Closure'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_grc.business_user', description: 'Lightweight role allowing non-admin business users to complete evidence tasks' }
    ],
    examInterviewTakeaway: 'For security, reassigning an evidence task to another user automatically removes the original assignee’s access to the evidence task.',
    quizQuestion: {
      question: 'What security behavior occurs when a business user reassigns an Evidence Task to another team member?',
      options: [
        'Both users maintain full admin rights forever',
        'The original assignee’s access to the task is automatically revoked for data security',
        'The system deletes the uploaded files',
        'The task is cancelled and sent to the CISO'
      ],
      correctIndex: 1,
      explanation: 'ServiceNow enforces confidentiality by revoking the original assignee’s access as soon as the evidence task is reassigned.'
    }
  },
  {
    id: 24,
    title: 'Video 24: Operational Resilience Application Overview',
    track: 'resilience',
    trackLabel: '5. Operational Resilience',
    durationEst: '13 mins',
    summary: 'Intro to Operational Resilience across IT, HR, and Finance, ship captain analogy (holographic map), 4-stage resilience workflow, and impact tolerance.',
    minuteByMinute: [
      { timestamp: '0:00 - 2:00', topic: 'Operational Resilience Framework', details: 'Building and monitoring resilience across all business functions consistently.' },
      { timestamp: '2:00 - 4:00', topic: 'Ship Captain Analogy', details: 'Siloed IT/HR/Finance departments mapped onto a single "holographic map" to prevent crises.' },
      { timestamp: '4:00 - 8:00', topic: '4-Stage Resilience Workflow', details: '1. Anticipate (identify critical assets), 2. Prevent (establish controls), 3. Respond (recovery plans), 4. Adapt (lessons learned).' },
      { timestamp: '8:00 - 13:27', topic: 'Challenges & Key Features', details: 'Data fragmentation challenges; Importance Assessment (impact tolerance), Scenario Analysis, Service Certification, Vulnerability Tracking.' }
    ],
    keyConcepts: [
      'Operational Resilience Framework',
      '4 Stages: Anticipate, Prevent, Respond, Adapt',
      'Holographic Map Analogy',
      'Importance Assessment (Impact Tolerance)',
      'Scenario Analysis & Service Certification'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_oper_res', description: 'Scope for Operational Resilience application' }
    ],
    examInterviewTakeaway: 'The 4 stages of the Operational Resilience workflow are: Anticipate -> Prevent -> Respond -> Adapt.',
    quizQuestion: {
      question: 'What are the four stages of the ServiceNow Operational Resilience workflow?',
      options: [
        'Draft, Review, Publish, Retire',
        'Anticipate, Prevent, Respond, Adapt',
        'Identify, Measure, Mitigate, Report',
        'Scope, Validate, Fieldwork, Close'
      ],
      correctIndex: 1,
      explanation: 'Operational Resilience follows a continuous cycle: Anticipate risks, Prevent disruptions, Respond to incidents, and Adapt from lessons learned.'
    }
  },
  {
    id: 25,
    title: 'Video 25: Operational Resilience 5-Step Technical Setup',
    track: 'resilience',
    trackLabel: '5. Operational Resilience',
    durationEst: '29 mins',
    summary: '5-step technical setup for Operational Resilience, Pillars, Entity Types, CMDB/CSDM hierarchy, sn_oper_res.admin role, and one-way data flow.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:00', topic: 'Core Concepts & Data Hierarchy', details: 'Pillars (organizational categories) and Entity Types (data classification); CMDB and CSDM flow.' },
      { timestamp: '3:00 - 8:30', topic: 'Roles & Deletion Permissions', details: 'Comparing sn_oper_res.admin vs sn_oper_res.manager (ONLY admins can delete records).' },
      { timestamp: '8:30 - 11:40', topic: 'Steps 1 & 2: Activate Pillars & Entity Types', details: 'Activating pillars (e.g. Service Offering) and mapping entity types (e.g. Business Service).' },
      { timestamp: '11:40 - 17:30', topic: 'Steps 3 & 4: Entity Filters & Profile Generation', details: 'Building filters on CMDB tables; triggering GRC Profile Generation job to populate entities.' },
      { timestamp: '17:30 - 29:27', topic: 'Step 5: Main Node & Node Relationships', details: 'Setting up main node and scripted node relationships; key rule: data flows ONE-WAY from CMDB into Operational Resilience.' }
    ],
    keyConcepts: [
      '5 Setup Steps',
      'Pillars & Entity Types',
      'CMDB / CSDM One-Way Data Flow',
      'GRC Profile Generation Job',
      'sn_oper_res.admin Role'
    ],
    tablesAndRoles: [
      { tableOrRole: 'sn_oper_res.admin', description: 'Only role permitted to delete records in Operational Resilience' },
      { tableOrRole: 'GRC Profile Generation', description: 'Scheduled job required to populate entities from CMDB filters' }
    ],
    examInterviewTakeaway: 'Data flows ONE-WAY from the CMDB into Operational Resilience (CMDB updates flow in, but Op Res changes do not alter CMDB records).',
    quizQuestion: {
      question: 'Which role is uniquely required to DELETE records within the ServiceNow Operational Resilience workspace?',
      options: [
        'sn_oper_res.manager',
        'sn_oper_res.admin',
        'sn_compliance.user',
        'itil'
      ],
      correctIndex: 1,
      explanation: 'ServiceNow restricts record deletion in Operational Resilience exclusively to the sn_oper_res.admin role.'
    }
  },
  {
    id: 26,
    title: 'Video 26: Control Objective Workflows & Staging Drafts',
    track: 'compliance',
    trackLabel: '2. Policy & Compliance',
    durationEst: '25 mins',
    summary: 'Implementing Control Objective Workflows, staging draft records, approval configurations, Major vs Minor revisions, and policy dependencies.',
    minuteByMinute: [
      { timestamp: '0:00 - 3:00', topic: 'Unvetted Edits Problem & Staging Records', details: 'Preventing direct edits to control objectives that disrupt downstream controls. Staging records act as working drafts.' },
      { timestamp: '3:01 - 5:00', topic: 'Prerequisite System Property', details: 'Enabling "Enable Control Objective Workflow" in GRC Policy and Compliance Management scope.' },
      { timestamp: '5:01 - 10:00', topic: 'Approval Configurations', details: 'Creating approval records on Control Objective table (triggered at Review status) specifying group approvals.' },
      { timestamp: '10:01 - 12:30', topic: 'Workflow Lifecycle States', details: 'Draft -> Review (read-only) -> Approved -> Published (active) -> Retired.' },
      { timestamp: '12:31 - 15:15', topic: 'Major vs. Minor Revisions', details: 'Major Revisions force downstream controls back to Draft for re-attestation; Minor Revisions fix cosmetic typos without re-attestation.' },
      { timestamp: '15:16 - 24:53', topic: 'Workspace Demo & Policy Dependencies', details: 'Impersonating Abraham Lincoln to approve; parent policy must be in Draft or Review state before publishing.' }
    ],
    keyConcepts: [
      'Staging Records (Working Drafts)',
      'Enable Control Objective Workflow Property',
      'Major Revisions vs Minor Revisions',
      'Approval Configuration at Review Status',
      'Parent Policy State Dependency'
    ],
    tablesAndRoles: [
      { tableOrRole: 'Enable Control Objective Workflow', description: 'System property that enables governed staging records for control objectives' }
    ],
    examInterviewTakeaway: 'Major Revisions to a Control Objective force all associated downstream Controls back to "Draft" state for re-attestation, whereas Minor Revisions do not.',
    quizQuestion: {
      question: 'What is the key functional difference between a Major Revision and a Minor Revision on a Control Objective?',
      options: [
        'Major Revisions delete all historical records; Minor Revisions restore them',
        'Major Revisions force all associated downstream controls back to "Draft" for re-attestation; Minor Revisions update fields without triggering re-attestation',
        'Minor Revisions require CISO approval; Major Revisions do not require approval',
        'There is no difference; both perform identical operations'
      ],
      correctIndex: 1,
      explanation: 'Major Revisions represent changes in control intent, forcing re-attestation. Minor Revisions fix typos or formatting without invalidating existing attestations.'
    }
  }
];

export interface FlashcardItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const IRM_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    question: 'Does an IRM Implementation Specialist need to memorize regulatory clause texts?',
    answer: 'NO! Practitioners do NOT memorize clauses. They configure Authority Documents and Citations, then link them to reusable Control Objectives and dynamic Entities.',
    category: 'Core Role Philosophy'
  },
  {
    id: 2,
    question: 'How are Controls automatically instantiated on Entities?',
    answer: 'By linking an Entity Type (which groups scoped Entities) to a Control Objective. ServiceNow automatically creates a Control record for every Entity in that Entity Type.',
    category: 'Scoping & Entities'
  },
  {
    id: 3,
    question: 'What happens when an approved Policy is moved to "Retired" state?',
    answer: 'ServiceNow automatically cancels all active Policy Acknowledgement campaigns associated with that policy.',
    category: 'Policy Management'
  },
  {
    id: 4,
    question: 'Who can approve Policy Exception requests?',
    answer: 'Designated approvers/managers. GRC Admin properties prevent requesters from approving their own exception requests.',
    category: 'Policy Exceptions'
  },
  {
    id: 5,
    question: 'What are the 3 Indicator Methods for automated control testing?',
    answer: '1. Manual (user submits proof), 2. Basic (table query condition), 3. Scripted (custom GlideRecord JavaScript logic).',
    category: 'Control Indicators'
  },
  {
    id: 6,
    question: 'What is the formula for Annualized Loss Expectancy (ALE)?',
    answer: 'ALE = SLE * ARO (Single Loss Expectancy multiplied by Annualized Rate of Occurrence).',
    category: 'Risk Management'
  },
  {
    id: 7,
    question: 'What is the difference between Inherent Risk, Residual Risk, and Target Risk in ARA?',
    answer: 'Inherent = Risk before controls. Residual = Remaining risk after controls. Target = Desired risk level after executing risk treatment response.',
    category: 'Advanced Risk Assessment'
  },
  {
    id: 8,
    question: 'What state MUST a Factor be in to be added to a Risk Assessment Methodology (RAM)?',
    answer: 'Published state! Draft or unpublished factors will not appear in the RAM factor selector.',
    category: 'Advanced Risk Assessment'
  },
  {
    id: 9,
    question: 'In Audit Management, what are the 6 stages of an Audit Engagement?',
    answer: 'Scope -> Validate -> Fieldwork -> Awaiting Approval -> Follow-up -> Closed.',
    category: 'Audit Management'
  },
  {
    id: 10,
    question: 'What is the difference between Major and Minor Revisions on Control Objectives?',
    answer: 'Major Revisions force downstream controls back to "Draft" state for re-attestation. Minor Revisions update fields without requiring re-attestation.',
    category: 'Control Objective Workflows'
  }
];

export interface SequentialBridge {
  videoId: number;
  phaseName: 'Scoping & Entities' | 'Policy & Compliance' | 'Risk Framework' | 'Audit Execution' | 'Resilience & Workspaces';
  phaseStep: string;
  prevStepSummary: string;
  thisStepSummary: string;
  nextStepSummary: string;
  eli5Analogy: string;
  servicenowPipeline: {
    input: string;
    process: string;
    output: string;
    table: string;
  };
  simulationData: {
    actionBtn: string;
    initialState: string;
    simulatedState: string;
    resultBadge: string;
    details: string;
  };
}

export const SEQUENTIAL_BRIDGES: Record<number, SequentialBridge> = {
  1: {
    videoId: 1,
    phaseName: 'Scoping & Entities',
    phaseStep: 'Phase 1 • Step 1 of 4',
    prevStepSummary: 'Unstructured GRC Spreadsheets with disconnected asset lists and zero automation.',
    thisStepSummary: 'Define Entities (sn_grc_profile) using Entity Class Rules & Dynamic Filters to automatically map CMDB assets.',
    nextStepSummary: 'Step 2: Define Policies & Control Objectives that apply to these newly scoped Entities.',
    eli5Analogy: 'Imagine buying a home security system: Step 1 is walking through your house and listing every door and window (Entities) so you know what needs protection.',
    servicenowPipeline: {
      input: 'cmdb_ci_appl Table (100 Active Business Applications)',
      process: 'Entity Filter rule runs where active = true & operational_status = 1',
      output: '100 sn_grc_profile Entity Records auto-created with assigned Owners',
      table: 'sn_grc_profile & sn_grc_profile_class'
    },
    simulationData: {
      actionBtn: 'Execute Entity Class Rule Filter',
      initialState: 'Raw CMDB Tables (Unlinked to GRC)',
      simulatedState: '100 Business App Entities Generated',
      resultBadge: 'Entities Active & Scoped',
      details: 'ServiceNow evaluated cmn_location & cmdb_ci_appl. Created 100 Entities, auto-assigned class "Business Application", and established parent-child hierarchy.'
    }
  },
  2: {
    videoId: 2,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 1 of 5',
    prevStepSummary: 'Step 1: Scoped all organizational Entities (assets, servers, applications).',
    thisStepSummary: 'Draft, Review, Approve, and Publish Governance Policies (sn_compliance_policy) to establish mandatory organizational rules.',
    nextStepSummary: 'Step 3: Convert Policy Statements into Control Objectives to auto-generate Controls on Entities.',
    eli5Analogy: 'Step 2 is writing the official house rules (e.g., "All back doors must remain locked at night").',
    servicenowPipeline: {
      input: 'Draft Policy Record (e.g. Password Security Policy)',
      process: 'Approval Workflow triggers -> Policy Owner & Compliance Director approval',
      output: 'Published Policy (State = Published) ready for Control Objective linking',
      table: 'sn_compliance_policy'
    },
    simulationData: {
      actionBtn: 'Publish Policy & Trigger Approval',
      initialState: 'Draft State (Pending Review)',
      simulatedState: 'Published State (Enforced)',
      resultBadge: 'Policy Published',
      details: 'Policy submitted for review. Electronic sign-off recorded. Policy published to Employee Center for employee acknowledgments.'
    }
  },
  3: {
    videoId: 3,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 2 of 5',
    prevStepSummary: 'Step 2: Published the Password & Access Security Policy.',
    thisStepSummary: 'Link Control Objectives to Entity Types so ServiceNow automatically spawns Controls across every Entity.',
    nextStepSummary: 'Step 4: Configure Control Owners, Lifecycles, and Attestation schedules.',
    eli5Analogy: 'If Step 2 is the rule "Lock doors", Step 3 automatically places a smart lock (Control) on every single door (Entity) you mapped in Step 1.',
    servicenowPipeline: {
      input: 'Control Objective "Enforce Multi-Factor Auth" + Entity Type "Critical Apps"',
      process: 'Downstream Generation Engine matches Entity Type items to Objective',
      output: '100 Individual Control Records (sn_compliance_control) created',
      table: 'sn_compliance_control & sn_compliance_m2m_policy_policy_statement'
    },
    simulationData: {
      actionBtn: 'Associate Entity Type to Control Objective',
      initialState: '0 Controls for 100 Entities',
      simulatedState: '100 Active Controls Spawns Automatically',
      resultBadge: '100 Controls Active',
      details: 'Engine matched Entity Type "Critical Apps" (100 Entities) with Objective "MFA Required". Instantly spawned 100 unique Control records.'
    }
  },
  4: {
    videoId: 4,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 3 of 5',
    prevStepSummary: 'Step 3: Auto-generated 100 Controls across Entities.',
    thisStepSummary: 'Manage Control Lifecycles (Draft -> Attest -> Monitor -> Retired) and assign responsible Control Owners.',
    nextStepSummary: 'Step 5: Send automated Attestations (surveys) to Control Owners to test compliance.',
    eli5Analogy: 'Assigning a named security guard to every smart lock and setting up their weekly routine.',
    servicenowPipeline: {
      input: 'Newly spawned Control in Draft state',
      process: 'Assign Control Owner & set Attestation frequency (e.g. Quarterly)',
      output: 'Control transitions to Attest state, triggering Owner Notification',
      table: 'sn_compliance_control'
    },
    simulationData: {
      actionBtn: 'Transition Control to Attest State',
      initialState: 'Draft State (Unassigned Owner)',
      simulatedState: 'Attest State (Owner Notified)',
      resultBadge: 'Control Lifecycle Active',
      details: 'Assigned Owner "IT SecOps Lead". Transitioned state from Draft to Attest. Scheduled recurring attestation engine.'
    }
  },
  5: {
    videoId: 5,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 4 of 5',
    prevStepSummary: 'Step 4: Set Control Owners and scheduled attestation cycles.',
    thisStepSummary: 'Execute Control Attestations (assessment questionnaires) where Owners confirm control operational effectiveness.',
    nextStepSummary: 'Step 6: Upgrade from manual survey attestations to automated continuous Indicators.',
    eli5Analogy: 'Calling each security guard on the phone and asking: "Did you double-check the lock today?"',
    servicenowPipeline: {
      input: 'Attestation Assessment record sent to Control Owner',
      process: 'Owner responds "Yes" + uploads proof attachment in Service Portal',
      output: 'Control status flips to "Compliant" (or "Non-Compliant" if failed)',
      table: 'asmt_assessment_instance & sn_compliance_control'
    },
    simulationData: {
      actionBtn: 'Submit Positive Attestation Response',
      initialState: 'Attestation Pending Response',
      simulatedState: 'Control Compliant (100% Score)',
      resultBadge: 'Compliance Verified',
      details: 'Owner submitted survey with proof screenshot. Control score updated to 100%. Status automatically set to Compliant.'
    }
  },
  6: {
    videoId: 6,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 5 of 5',
    prevStepSummary: 'Step 5: Verified controls manually via owner survey attestations.',
    thisStepSummary: 'Deploy Continuous Automated Indicators (Scripted & Table Query) to test control status 24/7 without human surveys.',
    nextStepSummary: 'Step 7: Automatically handle failed indicators by creating Issues & Remediation Tasks.',
    eli5Analogy: 'Replacing the security guard phone call with an automatic electronic sensor that alerts you instantly if a door is left open.',
    servicenowPipeline: {
      input: 'Indicator Definition (Query sys_user table for active MFA)',
      process: 'Scheduled Job runs indicator script nightly at midnight',
      output: 'Indicator Result = Passed -> Control stays Compliant (or Failed -> Creates Issue)',
      table: 'sn_compliance_indicator & sn_compliance_indicator_result'
    },
    simulationData: {
      actionBtn: 'Execute Automated Indicator Script',
      initialState: 'Manual Verification Only',
      simulatedState: 'Continuous 24/7 Script Monitoring',
      resultBadge: 'Indicator Passed',
      details: 'Script queried sys_user table. Confirmed 98.4% of users have MFA enabled (>95% threshold). Indicator marked Passed.'
    }
  },
  7: {
    videoId: 7,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 5+ (Issue Handling)',
    prevStepSummary: 'Step 6: Indicator script detected an unpatched server (Control Failure).',
    thisStepSummary: 'Automatically generate an Issue (sn_compliance_issue) and Remediation Task to assign fix to IT engineering.',
    nextStepSummary: 'Step 8: Triage and group multiple duplicate issues into a single Master Issue.',
    eli5Analogy: 'When the sensor detects a broken lock, the system automatically creates a repair work order for the locksmith.',
    servicenowPipeline: {
      input: 'Failed Indicator Result or Non-Compliant Attestation',
      process: 'Issue Generation Workflow executes -> Auto-assigns to IT SecOps Group',
      output: 'Issue record created + Remediation Task created with SLA timer',
      table: 'sn_compliance_issue & sn_grc_remediation_task'
    },
    simulationData: {
      actionBtn: 'Generate Issue from Failed Indicator',
      initialState: 'Non-Compliant Control Event',
      simulatedState: 'Issue #ISS00921 Created & Assigned',
      resultBadge: 'Issue SLA Active',
      details: 'System created Issue ISS00921. Linked to Remediation Task. Assigned to SysAdmin team with 7-day SLA resolution window.'
    }
  },
  8: {
    videoId: 8,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 5++ (Issue Triaging)',
    prevStepSummary: 'Step 7: Created individual Issues for failed controls.',
    thisStepSummary: 'Group 50 duplicate server patch issues into 1 Parent Master Issue to streamline IT remediation.',
    nextStepSummary: 'Step 9: Launch Policy Acknowledgment campaigns across employees.',
    eli5Analogy: 'Instead of sending 50 separate repairmen for 50 broken lightbulbs, group them into 1 master maintenance ticket for 1 electrician.',
    servicenowPipeline: {
      input: '50 Individual Issues for missing Windows Server Patches',
      process: 'Issue Triaging Engine groups issues sharing same Root Cause & Entity Type',
      output: '1 Parent Issue created; 50 Child Issues linked and auto-resolved together',
      table: 'sn_compliance_issue'
    },
    simulationData: {
      actionBtn: 'Group 50 Child Issues into Master Issue',
      initialState: '50 Isolated Tickets Cluttering IT',
      simulatedState: '1 Consolidated Parent Issue',
      resultBadge: 'Issues Triaged',
      details: 'Parent Issue created. IT team resolves 1 master ticket, automatically closing all 50 underlying child issues upon verification.'
    }
  },
  9: {
    videoId: 9,
    phaseName: 'Policy & Compliance',
    phaseStep: 'Phase 2 • Step 5+++ (Policy Sign-Off)',
    prevStepSummary: 'Step 8: Cleaned up and triaged compliance issues.',
    thisStepSummary: 'Distribute Policy Acknowledgment campaigns to force workforce sign-offs via Employee Center.',
    nextStepSummary: 'Step 10: Transition from Compliance to the Risk Management Framework (RAM).',
    eli5Analogy: 'Having every student sign an agreement that they read the school rules before attending classes.',
    servicenowPipeline: {
      input: 'Published Acceptable Use Policy + Targeted User Audience',
      process: 'Acknowledgment Campaign Engine pushes task to 5,000 employees',
      output: 'Real-time compliance tracking dashboard (% Signed vs Overdue)',
      table: 'sn_compliance_policy_acknowledgment'
    },
    simulationData: {
      actionBtn: 'Launch Policy Sign-off Campaign',
      initialState: '0 Employees Signed',
      simulatedState: '5,000 Tasks Dispatched to Portal',
      resultBadge: '94% Sign-Off Rate',
      details: 'Campaign dispatched to 5,000 users. Service Portal tracked 4,700 digital signatures within 48 hours.'
    }
  },
  10: {
    videoId: 10,
    phaseName: 'Risk Framework',
    phaseStep: 'Phase 3 • Step 1 of 7',
    prevStepSummary: 'Completed Policy & Compliance Management (Steps 1-9). Now entering Risk Management.',
    thisStepSummary: 'Understand Classic Risk vs. Advanced Risk Assessment (ARA) and calculate Inherent vs. Residual Risk.',
    nextStepSummary: 'Step 11: Configure Advanced Risk Assessment Models (RAM) with multi-factor scoring.',
    eli5Analogy: 'Inherent Risk = Driving a sports car with no brakes or speed limits. Residual Risk = Danger level after installing brakes, airbags, and seatbelts.',
    servicenowPipeline: {
      input: 'Entity (Data Center) + Risk Event (Power Outage)',
      process: 'Inherent Loss ($100k) minus Control Effectiveness Reduction (80%)',
      output: 'Residual Risk Score = $20,000 Net Risk Exposure',
      table: 'sn_risk_risk'
    },
    simulationData: {
      actionBtn: 'Calculate Inherent vs Residual Risk',
      initialState: 'Inherent Exposure: $100,000',
      simulatedState: 'Residual Exposure: $20,000',
      resultBadge: 'Risk Mitigated by 80%',
      details: 'Controls "Backup Generator" and "UPS Battery" were rated Effective, reducing raw inherent risk exposure from $100k down to $20k.'
    }
  },
  11: {
    videoId: 11,
    phaseName: 'Risk Framework',
    phaseStep: 'Phase 3 • Step 2 of 7',
    prevStepSummary: 'Step 10: Introduced Inherent and Residual risk concepts.',
    thisStepSummary: 'Build Risk Assessment Methodologies (RAM) using Qualitative factors, Quantitative $$ values, and Configurable Matrices.',
    nextStepSummary: 'Step 12: Define standardized Risk Statements and Risk Taxonomies.',
    eli5Analogy: 'Creating a custom grading rubric for evaluating earthquake risk vs. ransomware risk.',
    servicenowPipeline: {
      input: 'RAM Definition (Impact x Likelihood + Financial Loss Factor)',
      process: 'Risk Assessment Engine presents tailored wizard to Risk Assessor',
      output: 'Normalized Risk Score (1-25 Scale + Qualitative Rating "High")',
      table: 'sn_risk_advanced_risk_assessment'
    },
    simulationData: {
      actionBtn: 'Run Advanced Risk Assessment Wizard',
      initialState: 'Unrated Entity Risk',
      simulatedState: 'Rated: High (Score 20 / 25)',
      resultBadge: 'RAM Score Calculated',
      details: 'Assessor selected Likelihood = High (4), Financial Impact = $500k (5). RAM Engine calculated total score 20 (High Risk).'
    }
  },
  12: {
    videoId: 12,
    phaseName: 'Risk Framework',
    phaseStep: 'Phase 3 • Step 3 of 7',
    prevStepSummary: 'Step 11: Created the Risk Assessment Methodology (RAM).',
    thisStepSummary: 'Establish Risk Taxonomies and Risk Statements (sn_risk_definition) linked to Entity Types for standardized scoping.',
    nextStepSummary: 'Step 13: Populate the active Risk Register and assign Risk Response Strategies.',
    eli5Analogy: 'A medical diagnostic manual listing all possible diseases so doctors use standard names across all hospitals.',
    servicenowPipeline: {
      input: 'Risk Statement "Unauthorized Cloud Data Access" + Entity Type "AWS Accounts"',
      process: 'Risk Scoping Engine auto-spawns Risk Records across matched entities',
      output: 'Standardized Risk Register populated across all AWS Accounts',
      table: 'sn_risk_definition & sn_risk_risk'
    },
    simulationData: {
      actionBtn: 'Link Risk Statement to Entity Type',
      initialState: '0 Risk Records for AWS Accounts',
      simulatedState: '50 Active Risk Records Generated',
      resultBadge: 'Risk Register Populated',
      details: 'Linked Risk Statement "Data Leakage" to Entity Type "AWS Accounts". Auto-created 50 active Risk records in the Risk Register.'
    }
  },
  13: {
    videoId: 13,
    phaseName: 'Risk Framework',
    phaseStep: 'Phase 3 • Step 4 of 7',
    prevStepSummary: 'Step 12: Standardized Risk Statements across entities.',
    thisStepSummary: 'Manage the active Risk Register and choose response strategies: Accept, Avoid, Mitigate, or Transfer.',
    nextStepSummary: 'Step 14: Monitor risks continuously using Key Risk Indicators (KRIs).',
    eli5Analogy: 'Deciding whether to buy flood insurance (Transfer), build a concrete dam (Mitigate), or move to higher ground (Avoid).',
    servicenowPipeline: {
      input: 'Assessed Risk with Residual Score = High',
      process: 'Risk Response Workflow triggers -> Manager selects "Mitigate"',
      output: 'Risk Treatment Plan created with linked Controls & Milestones',
      table: 'sn_risk_response_task'
    },
    simulationData: {
      actionBtn: 'Select Response Strategy "Mitigate"',
      initialState: 'Unmitigated High Risk',
      simulatedState: 'Risk Response Task Created',
      resultBadge: 'Treatment Active',
      details: 'Selected "Mitigate". Generated Risk Treatment Task to implement Encrypted Database Storage by Q3.'
    }
  },
  14: {
    videoId: 14,
    phaseName: 'Risk Framework',
    phaseStep: 'Phase 3 • Step 5 of 7',
    prevStepSummary: 'Step 13: Selected risk response strategies.',
    thisStepSummary: 'Deploy Key Risk Indicators (KRIs) with Warning/Breach thresholds for early automated risk detection.',
    nextStepSummary: 'Step 15: Aggregate and roll up individual risk scores across organizational hierarchies.',
    eli5Analogy: 'A check-engine light in your car that glows yellow when oil pressure drops before the engine blows up.',
    servicenowPipeline: {
      input: 'KRI "Failed Login Attempts per Hour" (Threshold = 500)',
      process: 'Automated script queries Security Logs every 15 minutes',
      output: 'KRI Result = 850 (Breach!) -> Auto-escalates Risk score to Critical',
      table: 'sn_risk_kri & sn_risk_kri_entry'
    },
    simulationData: {
      actionBtn: 'Simulate KRI Spike Event (850 Logins/hr)',
      initialState: 'KRI Normal (50 Logins/hr)',
      simulatedState: 'KRI Breach Triggered!',
      resultBadge: 'Risk Score Escalated',
      details: 'KRI breached threshold (>500). System automatically raised Risk Rating from Moderate to Critical and notified CISO.'
    }
  },
  15: {
    videoId: 15,
    phaseName: 'Risk Framework',
    phaseStep: 'Phase 3 • Step 6 of 7',
    prevStepSummary: 'Step 14: Automated early risk detection with KRIs.',
    thisStepSummary: 'Roll up risk scores automatically from child assets -> to Applications -> to Business Units -> to Enterprise Level.',
    nextStepSummary: 'Step 16: Visualize top enterprise risks in 5x5 Heatmaps and Executive Dashboards.',
    eli5Analogy: 'A weather radar combining local rainstorms into a single regional hurricane warning.',
    servicenowPipeline: {
      input: '10 Child Server Risk Scores (Low, Medium, High)',
      process: 'Risk Aggregation Engine calculates Max / Weighted Average algorithm',
      output: 'Parent Application Risk Score updated to High',
      table: 'sn_risk_risk & Entity Hierarchy'
    },
    simulationData: {
      actionBtn: 'Trigger Parent Risk Roll-up',
      initialState: 'Isolated Child Risk Scores',
      simulatedState: 'Aggregated Parent Score = High',
      resultBadge: 'Risk Rolled Up',
      details: 'One underlying server experienced a Critical breach. Roll-up engine automatically updated the parent "Payment Gateway App" risk to High.'
    }
  },
  16: {
    videoId: 16,
    phaseName: 'Risk Framework',
    phaseStep: 'Phase 3 • Step 7 of 7',
    prevStepSummary: 'Step 15: Aggregated child risk scores up the hierarchy.',
    thisStepSummary: 'Generate 5x5 Interactive Risk Heatmaps and Executive Dashboards for C-level visibility.',
    nextStepSummary: 'Step 17: Transition to Internal Audit Management for independent verification.',
    eli5Analogy: 'A simple red/yellow/green flight control board showing the airport status at a single glance.',
    servicenowPipeline: {
      input: 'Entire Organizational Risk Register (500 Risks)',
      process: 'Risk Workspace renders 5x5 Matrix (Impact vs Likelihood)',
      output: 'Executive Heatmap highlighting 12 Critical Red-Zone Risks',
      table: 'Risk Workspace Dashboard'
    },
    simulationData: {
      actionBtn: 'Render 5x5 Executive Heatmap',
      initialState: 'Raw Unvisualized Table Data',
      simulatedState: 'Interactive 5x5 Heatmap Matrix',
      resultBadge: 'Executive View Ready',
      details: 'Rendered 5x5 heat matrix. Highlighted 12 Critical risks in top-right Red Quadrant. Enabled 1-click drill-down to root causes.'
    }
  },
  17: {
    videoId: 17,
    phaseName: 'Audit Execution',
    phaseStep: 'Phase 4 • Step 1 of 4',
    prevStepSummary: 'Completed Policy, Compliance, and Risk Management (Steps 1-16). Entering Audit.',
    thisStepSummary: 'Scope Internal/External Audit Engagements (sn_audit_engagement) to independently inspect controls and risks.',
    nextStepSummary: 'Step 18: Build Audit Test Plans and conduct fieldwork sampling.',
    eli5Analogy: 'An independent health inspector visiting a restaurant to check if the kitchen is actually clean.',
    servicenowPipeline: {
      input: 'Audit Universe (Entities, Risks, Controls)',
      process: 'Audit Lead creates Engagement & selects Entities in scope',
      output: 'Audit Engagement record created (Stage = Scope)',
      table: 'sn_audit_engagement'
    },
    simulationData: {
      actionBtn: 'Initiate 2026 SOX Audit Engagement',
      initialState: 'Un-audited Operations',
      simulatedState: 'Engagement ENG00102 Active',
      resultBadge: 'Audit In Scope',
      details: 'Created SOX 2026 Audit Engagement. Added 15 Financial Entities and 45 linked Controls into audit scope.'
    }
  },
  18: {
    videoId: 18,
    phaseName: 'Audit Execution',
    phaseStep: 'Phase 4 • Step 2 of 4',
    prevStepSummary: 'Step 17: Scoped the Audit Engagement and Entities.',
    thisStepSummary: 'Design Audit Test Plans and execute Audit Tasks to sample control design and operational effectiveness.',
    nextStepSummary: 'Step 19: Request and collect audit evidence electronically using the Evidence Engine.',
    eli5Analogy: 'The inspector pulling 10 random food inventory logs to verify expiration dates.',
    servicenowPipeline: {
      input: 'Control Record + Audit Test Plan Template',
      process: 'Auditor conducts sample testing and records Pass/Fail criteria',
      output: 'Audit Test Result recorded with design/operating effectiveness score',
      table: 'sn_audit_test_plan & sn_audit_task'
    },
    simulationData: {
      actionBtn: 'Execute Control Test Plan #TP-992',
      initialState: 'Untested Control Sample',
      simulatedState: 'Test Plan Executed (Passed)',
      resultBadge: 'Control Tested',
      details: 'Auditor sampled 25 user access reviews. Confirmed 25/25 were completed on time. Test Plan rated "Operating Effectively".'
    }
  },
  19: {
    videoId: 19,
    phaseName: 'Audit Execution',
    phaseStep: 'Phase 4 • Step 3 of 4',
    prevStepSummary: 'Step 18: Created Test Plans requiring documentation proof.',
    thisStepSummary: 'Automate Evidence Requests (sn_audit_evidence) to collect screenshots and logs without back-and-forth emails.',
    nextStepSummary: 'Step 20: Document Audit Findings and produce the final Executive Audit Report.',
    eli5Analogy: 'Asking the store manager to upload a photo proving the fire exit is clear instead of waiting for a paper letter.',
    servicenowPipeline: {
      input: 'Audit Test Plan requiring proof of backup logs',
      process: 'System auto-dispatches Evidence Request task to System Admin',
      output: 'Admin uploads PDF -> Evidence attached directly to Audit Record',
      table: 'sn_audit_evidence'
    },
    simulationData: {
      actionBtn: 'Dispatch Automated Evidence Request',
      initialState: 'Email Backlog & Missing Files',
      simulatedState: 'Evidence Attached & Validated',
      resultBadge: 'Evidence Collected',
      details: 'Evidence Request dispatched. Admin attached "Q2_Backup_Log.pdf". System automatically linked evidence to Audit Task.'
    }
  },
  20: {
    videoId: 20,
    phaseName: 'Audit Execution',
    phaseStep: 'Phase 4 • Step 4 of 4',
    prevStepSummary: 'Step 19: Collected and validated electronic audit evidence.',
    thisStepSummary: 'Log Audit Findings, track Management Action Plans, and publish the final Audit Opinion Report.',
    nextStepSummary: 'Step 21: Transition to Operational Resilience and Business Continuity Management.',
    eli5Analogy: 'The health inspector posting the official Grade A certificate on the restaurant front window.',
    servicenowPipeline: {
      input: 'Completed Audit Tasks & Identified Gaps',
      process: 'Auditor records Audit Finding + Management Action Plan',
      output: 'Final Audit Report published; Engagement state set to Closed',
      table: 'sn_audit_finding & sn_audit_report'
    },
    simulationData: {
      actionBtn: 'Publish Final Audit Report & Opinion',
      initialState: 'Fieldwork Stage Complete',
      simulatedState: 'Audit Report Published (Grade A)',
      resultBadge: 'Audit Closed',
      details: 'Logged 1 Minor Finding. Assigned Management Action Plan due in 30 days. Published final Audit Report to Audit Committee.'
    }
  },
  21: {
    videoId: 21,
    phaseName: 'Resilience & Workspaces',
    phaseStep: 'Phase 5 • Step 1 of 6',
    prevStepSummary: 'Completed Audit Execution (Steps 17-20). Entering Operational Resilience.',
    thisStepSummary: 'Map Critical Business Services, Supporting Assets, and Operational Dependencies to withstand severe disruptions.',
    nextStepSummary: 'Step 22: Define Impact Tolerances and execute cyber disruption scenario testing.',
    eli5Analogy: 'An airline identifying that its most critical service is Online Ticket Booking, and mapping every server behind it.',
    servicenowPipeline: {
      input: 'cmdb_ci_service Table (Business Services)',
      process: 'Resilience Mapping engine links Services to CMDB CI dependencies',
      output: 'Operational Resilience Map showing single points of failure',
      table: 'sn_ores_service & CMDB Dependency Map'
    },
    simulationData: {
      actionBtn: 'Map Critical Service Dependencies',
      initialState: 'Unmapped Service Silos',
      simulatedState: 'Resilience Dependency Tree Built',
      resultBadge: 'Dependencies Mapped',
      details: 'Mapped Critical Service "Online Banking". Identified 4 dependent Application Servers, 2 Databases, and 1 Third-Party API.'
    }
  },
  22: {
    videoId: 22,
    phaseName: 'Resilience & Workspaces',
    phaseStep: 'Phase 5 • Step 2 of 6',
    prevStepSummary: 'Step 21: Mapped Critical Business Services and dependencies.',
    thisStepSummary: 'Set Impact Tolerances (max acceptable downtime e.g. 2 hrs) and run Scenario Tests (ransomware, power failure).',
    nextStepSummary: 'Step 23: Integrate Business Continuity Management (BCM) and Recovery Plans.',
    eli5Analogy: 'Testing how long a hospital can operate on emergency generators if the city power grid fails completely.',
    servicenowPipeline: {
      input: 'Critical Service + Defined Impact Tolerance (Max 2 Hours)',
      process: 'Scenario Simulator injects "Ransomware Event on Database"',
      output: 'Estimated Outage = 3.5 Hours -> Breach Alert Triggered!',
      table: 'sn_ores_impact_tolerance & Scenario Testing'
    },
    simulationData: {
      actionBtn: 'Run Ransomware Scenario Simulation',
      initialState: 'Impact Tolerance: 2.0 Hours',
      simulatedState: 'Simulated Outage: 3.5 Hours (BREACH!)',
      resultBadge: 'Tolerance Breached',
      details: 'Simulated ransomware attack. Recovery time (3.5 hrs) exceeded max tolerance (2.0 hrs). Triggered automated BCM Plan activation.'
    }
  },
  23: {
    videoId: 23,
    phaseName: 'Resilience & Workspaces',
    phaseStep: 'Phase 5 • Step 3 of 6',
    prevStepSummary: 'Step 22: Detected an impact tolerance breach in scenario testing.',
    thisStepSummary: 'Build Business Impact Analyses (BIA) and Business Continuity Plans (sn_bcm_plan) to restore operations fast.',
    nextStepSummary: 'Step 24: Unify all IRM modules into Next Experience Configurable Workspaces.',
    eli5Analogy: 'Writing the step-by-step hurricane evacuation and data backup plan for a coastal office building.',
    servicenowPipeline: {
      input: 'Business Impact Analysis (BIA) Results',
      process: 'BCM Planner generates step-by-step Crisis Recovery Plan',
      output: 'Published BCM Plan with assigned Emergency Task Teams',
      table: 'sn_bcm_plan & sn_bcm_bia'
    },
    simulationData: {
      actionBtn: 'Activate BCM Emergency Recovery Plan',
      initialState: 'Draft BCM Plan',
      simulatedState: 'Recovery Plan Active & Dispatched',
      resultBadge: 'BCM Plan Active',
      details: 'Activated "Data Center Failover Plan". Dispatched 12 emergency recovery tasks to IT Infrastructure leads.'
    }
  },
  24: {
    videoId: 24,
    phaseName: 'Resilience & Workspaces',
    phaseStep: 'Phase 5 • Step 4 of 6',
    prevStepSummary: 'Step 23: Created BCM Plans and BIA analyses.',
    thisStepSummary: 'Navigate the Next Experience Compliance & Risk Workspaces for 1-click management and streamlined UX.',
    nextStepSummary: 'Step 25: Build cross-platform automations using Flow Designer & IntegrationHub.',
    eli5Analogy: 'Upgrading from paper filing cabinets to a high-tech mission control cockpit with touchscreens.',
    servicenowPipeline: {
      input: 'Scattered GRC Records across classic forms',
      process: 'Next Experience Workspace unifies views into single-pane UX',
      output: '1-Click Executive Command Center with dynamic widgets',
      table: 'Configurable Workspace Pages'
    },
    simulationData: {
      actionBtn: 'Load Compliance & Risk Workspace UI',
      initialState: 'Classic Form Lists',
      simulatedState: 'Next Experience Cockpit Loaded',
      resultBadge: 'Workspace Active',
      details: 'Loaded Compliance Workspace. Unified Issues, Controls, Attestations, and KRIs into real-time interactive widgets.'
    }
  },
  25: {
    videoId: 25,
    phaseName: 'Resilience & Workspaces',
    phaseStep: 'Phase 5 • Step 5 of 6',
    prevStepSummary: 'Step 24: Standardized user experience in Configurable Workspaces.',
    thisStepSummary: 'Connect ServiceNow IRM to AWS, Jira, and Azure using Flow Designer & IntegrationHub for auto-remediation.',
    nextStepSummary: 'Step 26: Achieve Continuous Monitoring and final exam readiness.',
    eli5Analogy: 'Wiring up automatic alerts so when AWS detects an unencrypted storage bucket, ServiceNow fixes it instantly.',
    servicenowPipeline: {
      input: 'AWS Security Hub Alert (Unencrypted S3 Bucket)',
      process: 'IntegrationHub REST spoke receives webhook -> Flow Designer triggers',
      output: 'Auto-creates Issue + executes Flow script to encrypt bucket',
      table: 'sys_hub_flow & IntegrationHub Spokes'
    },
    simulationData: {
      actionBtn: 'Simulate AWS Security Hub Integration Flow',
      initialState: 'External AWS Cloud Security Event',
      simulatedState: 'Flow Auto-Created & Resolved Issue',
      resultBadge: 'Auto-Remediated',
      details: 'IntegrationHub received AWS Webhook. Flow Designer auto-created Issue ISS0098, ran script to encrypt bucket, and closed ticket.'
    }
  },
  26: {
    videoId: 26,
    phaseName: 'Resilience & Workspaces',
    phaseStep: 'Phase 5 • Step 6 of 6',
    prevStepSummary: 'Step 25: Integrated automated cloud remediation via Flow Designer.',
    thisStepSummary: 'Bring together all 25 building blocks into continuous automated GRC governance and final exam mastery.',
    nextStepSummary: 'Mastery Complete! You are ready for CIS-Risk, CIS-Compliance, or Lead Architect implementation roles.',
    eli5Analogy: 'Graduating from driving school and receiving your master architect license to build enterprise systems.',
    servicenowPipeline: {
      input: 'All 26 Integrated IRM Building Blocks',
      process: 'Continuous Risk & Compliance Monitoring Loop',
      output: 'Self-healing Enterprise Risk & Compliance Architecture',
      table: 'Complete ServiceNow IRM Suite'
    },
    simulationData: {
      actionBtn: 'Verify Complete IRM Governance Loop',
      initialState: 'Learning Sequence Completed',
      simulatedState: '100% ServiceNow IRM Mastery Achieved',
      resultBadge: 'Mastery Certified',
      details: 'All 26 sequential building blocks verified! Entities -> Policies -> Controls -> Indicators -> Risks -> Audits -> Resilience fully connected.'
    }
  }
};

export function IrmPlaylistMastery() {
  const [activeTab, setActiveTab] = useState<'step_player' | 'playlist' | 'flashcards' | 'exam_check' | 'reassurance'>('step_player');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [simulatedStepId, setSimulatedStepId] = useState<number | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedVideoId, setExpandedVideoId] = useState<number | null>(1);

  // Quiz state inside video modules
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<number, number>>({});
  const [showQuizResults, setShowQuizResults] = useState<Record<number, boolean>>({});

  // Flashcards state
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredCardIds, setMasteredCardIds] = useState<number[]>([]);

  // Exam state
  const [examAnswers, setExamAnswers] = useState<Record<number, number>>({});
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);

  // Filter video modules
  const filteredVideos = IRM_PLAYLIST_DATA.filter(v => {
    const matchesTrack = selectedTrack === 'all' || v.track === selectedTrack;
    const matchesSearch =
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.keyConcepts.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
      v.examInterviewTakeaway.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTrack && matchesSearch;
  });

  const handleSelectQuizOption = (videoId: number, optionIndex: number) => {
    setUserQuizAnswers(prev => ({ ...prev, [videoId]: optionIndex }));
    setShowQuizResults(prev => ({ ...prev, [videoId]: true }));
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex(prev => (prev + 1) % IRM_FLASHCARDS.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex(prev => (prev - 1 + IRM_FLASHCARDS.length) % IRM_FLASHCARDS.length);
  };

  const handleToggleMasteredCard = (id: number) => {
    setMasteredCardIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const currentFlashcard = IRM_FLASHCARDS[currentCardIndex];

  // Calculate Exam Score
  const calculateExamScore = () => {
    let correctCount = 0;
    IRM_PLAYLIST_DATA.forEach(v => {
      if (examAnswers[v.id] === v.quizQuestion.correctIndex) {
        correctCount++;
      }
    });
    return {
      score: correctCount,
      total: IRM_PLAYLIST_DATA.length,
      percentage: Math.round((correctCount / IRM_PLAYLIST_DATA.length) * 100)
    };
  };

  const examScore = calculateExamScore();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Mastery Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-indigo-800/40 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono text-xs font-bold flex items-center space-x-1.5">
                <PlayCircle className="w-3.5 h-3.5" />
                <span>27-Video Employer Playlist Fast-Track</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                100% ServiceNow IRM/GRC Coverage
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center space-x-3">
              <span>Interactive Playlist Memorization & Mastery Studio</span>
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Synthesized minute-by-minute from your employer&apos;s 27-video training playlist. Learn key technical concepts, schema linkages, exam takeaways, and test yourself video by video without wasting hours watching endless streams.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15 text-xs space-y-2 shrink-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">Playlist Progress</div>
            <div className="font-bold text-white text-base flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>26/26 Video Summaries Loaded</span>
            </div>
            <div className="text-[11px] text-slate-300">
              Interactive Quizzes & Flashcards Included
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setActiveTab('step_player')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center space-x-2 shadow-sm ${
              activeTab === 'step_player'
                ? 'bg-emerald-400 text-slate-950 ring-2 ring-emerald-300 font-extrabold'
                : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <PlayCircle className="w-4 h-4 text-emerald-900" />
            <span>Guided 26-Step Sequential Player</span>
          </button>

          <button
            onClick={() => setActiveTab('playlist')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'playlist'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Full Topic Catalog (26 Videos Grid)</span>
          </button>

          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'flashcards'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Flashcard Memorization Deck</span>
          </button>

          <button
            onClick={() => setActiveTab('exam_check')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'exam_check'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Knowledge Assessment</span>
          </button>

          <button
            onClick={() => setActiveTab('reassurance')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'reassurance'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-slate-950" />
            <span>&quot;Do I Need to Memorize Clauses?&quot;</span>
          </button>
        </div>
      </div>

      {/* TAB 0: GUIDED 26-STEP SEQUENTIAL PLAYER */}
      {activeTab === 'step_player' && (() => {
        const currentVideo = IRM_PLAYLIST_DATA[activeStepIndex];
        const bridge = SEQUENTIAL_BRIDGES[currentVideo.id] || SEQUENTIAL_BRIDGES[1];
        const isStepCompleted = completedSteps.includes(currentVideo.id);
        const userChoice = userQuizAnswers[currentVideo.id];
        const quizAnswered = showQuizResults[currentVideo.id];
        const isQuizCorrect = userChoice === currentVideo.quizQuestion.correctIndex;
        const isSimulated = simulatedStepId === currentVideo.id;

        const handlePassStep = () => {
          if (!completedSteps.includes(currentVideo.id)) {
            setCompletedSteps(prev => [...prev, currentVideo.id]);
          }
        };

        const phases = [
          { name: 'Scoping & Entities', range: 'Steps 1 - 4', steps: [1, 2, 3, 4] },
          { name: 'Policy & Compliance', range: 'Steps 5 - 9', steps: [5, 6, 7, 8, 9] },
          { name: 'Risk Framework', range: 'Steps 10 - 16', steps: [10, 11, 12, 13, 14, 15, 16] },
          { name: 'Audit Execution', range: 'Steps 17 - 20', steps: [17, 18, 19, 20] },
          { name: 'Resilience & Workspaces', range: 'Steps 21 - 26', steps: [21, 22, 23, 24, 25, 26] }
        ];

        return (
          <div className="space-y-6">
            {/* Top 5-Phase Master Story Arc Visualizer */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <BrainCircuit className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-bold text-white uppercase tracking-wider">
                    ServiceNow IRM Master Story Arc (26-Video End-to-End Sequence)
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/20">
                  {bridge.phaseStep}
                </span>
              </div>

              {/* 5 Phase Progress Pipeline Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {phases.map((p, idx) => {
                  const isCurrentPhase = p.name === bridge.phaseName;
                  const isPastPhase = p.steps.every(sId => completedSteps.includes(sId));

                  let cardStyle = 'bg-slate-800/60 border-slate-700/60 text-slate-400';
                  if (isCurrentPhase) {
                    cardStyle = 'bg-indigo-600/30 border-indigo-400 text-indigo-200 ring-2 ring-indigo-400/50 font-bold';
                  } else if (isPastPhase) {
                    cardStyle = 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300';
                  }

                  return (
                    <div key={idx} className={`p-3 rounded-xl border text-xs space-y-1 transition-all ${cardStyle}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-mono tracking-wider opacity-80">Phase {idx + 1}</span>
                        {isPastPhase ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : isCurrentPhase ? (
                          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                        ) : null}
                      </div>
                      <span className="font-bold block truncate text-[11px]">{p.name}</span>
                      <span className="text-[10px] opacity-75 font-mono block">{p.range}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sequential Control & Navigation Toolbar */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg border border-slate-800 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {currentVideo.trackLabel}
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                      Step {activeStepIndex + 1} of 26
                    </span>
                    {isStepCompleted && (
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Topic Mastered</span>
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg md:text-xl font-bold text-white flex items-center space-x-2">
                    <span>{currentVideo.title}</span>
                  </h2>
                </div>

                {/* Dropdown Jump & Nav Buttons */}
                <div className="flex items-center space-x-2 shrink-0">
                  <select
                    value={activeStepIndex}
                    onChange={e => setActiveStepIndex(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {IRM_PLAYLIST_DATA.map((v, idx) => (
                      <option key={v.id} value={idx}>
                        Step {idx + 1}: {v.title.replace(/Video \d+: /, '')}
                      </option>
                    ))}
                  </select>

                  <button
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex(prev => Math.max(0, prev - 1))}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 text-xs font-bold transition-all flex items-center space-x-1 border border-slate-700"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    <span className="hidden sm:inline">Prev Step</span>
                  </button>

                  <button
                    disabled={activeStepIndex === IRM_PLAYLIST_DATA.length - 1}
                    onClick={() => setActiveStepIndex(prev => Math.min(IRM_PLAYLIST_DATA.length - 1, prev + 1))}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold transition-all flex items-center space-x-1 shadow-sm"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Sequential Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span className="font-semibold flex items-center space-x-1">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>Sequence Progression: {completedSteps.length} / 26 Topics Mastered</span>
                  </span>
                  <span className="font-mono font-bold text-indigo-300">
                    {Math.round(((activeStepIndex + 1) / 26) * 100)}% Through Playlist
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden border border-slate-700/60">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 via-amber-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${((activeStepIndex + 1) / 26) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* PROMINENT SEQUENTIAL BRIDGE & ELI5 ANALOGY CARD */}
            <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-500/30 rounded-2xl p-6 shadow-xl space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-indigo-500/20 pb-4 gap-2">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-xl bg-indigo-600/30 border border-indigo-400/40">
                    <Layers className="w-5 h-5 text-indigo-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">
                      Sequential Chain Linkage: Why Step {activeStepIndex + 1} Comes NOW
                    </h3>
                    <p className="text-xs text-indigo-300 font-medium">
                      How this topic builds directly on the previous step and unlocks the next.
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 font-mono text-xs font-bold text-center">
                  Topic ID #{currentVideo.id}
                </span>
              </div>

              {/* 3-Step Sequential Flow Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    1. PREVIOUS STEP CONTEXT
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {bridge.prevStepSummary}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-indigo-600/20 border border-indigo-400/40 space-y-1 ring-1 ring-indigo-400/30">
                  <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider block flex items-center justify-between">
                    <span>2. THIS STEP OBJECTIVE</span>
                    <span className="text-amber-400 font-bold">Step {activeStepIndex + 1}</span>
                  </span>
                  <p className="text-xs text-white leading-relaxed font-bold">
                    {bridge.thisStepSummary}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    3. NEXT STEP TRANSITION
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {bridge.nextStepSummary}
                  </p>
                </div>
              </div>

              {/* Real-World Analogy (ELI5) Box */}
              <div className="p-4 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-200 space-y-1.5">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-bold text-xs uppercase tracking-wider text-amber-300">
                    Real-World Layman Analogy (Explain Like I&apos;m 5):
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-100 font-normal pl-6 border-l-2 border-amber-400/50">
                  &quot;{bridge.eli5Analogy}&quot;
                </p>
              </div>
            </div>

            {/* INTERACTIVE SERVICENOW WORKFLOW SIMULATOR */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 gap-2">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-bold text-white">
                    Interactive ServiceNow Workflow Simulator (Step #{currentVideo.id})
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  Table: <code className="text-indigo-300">{bridge.servicenowPipeline.table}</code>
                </span>
              </div>

              {/* Data Pipeline Flowchart */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">1. INPUT DATA SOURCE</span>
                  <p className="text-slate-200 font-semibold">{bridge.servicenowPipeline.input}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-indigo-300 block uppercase">2. SERVICENOW ENGINE PROCESS</span>
                  <p className="text-slate-200 font-semibold">{bridge.servicenowPipeline.process}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-emerald-400 block uppercase">3. RECORD OUTPUT CREATED</span>
                  <p className="text-slate-200 font-semibold">{bridge.servicenowPipeline.output}</p>
                </div>
              </div>

              {/* Simulation Controls & Live Visual Output */}
              <div className="pt-2 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-800">
                <button
                  onClick={() => setSimulatedStepId(isSimulated ? null : currentVideo.id)}
                  className={`w-full md:w-auto px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center space-x-2 shadow-md ${
                    isSimulated
                      ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 ring-2 ring-emerald-300'
                      : 'bg-indigo-600 text-white hover:bg-indigo-500'
                  }`}
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{isSimulated ? 'Reset Simulation' : `Run Live Workflow Simulation: "${bridge.simulationData.actionBtn}"`}</span>
                </button>

                {isSimulated && (
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="px-3 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{bridge.simulationData.resultBadge}</span>
                    </span>
                  </div>
                )}
              </div>

              {isSimulated && (
                <div className="p-4 rounded-xl bg-slate-800/90 border border-emerald-500/50 space-y-1.5 animate-fadeIn">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                    ServiceNow Simulation Output Log:
                  </span>
                  <p className="text-xs text-slate-200 font-mono leading-relaxed">
                    {bridge.simulationData.details}
                  </p>
                </div>
              )}
            </div>

            {/* Step Detail Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Core Technical Knowledge & Setup Guide (2 Cols) */}
              <div className="lg:col-span-2 space-y-6">
                {/* 1. Technical Purpose & Conceptual Essence */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center space-x-2 text-indigo-900 font-bold text-sm border-b border-slate-100 pb-3">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                    <span>1. Technical Concept & Practical Purpose in ServiceNow</span>
                  </div>
                  <p className="text-slate-700 text-xs leading-relaxed font-normal bg-indigo-50/40 p-4 rounded-xl border border-indigo-100">
                    {currentVideo.summary}
                  </p>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500">
                      Topic Technical Breakdown & Timeline Notes:
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {currentVideo.minuteByMinute.map((item, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-indigo-950 flex items-center space-x-1.5">
                              <span className="w-2 h-2 rounded-full bg-indigo-600" />
                              <span>{item.topic}</span>
                            </span>
                            <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-white text-slate-600 border border-slate-200">
                              {item.timestamp}
                            </span>
                          </div>
                          <p className="text-slate-600 text-xs leading-relaxed pl-3.5 border-l-2 border-indigo-200">
                            {item.details}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Key Architecture, Tables, Roles & Artifacts */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center space-x-2 text-indigo-900 font-bold text-sm border-b border-slate-100 pb-3">
                    <Layers className="w-5 h-5 text-indigo-600" />
                    <span>2. ServiceNow Data Model & Table Linkages</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                      <span className="text-xs font-bold text-slate-900 flex items-center space-x-1.5">
                        <Building className="w-4 h-4 text-indigo-600" />
                        <span>Tables & System Roles</span>
                      </span>
                      <div className="space-y-2 pt-1">
                        {currentVideo.tablesAndRoles.map((tr, idx) => (
                          <div key={idx} className="p-2 rounded bg-white border border-slate-200 text-xs space-y-0.5">
                            <span className="font-mono font-bold text-indigo-900 block">{tr.tableOrRole}</span>
                            <span className="text-slate-600 text-[11px] block">{tr.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                      <span className="text-xs font-bold text-slate-900 flex items-center space-x-1.5">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span>Core GRC Artifacts</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {currentVideo.keyConcepts.map((concept, idx) => (
                          <span key={idx} className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 font-mono text-[11px] font-bold border border-indigo-100">
                            {concept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pro-Tip Takeaway */}
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center space-x-1.5">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      <span>Architect Field Pro-Tip / Exam Focus:</span>
                    </div>
                    <p className="text-xs font-medium leading-relaxed text-slate-800">
                      {currentVideo.examInterviewTakeaway}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Knowledge Challenge & Flashcard (1 Col) */}
              <div className="space-y-6">
                {/* Scenario Knowledge Challenge */}
                <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                      <HelpCircle className="w-4 h-4" />
                      <span>Step {activeStepIndex + 1} Scenario Quiz</span>
                    </span>
                    {quizAnswered && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        isQuizCorrect ? 'bg-emerald-950 text-emerald-300 border border-emerald-500' : 'bg-rose-950 text-rose-300 border border-rose-500'
                      }`}>
                        {isQuizCorrect ? 'Passed!' : 'Try Again'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-slate-100 leading-relaxed">
                    {currentVideo.quizQuestion.question}
                  </p>

                  <div className="space-y-2 pt-1">
                    {currentVideo.quizQuestion.options.map((opt, optIdx) => {
                      const isSelected = userChoice === optIdx;
                      const isCorrectOpt = optIdx === currentVideo.quizQuestion.correctIndex;

                      let btnStyle = 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750';
                      if (quizAnswered) {
                        if (isCorrectOpt) {
                          btnStyle = 'bg-emerald-950 text-emerald-200 border-emerald-500 font-bold';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-950 text-rose-200 border-rose-500';
                        } else {
                          btnStyle = 'bg-slate-800/40 text-slate-500 border-slate-800';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={quizAnswered}
                          onClick={() => {
                            handleSelectQuizOption(currentVideo.id, optIdx);
                            if (optIdx === currentVideo.quizQuestion.correctIndex) {
                              handlePassStep();
                            }
                          }}
                          className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span className="pr-2">{opt}</span>
                          {quizAnswered && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {quizAnswered && (
                    <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-xs space-y-1.5">
                      <span className="font-bold text-amber-300 block text-[11px] uppercase tracking-wider">
                        Detailed Explanation:
                      </span>
                      <p className="text-slate-300 leading-relaxed text-[11px]">
                        {currentVideo.quizQuestion.explanation}
                      </p>

                      {isQuizCorrect && activeStepIndex < IRM_PLAYLIST_DATA.length - 1 && (
                        <button
                          onClick={() => setActiveStepIndex(prev => prev + 1)}
                          className="w-full mt-2 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center justify-center space-x-1.5 shadow-sm"
                        >
                          <span>Great job! Advance to Step {activeStepIndex + 2}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Quick Active Recall Flashcard */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-xs font-bold text-slate-900 flex items-center space-x-1.5">
                      <BrainCircuit className="w-4 h-4 text-indigo-600" />
                      <span>Step Active Recall Flashcard</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Flip Card</span>
                  </div>

                  {(() => {
                    const stepCard = IRM_FLASHCARDS[activeStepIndex % IRM_FLASHCARDS.length];
                    return (
                      <div
                        onClick={() => setIsFlipped(!isFlipped)}
                        className={`p-6 rounded-xl border cursor-pointer transition-all flex flex-col justify-between space-y-4 min-h-[160px] ${
                          isFlipped
                            ? 'bg-slate-900 text-white border-indigo-500'
                            : 'bg-indigo-50/50 text-slate-900 border-indigo-200 hover:border-indigo-300'
                        }`}
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                          {isFlipped ? 'ANSWER:' : 'ACTIVE RECALL QUESTION:'}
                        </div>
                        <p className="text-xs font-semibold leading-relaxed">
                          {isFlipped ? stepCard.answer : stepCard.question}
                        </p>
                        <div className="text-[10px] text-slate-400 text-center pt-2 border-t border-slate-200/20">
                          Click to {isFlipped ? 'hide' : 'reveal'} technical answer
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Bottom 26-Step Visual Timeline Map */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-900 flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <span>Interactive 26-Step Roadmap (Click any node to jump)</span>
                </span>
                <span className="text-[11px] text-slate-500">
                  {completedSteps.length} / 26 Completed
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 lg:grid-cols-13 gap-2 pt-1">
                {IRM_PLAYLIST_DATA.map((v, idx) => {
                  const isActive = idx === activeStepIndex;
                  const isDone = completedSteps.includes(v.id);

                  let bgStyle = 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
                  if (isActive) {
                    bgStyle = 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-md ring-2 ring-indigo-300';
                  } else if (isDone) {
                    bgStyle = 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold';
                  }

                  return (
                    <button
                      key={v.id}
                      onClick={() => setActiveStepIndex(idx)}
                      className={`p-2 rounded-xl border text-[11px] text-center transition-all flex flex-col items-center justify-center space-y-0.5 ${bgStyle}`}
                    >
                      <span className="font-mono text-[10px] opacity-80">#{v.id}</span>
                      <span className="truncate w-full text-[10px] font-medium">{v.track}</span>
                      {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}

      {/* TAB 1: DIRECT REASSURANCE / PHILOSOPHY ANSWER */}
      {activeTab === 'reassurance' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0">
                <HelpCircle className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Question: &quot;As an IRM guy, do I have to learn all the policies and clauses?&quot;
                </h2>
                <p className="text-xs text-slate-500">
                  Direct answer regarding your role as a ServiceNow Integrated Risk Management (IRM) Consultant / Specialist.
                </p>
              </div>
            </div>

            {/* Direct Answer Banner */}
            <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3">
              <div className="flex items-center space-x-2 text-sm font-bold text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>DIRECT ANSWER: NO, ABSOLUTELY NOT!</span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed">
                As a ServiceNow IRM/GRC practitioner or implementation lead, <strong>you do NOT need to memorize regulatory clauses or legal policy texts</strong> (such as ISO 27001 clauses, HIPAA paragraphs, or Saudi NCA ECC controls line-by-line). 
              </p>
              <p className="text-xs text-slate-800 leading-relaxed">
                The actual regulatory clauses are provided by legal teams, compliance officers, or imported directly via UCF (Unified Compliance Framework) / pre-built Authority Documents into ServiceNow!
              </p>
            </div>

            {/* Role Breakdown Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 space-y-2">
                <div className="font-bold text-xs text-rose-900 flex items-center space-x-2">
                  <X className="w-4 h-4 text-rose-600" />
                  <span>What You DO NOT Need to Do (Not Your Job)</span>
                </div>
                <ul className="text-[11px] text-slate-700 space-y-1.5 list-disc list-inside">
                  <li>Memorizing legal text of HIPAA, GDPR, NIST, or NCA ECC.</li>
                  <li>Writing compliance policies or legal articles from scratch.</li>
                  <li>Deciding whether a company legally passes or fails an audit.</li>
                  <li>Manually auditing every server or database endpoint yourself.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-2">
                <div className="font-bold text-xs text-indigo-900 flex items-center space-x-2">
                  <Check className="w-4 h-4 text-indigo-600" />
                  <span>What You MUST Master (Your Real Job as an IRM Guy)</span>
                </div>
                <ul className="text-[11px] text-slate-700 space-y-1.5 list-disc list-inside">
                  <li><strong>Scoping Mechanics:</strong> How Entity Filters dynamically capture CMDB CIs into Entity Types.</li>
                  <li><strong>Control Instantiation:</strong> Linking Entity Types to Control Objectives to auto-create Controls.</li>
                  <li><strong>Automated Telemetry:</strong> Configuring Indicator Templates (Manual, Basic, Scripted).</li>
                  <li><strong>Lifecycle Governance:</strong> Managing States (Draft, Attest, Review, Monitor, Retire) and Major vs Minor Revisions.</li>
                  <li><strong>Risk Engine:</strong> Understanding RAM setup, SLE/ARO/ALE formulas, and Inherent vs Residual vs Target Risk.</li>
                </ul>
              </div>
            </div>

            {/* Quick Action Button to Jump to Video Sequence */}
            <div className="p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="font-bold text-xs text-amber-300">Ready to Fast-Track the 27 Videos?</div>
                <div className="text-[11px] text-slate-300">Explore the video-by-video sequence below synthesized directly from your PDF.</div>
              </div>
              <button
                onClick={() => setActiveTab('playlist')}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all flex items-center space-x-1.5 shrink-0"
              >
                <span>Start Video Sequence</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE VIDEO-BY-VIDEO SEQUENCE */}
      {activeTab === 'playlist' && (
        <div className="space-y-6">
          {/* Controls & Search Toolbar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search across all 26 video summaries, tables, or exam takeaways..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            {/* Track Filter Dropdown */}
            <select
              value={selectedTrack}
              onChange={e => setSelectedTrack(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All 5 Mastery Tracks (26 Videos)</option>
              <option value="scoping">1. Entities & Scoping (Video 1)</option>
              <option value="compliance">2. Policy & Compliance (Videos 2-8, 26)</option>
              <option value="risk">3. Risk Frameworks & ARA (Videos 9-15)</option>
              <option value="audit">4. Audit Management (Videos 16-23)</option>
              <option value="resilience">5. Operational Resilience (Videos 24-25)</option>
            </select>
          </div>

          {/* Video Module List */}
          <div className="space-y-4">
            {filteredVideos.map(video => {
              const isExpanded = expandedVideoId === video.id;
              const quizAnswered = showQuizResults[video.id];
              const userChoice = userQuizAnswers[video.id];
              const isQuizCorrect = userChoice === video.quizQuestion.correctIndex;

              return (
                <div
                  key={video.id}
                  className={`bg-white border rounded-xl shadow-sm transition-all overflow-hidden ${
                    isExpanded ? 'border-indigo-300 ring-1 ring-indigo-200' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Module Accordion Header */}
                  <div
                    onClick={() => setExpandedVideoId(isExpanded ? null : video.id)}
                    className="p-4 cursor-pointer flex items-center justify-between hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center font-bold text-indigo-700 text-xs shrink-0">
                        #{video.id}
                      </div>

                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                            {video.trackLabel}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{video.durationEst}</span>
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm mt-0.5">{video.title}</h3>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      {quizAnswered && (
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isQuizCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {isQuizCorrect ? 'Quiz Passed' : 'Quiz Failed'}
                        </span>
                      )}
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  {/* Expanded Body Content */}
                  {isExpanded && (
                    <div className="p-5 border-t border-slate-100 bg-slate-50/40 space-y-5 text-xs">
                      {/* Summary */}
                      <div className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-1">
                        <span className="font-bold text-slate-900 text-[11px] uppercase tracking-wider text-indigo-700">Video Overview</span>
                        <p className="text-slate-700 leading-relaxed">{video.summary}</p>
                      </div>

                      {/* Minute-by-Minute Breakdown */}
                      <div className="space-y-2">
                        <span className="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
                          <Clock className="w-4 h-4 text-indigo-600" />
                          <span>Minute-by-Minute Transcript Breakdown:</span>
                        </span>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {video.minuteByMinute.map((item, idx) => (
                            <div key={idx} className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-indigo-900 text-[11px]">{item.topic}</span>
                                <span className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-[10px] text-slate-600 border border-slate-200">
                                  {item.timestamp}
                                </span>
                              </div>
                              <p className="text-slate-600 text-[11px] leading-relaxed">{item.details}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Key Artifacts & Tables */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-2">
                          <span className="font-bold text-slate-900 text-xs flex items-center space-x-1">
                            <Layers className="w-3.5 h-3.5 text-indigo-600" />
                            <span>Key Concepts & Artifacts</span>
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {video.keyConcepts.map((concept, idx) => (
                              <span key={idx} className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[10px] font-bold border border-indigo-100">
                                {concept}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-2">
                          <span className="font-bold text-slate-900 text-xs flex items-center space-x-1">
                            <Building className="w-3.5 h-3.5 text-indigo-600" />
                            <span>Relevant Tables & Roles</span>
                          </span>
                          <div className="space-y-1">
                            {video.tablesAndRoles.map((tr, idx) => (
                              <div key={idx} className="text-[11px] flex items-start space-x-1.5">
                                <span className="font-mono font-bold text-slate-800 shrink-0">{tr.tableOrRole}:</span>
                                <span className="text-slate-600">{tr.description}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Must-Know Takeaway */}
                      <div className="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-950 space-y-1">
                        <span className="font-bold text-[11px] uppercase tracking-wider text-amber-900 flex items-center space-x-1">
                          <Zap className="w-3.5 h-3.5 text-amber-600" />
                          <span>Must-Know Exam & Job Interview Takeaway:</span>
                        </span>
                        <p className="text-xs font-medium text-slate-800">{video.examInterviewTakeaway}</p>
                      </div>

                      {/* Interactive Video Quiz */}
                      <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3 shadow-inner">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                            <HelpCircle className="w-4 h-4" />
                            <span>Video #{video.id} Instant Retention Check</span>
                          </span>
                          {quizAnswered && (
                            <span className={`text-[10px] font-bold ${isQuizCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {isQuizCorrect ? 'Correct Answer!' : 'Incorrect Choice'}
                            </span>
                          )}
                        </div>

                        <p className="text-xs font-semibold text-slate-100">{video.quizQuestion.question}</p>

                        <div className="space-y-2 pt-1">
                          {video.quizQuestion.options.map((opt, optIdx) => {
                            const isSelected = userChoice === optIdx;
                            const isCorrectOpt = optIdx === video.quizQuestion.correctIndex;

                            let buttonStyle = 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750';
                            if (quizAnswered) {
                              if (isCorrectOpt) {
                                buttonStyle = 'bg-emerald-950/80 text-emerald-200 border-emerald-500 font-bold';
                              } else if (isSelected) {
                                buttonStyle = 'bg-rose-950/80 text-rose-200 border-rose-500';
                              } else {
                                buttonStyle = 'bg-slate-800/40 text-slate-500 border-slate-800';
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                disabled={quizAnswered}
                                onClick={() => handleSelectQuizOption(video.id, optIdx)}
                                className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between ${buttonStyle}`}
                              >
                                <span>{opt}</span>
                                {quizAnswered && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />}
                              </button>
                            );
                          })}
                        </div>

                        {quizAnswered && (
                          <div className="p-3 rounded-lg bg-slate-800/90 border border-slate-700 text-[11px] text-slate-300 space-y-1">
                            <span className="font-bold text-amber-300">Explanation:</span>
                            <p className="leading-relaxed">{video.quizQuestion.explanation}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: FLASHCARD MEMORIZATION DECK */}
      {activeTab === 'flashcards' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <BrainCircuit className="w-5 h-5 text-indigo-600" />
                  <span>27-Video Core Terminology Flashcard Deck</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Card {currentCardIndex + 1} of {IRM_FLASHCARDS.length} — Flip to memorize core ServiceNow GRC concepts
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                Mastered: {masteredCardIds.length} / {IRM_FLASHCARDS.length}
              </span>
            </div>

            {/* Interactive Flip Card */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className={`min-h-[240px] p-8 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between shadow-md relative ${
                isFlipped
                  ? 'bg-slate-900 text-white border-indigo-500 ring-2 ring-indigo-400/30'
                  : 'bg-gradient-to-br from-indigo-50 to-slate-50 text-slate-900 border-indigo-200 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  isFlipped ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-100 text-indigo-800'
                }`}>
                  {currentFlashcard.category}
                </span>

                <span className="text-[10px] font-mono text-slate-400">
                  Click card to {isFlipped ? 'see Question' : 'flip for Answer'}
                </span>
              </div>

              <div className="py-6 text-center space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  {isFlipped ? 'ANSWER / TECHNICAL EXPLANATION:' : 'QUESTION:'}
                </div>
                <p className="text-base font-semibold leading-relaxed px-4">
                  {isFlipped ? currentFlashcard.answer : currentFlashcard.question}
                </p>
              </div>

              <div className="text-center text-[10px] opacity-60">
                Tap card to reveal answer
              </div>
            </div>

            {/* Flashcard Controls */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handlePrevCard}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
              >
                Previous Card
              </button>

              <button
                onClick={() => handleToggleMasteredCard(currentFlashcard.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                  masteredCardIds.includes(currentFlashcard.id)
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {masteredCardIds.includes(currentFlashcard.id) ? '✓ Mark as Mastered' : 'Mark as Mastered'}
              </button>

              <button
                onClick={handleNextCard}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors"
              >
                Next Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PLAYLIST KNOWLEDGE ASSESSMENT */}
      {activeTab === 'exam_check' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                  <span>26-Video Comprehensive Knowledge Check</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Test your overall retention across all 26 videos from your employer&apos;s playlist
                </p>
              </div>

              {examSubmitted && (
                <div className="px-4 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold text-xs flex items-center space-x-2">
                  <span>Score: {examScore.score}/{examScore.total} ({examScore.percentage}%)</span>
                </div>
              )}
            </div>

            {/* Questions List */}
            <div className="space-y-6">
              {IRM_PLAYLIST_DATA.map((v, idx) => {
                const selectedOpt = examAnswers[v.id];
                const isCorrect = selectedOpt === v.quizQuestion.correctIndex;

                return (
                  <div key={v.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-900 text-xs">
                        Question #{idx + 1} ({v.title})
                      </span>
                      {examSubmitted && (
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-slate-800">{v.quizQuestion.question}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                      {v.quizQuestion.options.map((opt, optIdx) => {
                        const isChosen = selectedOpt === optIdx;
                        const isAnswerKey = optIdx === v.quizQuestion.correctIndex;

                        let style = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                        if (examSubmitted) {
                          if (isAnswerKey) {
                            style = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                          } else if (isChosen) {
                            style = 'bg-rose-50 border-rose-400 text-rose-900';
                          } else {
                            style = 'bg-white/50 border-slate-200 text-slate-400';
                          }
                        } else if (isChosen) {
                          style = 'bg-indigo-50 border-indigo-500 text-indigo-900 font-bold ring-1 ring-indigo-300';
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={examSubmitted}
                            onClick={() => setExamAnswers(prev => ({ ...prev, [v.id]: optIdx }))}
                            className={`p-3 rounded-lg border text-xs text-left transition-all ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {examSubmitted && (
                      <p className="text-[11px] text-slate-600 bg-white p-3 rounded border border-slate-200">
                        <span className="font-bold text-indigo-900">Explanation:</span> {v.quizQuestion.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-200 flex justify-end space-x-3">
              {examSubmitted ? (
                <button
                  onClick={() => {
                    setExamAnswers({});
                    setExamSubmitted(false);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center space-x-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Assessment</span>
                </button>
              ) : (
                <button
                  onClick={() => setExamSubmitted(true)}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit & View Results</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
