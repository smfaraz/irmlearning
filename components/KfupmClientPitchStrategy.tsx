'use client';

import React, { useState } from 'react';
import {
  Building2,
  Users,
  Shield,
  Zap,
  CheckCircle2,
  AlertTriangle,
  FileText,
  MessageSquare,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Server,
  Layers,
  Award,
  BookOpen,
  Send,
  Copy,
  Check,
  ChevronRight,
  Globe,
  Sliders,
  Database,
  Lock,
  Workflow,
  Download,
  Target
} from 'lucide-react';

interface QnAItem {
  id: string;
  category: 'technical' | 'nca_compliance' | 'architecture' | 'adoption';
  question: string;
  clientPerspective: string;
  recommendedAnswer: string;
  glideScriptTip?: string;
  keyKeywords: string[];
}

const KFUPM_QNA_DATA: QnAItem[] = [
  {
    id: 'qna_nca_ecc',
    category: 'nca_compliance',
    question: 'How does ServiceNow IRM & CAM satisfy Saudi NCA ECC-1:2018 and CSCC regulatory compliance for KFUPM?',
    clientPerspective: 'As a top Saudi university, KFUPM is bound by National Cybersecurity Authority (NCA) Essential Cybersecurity Controls (ECC-1:2018) and SDAIA PDPL. They need proof that ServiceNow can map these specific controls natively.',
    recommendedAnswer: 'We import the official NCA ECC-1:2018 Authority Document into `sn_compliance_authority_document`, breaking down all 5 main domains (Cybersecurity Governance, Defense, Resilience, Third-Party, and Cloud) into Citations. These Citations map directly to pre-configured Control Objectives. When CAM (Continuous Authority Monitoring) is enabled, automated indicators test technical controls (e.g., password policies, encryption, patch levels) continuously, generating real-time NCA compliance heatmaps for university leadership.',
    keyKeywords: ['NCA ECC-1:2018', 'Authority Documents', 'SDAIA PDPL', 'Citations Mapping', 'Real-Time Compliance Heatmap']
  },
  {
    id: 'qna_perf_cmdb',
    category: 'technical',
    question: 'How do you prevent performance degradation on `sn_compliance_control` when evaluating 50,000+ CMDB CIs across KFUPM campuses?',
    clientPerspective: 'Their ServiceNow Platform Architect will worry that auto-generating controls for every laptop, server, and IoT lab device will clutter the database and slow down GlideRecord queries.',
    recommendedAnswer: 'We enforce Scoping discipline using filtered `sn_grc_entity_type` definitions rather than blanket CMDB table binding. For CAM indicators, we utilize asynchronous scheduled jobs (`sys_trigger`) running outside peak university hours, indexed target fields, and delta-evaluation logic (evaluating only CIs modified in the last 24 hours). Furthermore, lightweight Script Indicators query aggregated metric tables rather than scanning raw CMDB records directly.',
    glideScriptTip: `// Asynchronous Delta Indicator Example for High-Volume CIs
var grCI = new GlideRecord('cmdb_ci_server');
grCI.addQuery('sys_updated_on', '>=', gs.daysAgo(1)); // Delta query
grCI.addQuery('install_status', 1); // Operational only
grCI.query();
while (grCI.next()) {
  // Process indicator check asynchronously
}`,
    keyKeywords: ['Asynchronous Processing', 'Delta Evaluation', 'Entity Type Scoping', 'DB Indexing', 'Performance Optimization']
  },
  {
    id: 'qna_cam_vs_manual',
    category: 'architecture',
    question: 'What is the exact architectural difference between standard IRM and Continuous Authority Monitoring (CAM)?',
    clientPerspective: 'ServiceNow specialists know standard IRM relies heavily on manual attestations (users answering questionnaires). They want to know what CAM brings above standard IRM.',
    recommendedAnswer: 'Standard IRM relies on periodic manual control attestations (attestation tasks assigned to users every 90 or 365 days). CAM transforms IRM into a real-time, automated telemetry engine. CAM uses Automated Indicators (`sn_compliance_indicator_task`) connected via APIs and GlideRecord scripts directly to CMDB, SecOps Vulnerability Response, Active Directory/Okta, and Cloud logs (AWS/Azure/GCP). Instead of asking an IT admin "Is SSH disabled?", CAM automatically queries the CI configuration nightly and instantly flips the Control status to Non-Compliant if SSH is opened.',
    keyKeywords: ['Manual Attestation vs Automated Telemetry', 'Automated Indicators', 'API Integrations', 'Real-time Flip', 'Zero-Touch Audit']
  },
  {
    id: 'qna_vrm_research',
    category: 'adoption',
    question: 'How does IRM handle Vendor Risk Management (VRM) for KFUPM\'s international research partners and hardware suppliers?',
    clientPerspective: 'KFUPM collaborates with global universities and buys specialized lab equipment. They need a secure way to evaluate third-party suppliers without giving them internal ServiceNow access.',
    recommendedAnswer: 'We deploy the ServiceNow Vendor Risk Assessment Portal (`sn_vrm`). External research vendors receive secure, tokenized portal access to complete SIG (Standardized Information Gathering) questionnaires and submit SOC2/ISO certificates. These submissions feed directly into KFUPM\'s Vendor Tiering engine (`sn_vrm_tiering`), automatically mapping vendor risks back to university business services in the CMDB.',
    keyKeywords: ['Vendor Risk Portal', 'SIG Questionnaires', 'Vendor Tiering Engine', 'Tokenized External Access', 'Supply Chain Security']
  },
  {
    id: 'qna_data_residency',
    category: 'technical',
    question: 'How do we handle Data Residency and Cloud Hosting requirements for KFUPM under Saudi National Data Management Office (NDMO)?',
    clientPerspective: 'KSA government and educational entities must keep sensitive data within Saudi Arabian borders.',
    recommendedAnswer: 'ServiceNow is hosted within in-country Saudi Arabian datacenters (Riyadh/Jeddah Cloud regions). All IRM data, audit logs, and student privacy records remain strictly within Saudi borders, compliant with NDMO guidelines, SDAIA PDPL, and NCA Cloud Security Controls (CSCC).',
    keyKeywords: ['Saudi Datacenters', 'In-Country Data Residency', 'NDMO Compliance', 'SDAIA PDPL', 'NCA CSCC']
  }
];

export interface DiscoveryQuestionItem {
  id: string;
  category: 'governance' | 'cmdb_scoping' | 'telemetry_cam' | 'vendor_vrm' | 'risk_scoring' | 'organization';
  categoryLabel: string;
  targetRole: string;
  questionTitle: string;
  questionText: string;
  strategicPurpose: string;
  whatToListenFor: string;
  recommendedPositioning: string;
}

export const KFUPM_DISCOVERY_QUESTIONS: DiscoveryQuestionItem[] = [
  {
    id: 'dq_gov_nca',
    category: 'governance',
    categoryLabel: 'Governance & Compliance Scope',
    targetRole: 'CISO / Vice Rector of Cybersecurity',
    questionTitle: 'Scope of Saudi Regulatory Mandates Beyond NCA ECC',
    questionText: 'Which specific Saudi regulatory frameworks beyond NCA ECC-1:2018—such as SDAIA PDPL for student/research privacy, NDMO Data Governance, or NCA CSCC Cloud Security Controls—are currently in immediate scope for your next external audit cycle?',
    strategicPurpose: 'Prevents scope creep early and proves that ServiceNow IRM natively aggregates multiple authority documents into unified control objectives.',
    whatToListenFor: 'Listen for whether they currently maintain separate Excel spreadsheets for each regulator, causing duplicated work and manual error.',
    recommendedPositioning: 'Position ServiceNow Policy & Compliance (`sn_compliance`) as a unified engine where 1 Control Objective satisfies NCA ECC, SDAIA PDPL, and ISO 27001 simultaneously.'
  },
  {
    id: 'dq_gov_evidence',
    category: 'governance',
    categoryLabel: 'Governance & Compliance Scope',
    targetRole: 'Audit Lead / Compliance Manager',
    questionTitle: 'Manual Evidence Collection Effort & Audit Fatigue',
    questionText: 'When an NCA audit or ministry inspection is triggered today, how many person-hours does your team spend manually emailing system owners, gathering screenshots, and consolidating evidence spreadsheets across colleges?',
    strategicPurpose: 'Quantifies the operational friction and labor cost of manual audits to establish immediate ROI for automation.',
    whatToListenFor: 'Frustration around taking 3–4 weeks per audit cycle and chasing 50+ IT administrators across campus for evidence screenshots.',
    recommendedPositioning: 'Pitch ServiceNow CAM (Continuous Authority Monitoring) as the zero-touch alternative that converts manual screenshot requests into automated continuous indicator tasks.'
  },
  {
    id: 'dq_cmdb_health',
    category: 'cmdb_scoping',
    categoryLabel: 'CMDB & Asset Scoping',
    targetRole: 'ServiceNow Platform Architect / CMDB Owner',
    questionTitle: 'CMDB Completeness & Research Asset Criticality Tagging',
    questionText: 'What is the current completeness of KFUPM\'s CMDB? Are High-Performance Computing (HPC) research clusters, student portals, and lab CIs properly tagged with business criticality attributes (`service_classification`, `pci_scoped`, `confidentiality`)?',
    strategicPurpose: 'Evaluates technical readiness for Scoping (`sn_grc_entity_type`) and addresses performance concerns proactively.',
    whatToListenFor: 'Concerns about CMDB data quality or fears that evaluating 50,000+ CIs will cause query slowdowns.',
    recommendedPositioning: 'Reassure the architect that we enforce Entity Type filtering (e.g. scoping Tier-1 production CIs first) to maintain instance speed and sub-2-second transaction times.'
  },
  {
    id: 'dq_cmdb_phasing',
    category: 'cmdb_scoping',
    categoryLabel: 'CMDB & Asset Scoping',
    targetRole: 'IT Operations Director / Platform Lead',
    questionTitle: 'Phase 1 Scoping: Campus-Wide vs. Critical Services Tiering',
    questionText: 'Would KFUPM prefer to enforce GRC control scoping across all 50,000+ campus endpoints immediately, or start Phase 1 with Tier-1 critical business services (e.g., Banner Student Portal, Research Cloud Data Center, Financial ERP)?',
    strategicPurpose: 'Guides the client toward a realistic, phased implementation approach that delivers quick wins in 60 days.',
    whatToListenFor: 'Willingness to adopt a phased rollout vs. unrealistic mandate expectations.',
    recommendedPositioning: 'Recommend starting with Tier-1 Critical Business Services to demonstrate immediate NCA compliance value before expanding campus-wide.'
  },
  {
    id: 'dq_telemetry_tools',
    category: 'telemetry_cam',
    categoryLabel: 'Telemetry & CAM Automation',
    targetRole: 'SecOps Lead / Infrastructure Manager',
    questionTitle: 'Security Ecosystem Telemetry Sources for Automated Indicators',
    questionText: 'What security tools (e.g., Qualys/Tenable vulnerability scanners, CrowdStrike/Defender EDR, Splunk/Sentinel SIEM, Okta/Active Directory) are currently deployed across KFUPM that we can tap into for continuous control validation?',
    strategicPurpose: 'Identifies immediate integration targets for CAM automated indicator scripts (`sn_compliance_indicator_task`).',
    whatToListenFor: 'Names of security tools currently operating in isolation without feeding compliance indicators.',
    recommendedPositioning: 'Explain how ServiceNow Integration Hub and MID Servers query these tools automatically to validate controls (e.g. verifying SSH is disabled or patch thresholds are met).'
  },
  {
    id: 'dq_telemetry_method',
    category: 'telemetry_cam',
    categoryLabel: 'Telemetry & CAM Automation',
    targetRole: 'Integration Architect',
    questionTitle: 'Technical Preference: Scheduled Ingestion vs. Real-Time Webhooks',
    questionText: 'For technical controls requiring automated validation, does KFUPM prefer scheduled nightly GlideRecord/API polling or real-time event-driven webhooks pushing into ServiceNow Integration Hub?',
    strategicPurpose: 'Establishes technical credibility with the architecture team and determines backend design.',
    whatToListenFor: 'Network security preferences, MID Server availability, and API access restrictions.',
    recommendedPositioning: 'Propose asynchronous scheduled jobs (`sys_trigger`) running during off-peak hours as the safest starting point for CMDB evaluation.'
  },
  {
    id: 'dq_vrm_partners',
    category: 'vendor_vrm',
    categoryLabel: 'Third-Party & Vendor Risk',
    targetRole: 'Procurement Director / Vendor Risk Lead',
    questionTitle: 'International Research Partners & Specialized Supplier Risk',
    questionText: 'How does KFUPM currently evaluate and monitor cybersecurity risks for international research university partners, cloud software suppliers, and specialized lab equipment vendors?',
    strategicPurpose: 'Qualifies the requirement for ServiceNow Vendor Risk Management (`sn_vrm`).',
    whatToListenFor: 'Manual PDF questionnaires sent via email, lack of tiering formulas, or untracked vendor contract renewals.',
    recommendedPositioning: 'Introduce the ServiceNow Vendor Risk Portal (`sn_vrm`), allowing external suppliers to securely submit SIG questionnaires and SOC2 reports without needing internal ServiceNow accounts.'
  },
  {
    id: 'dq_vrm_questionnaires',
    category: 'vendor_vrm',
    categoryLabel: 'Third-Party & Vendor Risk',
    targetRole: 'Vendor Risk Analyst / Compliance Specialist',
    questionTitle: 'Standard Questionnaire Frameworks & Vendor Tiering Rules',
    questionText: 'Do you require vendors to complete standard SIG (Standardized Information Gathering) questionnaires, or do you have a custom Saudi higher-education vendor security assessment framework?',
    strategicPurpose: 'Determines the exact questionnaire templates and vendor tiering rules (`sn_vrm_tiering`) to build.',
    whatToListenFor: 'Custom Excel questionnaires or a desire to adopt international SIG templates.',
    recommendedPositioning: 'Demonstrate how ServiceNow VRM imports custom questionnaires or standard SIG templates, automatically calculating vendor risk scores.'
  },
  {
    id: 'dq_risk_methodology',
    category: 'risk_scoring',
    categoryLabel: 'Risk Scoring & Financial Quantification',
    targetRole: 'Chief Risk Officer / Enterprise Risk Manager',
    questionTitle: 'Risk Scoring Methodology: Qualitative 5x5 vs. Financial Loss (ALE)',
    questionText: 'Does KFUPM calculate enterprise risk strictly using standard 5x5 qualitative heatmaps (Impact x Likelihood), or are you adopting Quantitative Risk Modeling (Annual Loss Expectancy in SAR) for high-value research assets?',
    strategicPurpose: 'Determines whether basic Risk Management (`sn_risk`) or Advanced Risk Management (`sn_risk_advanced` / RAM) with monetary formulas is needed.',
    whatToListenFor: 'Executive demand for financial loss quantification in SAR currency for board presentations.',
    recommendedPositioning: 'Showcase ServiceNow Advanced Risk Assessment scorecards featuring side-by-side qualitative risk ratings and monetary loss estimates.'
  },
  {
    id: 'dq_risk_appetite',
    category: 'risk_scoring',
    categoryLabel: 'Risk Scoring & Financial Quantification',
    targetRole: 'Vice Rector / Executive Leadership',
    questionTitle: 'Defined Risk Appetite Thresholds & Automated Escalations',
    questionText: 'What are KFUPM\'s defined Risk Appetite thresholds for research data exposure vs. operational downtime, and what automated escalation triggers should occur when a risk exceeds tolerance?',
    strategicPurpose: 'Positions ServiceNow IRM as an executive decision-support system rather than a passive compliance logger.',
    whatToListenFor: 'Desire for automated notifications to the Rector or CISO when critical risks cross tolerance levels.',
    recommendedPositioning: 'Demonstrate automated Risk Event workflows that automatically trigger GRC Issues and assign remediation tasks with strict SLA timers.'
  },
  {
    id: 'dq_org_owners',
    category: 'organization',
    categoryLabel: 'Organizational Readiness & Adoption',
    targetRole: 'Operational GRC Lead / Change Management',
    questionTitle: 'Control Ownership Across Colleges & Academic Departments',
    questionText: 'Who will serve as Control Owners across different colleges and research centers? Are non-IT department heads accustomed to responding to tasks inside ServiceNow?',
    strategicPurpose: 'Identifies potential user resistance and user experience requirements.',
    whatToListenFor: 'Hesitation that professors or academic department heads won\'t log into complex administrative forms.',
    recommendedPositioning: 'Highlight the Next Experience Employee Service Portal, enabling non-technical users to approve control attestations with simple 1-click interfaces.'
  },
  {
    id: 'dq_org_timeline',
    category: 'organization',
    categoryLabel: 'Organizational Readiness & Adoption',
    targetRole: 'Project Sponsor / Executive Director',
    questionTitle: 'Target Go-Live Audit Deadlines & Executive Success Criteria',
    questionText: 'What is your target go-live deadline for the first live automated NCA audit report, and what specific outcome would make this project an undeniable success for KFUPM leadership?',
    strategicPurpose: 'Locks in executive commitment, aligns on success metrics, and drives sales urgency.',
    whatToListenFor: 'Upcoming NCA audit dates (e.g. Q3/Q4), budget approval cycles, or CISO mandate deadlines.',
    recommendedPositioning: 'Propose a 60-day QuickStart for NCA ECC-1:2018 Policy & Compliance, followed by CAM automation in Phase 2.'
  }
];

interface PitchPersona {
  id: string;
  title: string;
  roleName: string;
  focusArea: string;
  openingHook: string;
  keyArguments: string[];
  recommendedDemoFocus: string;
}

const KFUPM_PITCH_PERSONAS: PitchPersona[] = [
  {
    id: 'ciso_vp_it',
    title: 'CISO / Vice Rector of Digital Transformation',
    roleName: 'Executive Leadership',
    focusArea: 'Executive Visibility, NCA Audit Readiness, Strategic Risk',
    openingHook: 'Your Excellency / CISO, KFUPM is pioneering Saudi Arabia\'s digital research vision. But managing NCA ECC compliance and cyber risks through manual spreadsheets leaves the university exposed during audit cycles. We bring a unified ServiceNow IRM & CAM solution that gives you a single live executive dashboard for all 5 NCA domains.',
    keyArguments: [
      'Real-time NCA ECC-1:2018 & SDAIA PDPL executive compliance scorecards',
      'Automated evidence collection reduces audit preparation effort by up to 80%',
      'Quantifiable financial and operational risk modeling for university assets',
      'Zero-trust vendor risk management for international research suppliers'
    ],
    recommendedDemoFocus: 'Executive Boardroom Risk & NCA Compliance Heatmap Dashboard'
  },
  {
    id: 'grc_director',
    title: 'Head of Governance, Risk & Compliance (GRC)',
    roleName: 'Operational GRC Lead',
    focusArea: 'Policy Management, Control Attestations, GRC Issue Workflows',
    openingHook: 'We understand the challenge of coordinating policy acknowledgements across thousands of faculty members and tracking hundreds of manual control attestations. Our IRM solution automates the full lifecycle—from Policy publishing down to CAPA remediation tasks.',
    keyArguments: [
      'Automated distribution of Policy Acknowledgement tasks to faculty & staff',
      'Centralized regulatory mapping linking ISO 27001, NIST, and NCA to internal policies',
      'Automated GRC Issue generation with strict SLA tracking when controls fail',
      'Unified Audit Management universe eliminating back-and-forth emails'
    ],
    recommendedDemoFocus: 'Policy to Control Objective & Automated Issue Remediation Workflow'
  },
  {
    id: 'sn_architect',
    title: 'Senior ServiceNow Platform Architect',
    roleName: 'Technical Authority',
    focusArea: 'CMDB Integration, Performance, Customization, Scoped Apps',
    openingHook: 'As ServiceNow architects, you want clean, scalable configuration using out-of-the-box scoped applications (`sn_compliance`, `sn_risk`, `sn_vrm`). We don\'t customize core scripts; we leverage native Indicator Engines, CMDB Entity Types, and REST/GlideRecord integration hooks.',
    keyArguments: [
      '100% Native Scoped App implementation maintaining upgradeability',
      'Optimized Entity Type filtering to prevent CMDB query bloat',
      'Asynchronous Indicator task execution keeping transaction response times < 2s',
      'Seamless integration with SecOps Vulnerability Response and IT Service Management'
    ],
    recommendedDemoFocus: 'Entity Generator, Indicator Script Logic, and CMDB CI Binding'
  }
];

export function KfupmClientPitchStrategy() {
  const [activeSubTab, setActiveSubTab] = useState<'pitch_strategy' | 'offering_matrix' | 'personas' | 'qna_guide' | 'discovery_questions' | 'roadmap' | 'proposal_builder'>('pitch_strategy');

  // Discovery Questions State
  const [selectedDqRole, setSelectedDqRole] = useState<string>('all');
  const [dqSearch, setDqSearch] = useState<string>('');
  const [selectedAgendaQuestionIds, setSelectedAgendaQuestionIds] = useState<string[]>([
    'dq_gov_nca',
    'dq_gov_evidence',
    'dq_cmdb_health',
    'dq_telemetry_tools',
    'dq_vrm_partners',
    'dq_risk_methodology'
  ]);
  const [copiedAgenda, setCopiedAgenda] = useState<boolean>(false);
  const [copiedSingleDq, setCopiedSingleDq] = useState<string | null>(null);

  // Proposal Builder State
  const [proposalScope, setProposalScope] = useState<{
    pcm: boolean;
    arm: boolean;
    vrm: boolean;
    bcm: boolean;
    cam: boolean;
    secops: boolean;
    ncaEcc: boolean;
    pdpl: boolean;
  }>({
    pcm: true,
    arm: true,
    vrm: true,
    bcm: false,
    cam: true,
    secops: true,
    ncaEcc: true,
    pdpl: true
  });

  const [copiedProposal, setCopiedProposal] = useState(false);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('ciso_vp_it');
  const [selectedQnaCategory, setSelectedQnaCategory] = useState<string>('all');
  const [qnaSearch, setQnaSearch] = useState<string>('');

  const selectedPersona = KFUPM_PITCH_PERSONAS.find(p => p.id === selectedPersonaId) || KFUPM_PITCH_PERSONAS[0];

  const filteredQna = KFUPM_QNA_DATA.filter(q => {
    const matchesCat = selectedQnaCategory === 'all' || q.category === selectedQnaCategory;
    const matchesSearch =
      q.question.toLowerCase().includes(qnaSearch.toLowerCase()) ||
      q.recommendedAnswer.toLowerCase().includes(qnaSearch.toLowerCase()) ||
      q.keyKeywords.some(k => k.toLowerCase().includes(qnaSearch.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const filteredDiscoveryQuestions = KFUPM_DISCOVERY_QUESTIONS.filter(dq => {
    const matchesCategory = selectedDqRole === 'all' || dq.category === selectedDqRole;
    const matchesSearch =
      dq.questionTitle.toLowerCase().includes(dqSearch.toLowerCase()) ||
      dq.questionText.toLowerCase().includes(dqSearch.toLowerCase()) ||
      dq.targetRole.toLowerCase().includes(dqSearch.toLowerCase()) ||
      dq.strategicPurpose.toLowerCase().includes(dqSearch.toLowerCase()) ||
      dq.recommendedPositioning.toLowerCase().includes(dqSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggleAgendaQuestion = (id: string) => {
    setSelectedAgendaQuestionIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const generateAgendaText = () => {
    const selectedQuestions = KFUPM_DISCOVERY_QUESTIONS.filter(q =>
      selectedAgendaQuestionIds.includes(q.id)
    );

    return `================================================================================
SERVICENOW IRM & CAM DISCOVERY WORKSHOP AGENDA & QUALIFICATION GUIDE
CLIENT: KING FAHD UNIVERSITY OF PETROLEUM & MINERALS (KFUPM)
TARGET: NCA ECC-1:2018, SDAIA PDPL, CAM TELEMETRY & CMDB SCOPING
================================================================================

DISCOVERY WORKSHOP GOAL:
To uncover operational audit pain points, assess CMDB maturity, define telemetry sources for CAM, 
and map regulatory scope across KFUPM campuses and research laboratories.

SELECTED DISCOVERY QUESTIONS FOR CLIENT SESSION (${selectedQuestions.length} TOPICS):

${selectedQuestions
  .map(
    (q, idx) => `${idx + 1}. TOPIC: ${q.questionTitle}
   CATEGORY: ${q.categoryLabel}
   TARGET KFUPM ROLE: ${q.targetRole}
   
   PRIMARY QUESTION:
   "${q.questionText}"

   STRATEGIC INTENT / WHY ASK:
   ${q.strategicPurpose}

   WHAT TO LISTEN FOR:
   ${q.whatToListenFor}

   RECOMMENDED POSITIONING / PITCH RESPONSE:
   ${q.recommendedPositioning}
`
  )
  .join('\n--------------------------------------------------------------------------------\n')}

================================================================================
Prepared for KFUPM Discovery Session by ServiceNow Specialist Lead
================================================================================`;
  };

  const handleCopyAgenda = () => {
    navigator.clipboard.writeText(generateAgendaText());
    setCopiedAgenda(true);
    setTimeout(() => setCopiedAgenda(false), 2500);
  };

  const handleCopySingleQuestion = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSingleDq(id);
    setTimeout(() => setCopiedSingleDq(null), 2000);
  };

  const generateProposalText = () => {
    return `================================================================================
EXECUTIVE SOLUTION PROPOSAL: SERVICENOW IRM & CAM INTEGRATION
CLIENT: KING FAHD UNIVERSITY OF PETROLEUM & MINERALS (KFUPM)
TARGET REGULATORY FRAMEWORKS: Saudi NCA ECC-1:2018, SDAIA PDPL, ISO 27001
================================================================================

1. EXECUTIVE SUMMARY & OBJECTIVES
KFUPM requires a modern, continuous, and automated Integrated Risk Management (IRM) 
and Continuous Authority Monitoring (CAM) platform operating natively within ServiceNow. 
This solution replaces manual audit cycles with real-time compliance telemetry and 
unified risk visibility across all university campuses, research labs, and cloud assets.

2. INCLUDED SOLUTION MODULES:
${proposalScope.pcm ? '• Policy & Compliance Management (sn_compliance) - Authority Docs, Citations, Policy Lifecycle\n' : ''}${proposalScope.cam ? '• Continuous Authority Monitoring (CAM) - Automated Indicators, CMDB Real-time Telemetry\n' : ''}${proposalScope.arm ? '• Advanced Risk Management & RAM (sn_risk_advanced) - Qualitative Heatmaps & ALE Financial Loss\n' : ''}${proposalScope.vrm ? '• Vendor Risk Management (sn_vrm) - Research Vendor Portal & SIG Questionnaires\n' : ''}${proposalScope.bcm ? '• Business Continuity Management (sn_bcm) - BIA, RTO/RPO Calculations for University Operations\n' : ''}${proposalScope.secops ? '• SecOps VR/SIR Integration - Zero-Day Vulnerability to IRM Control Mapping\n' : ''}
3. TARGET REGULATORY FRAMEWORKS MAPPED:
${proposalScope.ncaEcc ? '• Saudi National Cybersecurity Authority (NCA) Essential Cybersecurity Controls (ECC-1:2018)\n' : ''}${proposalScope.pdpl ? '• SDAIA Personal Data Protection Law (PDPL) for Student & Research Data\n' : ''}• ISO/IEC 27001:2022 & NIST SP 800-53 Standards

4. PROPOSED IMPLEMENTATION ARCHITECTURE:
• Native Scoped Applications maintaining 100% ServiceNow upgradeability.
• Dynamic Scoping Engine utilizing sn_grc_entity_type mapped to CMDB CIs (cmdb_ci_server, cmdb_ci_appl, cmdb_ci_service).
• Asynchronous Indicator Task Execution Engine ensuring zero impact on transaction processing.
• In-Country Saudi Arabia Datacenter hosting fully compliant with NDMO Data Residency laws.

5. EXPECTED BUSINESS & OPERATIONAL OUTCOMES:
• 80% Reduction in manual audit evidence collection effort for NCA inspections.
• Real-time, continuous compliance scorecard across all 5 NCA ECC domains.
• Automated GRC Issue remediation workflows with SLA countdown timers.
• Complete visibility over third-party international research vendor security risks.

================================================================================
Prepared by: ServiceNow IRM Solutions Lead
Date: ${new Date().toISOString().slice(0, 10)}
================================================================================`;
  };

  const handleCopyProposal = () => {
    navigator.clipboard.writeText(generateProposalText());
    setCopiedProposal(true);
    setTimeout(() => setCopiedProposal(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner for KFUPM Engagement */}
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-lg border border-emerald-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center space-x-3">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-bold flex items-center space-x-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>Client Profile: KFUPM (Saudi Arabia)</span>
              </span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold">
                ServiceNow Specialists Client
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center space-x-3">
              <span>ServiceNow Full IRM + CAM Client Pitch & Strategy Masterclass</span>
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              How to pitch, architect, and deliver Integrated Risk Management (IRM) and Continuous Authority Monitoring (CAM) to King Fahd University of Petroleum & Minerals (KFUPM), mapped directly to Saudi NCA ECC-1:2018 controls and ServiceNow platform best practices.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15 text-xs space-y-2 shrink-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Target Deliverables</div>
            <div className="font-bold text-white flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>NCA ECC & SDAIA PDPL Mapped</span>
            </div>
            <div className="font-bold text-white flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Full IRM + CAM Telemetry Engine</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setActiveSubTab('pitch_strategy')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'pitch_strategy'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Executive Pitch Strategy</span>
          </button>

          <button
            onClick={() => setActiveSubTab('offering_matrix')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'offering_matrix'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Solution Offering Matrix</span>
          </button>

          <button
            onClick={() => setActiveSubTab('personas')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'personas'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Persona Talking Points</span>
          </button>

          <button
            onClick={() => setActiveSubTab('qna_guide')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'qna_guide'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Technical Q&A Guide</span>
          </button>

          <button
            onClick={() => setActiveSubTab('discovery_questions')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'discovery_questions'
                ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-300/50'
                : 'bg-amber-400/20 text-amber-200 hover:bg-amber-400/30 border border-amber-400/30'
            }`}
          >
            <Target className="w-3.5 h-3.5 text-amber-300" />
            <span>Discovery Questions To Raise</span>
          </button>

          <button
            onClick={() => setActiveSubTab('roadmap')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'roadmap'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>KFUPM 4-Phase Roadmap</span>
          </button>

          <button
            onClick={() => setActiveSubTab('proposal_builder')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'proposal_builder'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Interactive Proposal Generator</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: EXECUTIVE PITCH STRATEGY */}
      {activeSubTab === 'pitch_strategy' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>Core Pitch Narrative: Elevating KFUPM from Manual Audits to Continuous Assurance</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              When speaking with ServiceNow specialists at King Fahd University of Petroleum & Minerals (KFUPM), you must position your team not just as ServiceNow coders, but as <strong>Enterprise Risk Architects & Regulatory Automation Partners</strong> who understand both ServiceNow IRM internals and Saudi Arabian compliance mandates (NCA ECC & SDAIA PDPL).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/50 space-y-2">
                <div className="font-bold text-xs text-amber-900 flex items-center space-x-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>The Problem at KFUPM Today</span>
                </div>
                <ul className="text-[11px] text-slate-700 space-y-1.5 list-disc list-inside">
                  <li>Compliance evidence collected manually in emails & Excel.</li>
                  <li>Audits are point-in-time snapshots that age quickly.</li>
                  <li>No automated link between CMDB CIs and NCA ECC controls.</li>
                  <li>Research supplier risk evaluations take weeks via PDF forms.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-2">
                <div className="font-bold text-xs text-indigo-900 flex items-center space-x-1.5">
                  <Zap className="w-4 h-4 text-indigo-600" />
                  <span>The Solution: Unified IRM + CAM</span>
                </div>
                <ul className="text-[11px] text-slate-700 space-y-1.5 list-disc list-inside">
                  <li>Pre-built NCA ECC-1:2018 & PDPL Authority Documents.</li>
                  <li>Continuous Authority Monitoring (CAM) with automated scripts.</li>
                  <li>Real-time compliance status flipped automatically on failures.</li>
                  <li>Integrated Vendor Risk Portal for international suppliers.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2">
                <div className="font-bold text-xs text-emerald-900 flex items-center space-x-1.5">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>The Value Delivered to KFUPM</span>
                </div>
                <ul className="text-[11px] text-slate-700 space-y-1.5 list-disc list-inside">
                  <li><strong>80% reduction</strong> in audit preparation overhead.</li>
                  <li>Live CISO Executive Dashboard with 5-domain NCA score.</li>
                  <li>100% native ServiceNow scoped apps (Zero technical debt).</li>
                  <li>Compliant with KSA Data Residency & NDMO regulations.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How to Open the Meeting */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              <span>Recommended Verbal Meeting Opener Script</span>
            </h4>
            
            <div className="bg-slate-900 text-slate-100 p-5 rounded-xl border border-slate-800 font-sans text-xs leading-relaxed space-y-3 relative">
              <p className="text-emerald-300 font-mono text-[11px]">
                &quot;Peace be upon you / Good morning team. As KFUPM expands its digital research infrastructure and high-performance computing labs, maintaining full compliance with Saudi Arabia&apos;s NCA Essential Cybersecurity Controls (ECC-1:2018) and SDAIA PDPL becomes a critical strategic imperative.&quot;
              </p>
              <p className="text-slate-300">
                &quot;Right now, most higher education institutions struggle with point-in-time manual audits—spending weeks gathering screenshots before an external NCA audit. We are here to help KFUPM leverage its existing ServiceNow investment to move to <strong>Continuous Authority Monitoring (CAM)</strong>.&quot;
              </p>
              <p className="text-slate-300">
                &quot;By binding your CMDB assets directly to NCA Authority Documents via ServiceNow Scoped Applications (`sn_compliance`, `sn_risk`, `sn_vrm`), your controls will test themselves automatically every night. If a server configuration drifts, ServiceNow instantly catches it, updates your risk score, and issues a CAPA ticket—with zero manual email chasing.&quot;
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SOLUTION OFFERING MATRIX */}
      {activeSubTab === 'offering_matrix' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              <span>What We Offer From Our Side (Architecture & Implementation Deliverables)</span>
            </h3>
            <p className="text-xs text-slate-500">
              When speaking with specialized ServiceNow teams, clearly articulate these 6 concrete technical deliverables:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-indigo-300 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-indigo-900 flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <span>1. Pre-built Saudi NCA ECC & CSCC Framework Pack</span>
                  </span>
                  <span className="text-[10px] font-mono bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-bold">sn_compliance</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  We deliver pre-configured Authority Documents (`sn_compliance_authority_document`) for <strong>NCA ECC-1:2018</strong>, <strong>NCA CSCC</strong>, and <strong>SDAIA PDPL</strong>, complete with pre-mapped Citations and internal Control Objectives.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-emerald-300 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-emerald-900 flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-emerald-600" />
                    <span>2. CAM Automated Telemetry Engine</span>
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">Indicator Engine</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  A library of 50+ out-of-the-box Automated Script Indicators that continuously query CMDB CIs, Qualys/Tenable vulnerability data, Active Directory logs, and Cloud API configurations to evaluate controls automatically.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-amber-300 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-amber-900 flex items-center space-x-2">
                    <Server className="w-4 h-4 text-amber-600" />
                    <span>3. KFUPM CMDB Scoping & Entity Types</span>
                  </span>
                  <span className="text-[10px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">sn_grc_entity_type</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Dynamic scoping rules for university asset classes: High-Performance Computing (HPC) Supercomputers, Student Information Systems (SIS), Financial Payment Gateways, and Research Lab CIs.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-rose-300 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-rose-900 flex items-center space-x-2">
                    <Sliders className="w-4 h-4 text-rose-600" />
                    <span>4. Tailored Advanced Risk Methodology (RAM)</span>
                  </span>
                  <span className="text-[10px] font-mono bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold">sn_risk_advanced</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Qualitative 5x5 Heatmaps paired with Quantitative Annual Loss Expectancy (ALE in SAR/USD) scoring tailored for academic institutions, intellectual property theft, and research data leakage scenarios.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-purple-300 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-purple-900 flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-purple-600" />
                    <span>5. Vendor Risk Portal for International Labs</span>
                  </span>
                  <span className="text-[10px] font-mono bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold">sn_vrm</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Turnkey external Vendor Portal allowing international research partners and cloud vendors to complete SIG questionnaires, upload SOC2 reports, and receive automated risk tiering.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-cyan-300 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-cyan-900 flex items-center space-x-2">
                    <Award className="w-4 h-4 text-cyan-600" />
                    <span>6. CISO Boardroom Executive Dashboards</span>
                  </span>
                  <span className="text-[10px] font-mono bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded font-bold">Workspace & Analytics</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Real-time Next Experience Workspaces providing executive heatmaps, NCA domain compliance percentages, active GRC issues, and remediation SLA trends.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: PERSONA TALKING POINTS */}
      {activeSubTab === 'personas' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  <span>Persona-Based Conversation Guide for KFUPM Stakeholders</span>
                </h3>
                <p className="text-xs text-slate-500">Tailor your message depending on who you are talking to at King Fahd University</p>
              </div>
            </div>

            {/* Persona Selector Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {KFUPM_PITCH_PERSONAS.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPersonaId(p.id)}
                  className={`p-4 rounded-xl text-left border transition-all ${
                    selectedPersonaId === p.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-300'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">{p.roleName}</div>
                  <div className="text-xs font-bold mt-0.5">{p.title}</div>
                  <div className="text-[10px] opacity-70 truncate mt-1">{p.focusArea}</div>
                </button>
              ))}
            </div>

            {/* Selected Persona Detail Inspector */}
            <div className="p-5 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">Target Persona</span>
                  <h4 className="font-bold text-slate-900 text-sm">{selectedPersona.title} ({selectedPersona.roleName})</h4>
                </div>
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-bold text-[11px] border border-indigo-200">
                  Focus: {selectedPersona.focusArea}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white border border-indigo-200 space-y-2">
                <span className="font-bold text-indigo-950 text-xs flex items-center space-x-1.5">
                  <MessageSquare className="w-4 h-4 text-indigo-600" />
                  <span>Custom Hook / Opening Pitch Line</span>
                </span>
                <p className="text-slate-700 leading-relaxed italic">{selectedPersona.openingHook}</p>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-slate-900 text-xs">Key Value Arguments to Present:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedPersona.keyArguments.map((arg, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-white border border-slate-200 flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium">{arg}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between text-emerald-950 font-bold">
                <span className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Recommended Live Demo Highlight:</span>
                </span>
                <span className="bg-white px-3 py-1 rounded border border-emerald-300 text-emerald-900 font-mono text-[11px]">
                  {selectedPersona.recommendedDemoFocus}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: TECHNICAL Q&A & OBJECTION HANDLING */}
      {activeSubTab === 'qna_guide' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-200 pb-4 gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-indigo-600" />
                  <span>Handling Questions from ServiceNow Specialists at KFUPM</span>
                </h3>
                <p className="text-xs text-slate-500">Tested technical answers for platform architects, CISO leads, and GRC directors</p>
              </div>

              {/* Search & Category Filter */}
              <div className="flex items-center space-x-2 w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Search questions or keywords..."
                  value={qnaSearch}
                  onChange={e => setQnaSearch(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <select
                  value={selectedQnaCategory}
                  onChange={e => setSelectedQnaCategory(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All Categories</option>
                  <option value="technical">Technical & Performance</option>
                  <option value="nca_compliance">NCA & KSA Regulations</option>
                  <option value="architecture">CAM vs IRM Architecture</option>
                  <option value="adoption">Adoption & VRM</option>
                </select>
              </div>
            </div>

            {/* Q&A Accordion List */}
            <div className="space-y-4">
              {filteredQna.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  No questions match your filter or search query.
                </div>
              ) : (
                filteredQna.map(q => (
                  <div key={q.id} className="p-5 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 transition-all space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-bold text-slate-900 text-sm flex items-start space-x-2">
                        <span className="text-indigo-600 font-mono font-bold shrink-0">Q:</span>
                        <span>{q.question}</span>
                      </h4>
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 shrink-0">
                        {q.category.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-950 space-y-1">
                      <span className="font-bold text-[11px] uppercase tracking-wider text-amber-900 flex items-center space-x-1">
                        <Target className="w-3.5 h-3.5 text-amber-700" />
                        <span>Client Mindset / Behind the Question:</span>
                      </span>
                      <p className="text-[11px] text-amber-900/90 leading-relaxed">{q.clientPerspective}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 space-y-2">
                      <span className="font-bold text-indigo-900 flex items-center space-x-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Recommended Master Response:</span>
                      </span>
                      <p className="leading-relaxed">{q.recommendedAnswer}</p>
                    </div>

                    {q.glideScriptTip && (
                      <div className="p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-[11px] space-y-1">
                        <div className="text-emerald-400 font-bold text-[10px] uppercase tracking-wider">GlideRecord Architect Proof:</div>
                        <pre className="whitespace-pre-wrap overflow-x-auto text-[10px] leading-tight text-slate-300">
                          {q.glideScriptTip}
                        </pre>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {q.keyKeywords.map((kw, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-100">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB: PROACTIVE DISCOVERY QUESTIONS TO RAISE WITH CLIENT */}
      {activeSubTab === 'discovery_questions' && (
        <div className="space-y-6">
          {/* Header Banner for Discovery Strategy */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-xl p-6 border border-indigo-800/40 space-y-3">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 font-mono text-[10px] font-bold flex items-center space-x-1">
                    <Target className="w-3 h-3" />
                    <span>Client Qualification Guide</span>
                  </span>
                  <span className="text-xs text-indigo-300 font-semibold">12 Core Strategic Questions</span>
                </div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <span>Proactive Discovery & Qualification Questions for KFUPM Meetings</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
                  Asking these targeted questions during discovery workshops positions you as a senior ServiceNow IRM & CAM Architect rather than a generic software vendor. Uncover exact regulatory scope, CMDB bottlenecks, telemetry sources, and organizational pain points before proposing a solution.
                </p>
              </div>

              <button
                onClick={handleCopyAgenda}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center space-x-2 shrink-0"
              >
                {copiedAgenda ? (
                  <>
                    <Check className="w-4 h-4 text-slate-950" />
                    <span>Agenda Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Selected Agenda ({selectedAgendaQuestionIds.length})</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Search, Filter & Agenda Toolbar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search discovery questions, roles, or positioning tips..."
                value={dqSearch}
                onChange={e => setDqSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
              />
              <Target className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            {/* Role Filter Dropdown */}
            <select
              value={selectedDqRole}
              onChange={e => setSelectedDqRole(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Focus Areas ({KFUPM_DISCOVERY_QUESTIONS.length})</option>
              <option value="governance">Governance & Regulatory Scope</option>
              <option value="cmdb_scoping">CMDB & Asset Scoping</option>
              <option value="telemetry_cam">Telemetry & CAM Automation</option>
              <option value="vendor_vrm">Third-Party & Vendor Risk</option>
              <option value="risk_scoring">Risk Scoring & Financial Quantification</option>
              <option value="organization">Organizational Readiness & Adoption</option>
            </select>

            {/* Quick Agenda Selection Controls */}
            <div className="flex items-center space-x-2 border-l border-slate-200 pl-3">
              <button
                onClick={() => setSelectedAgendaQuestionIds(KFUPM_DISCOVERY_QUESTIONS.map(q => q.id))}
                className="px-2.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px]"
              >
                Select All
              </button>
              <button
                onClick={() => setSelectedAgendaQuestionIds([])}
                className="px-2.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px]"
              >
                Deselect All
              </button>
            </div>
          </div>

          {/* Discovery Question Cards Grid */}
          <div className="space-y-4">
            {filteredDiscoveryQuestions.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500 space-y-2">
                <Target className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="font-bold text-xs text-slate-700">No discovery questions matched your search criteria.</p>
                <p className="text-[11px]">Try clearing the search box or changing the focus area filter.</p>
              </div>
            ) : (
              filteredDiscoveryQuestions.map((dq, idx) => {
                const isSelectedForAgenda = selectedAgendaQuestionIds.includes(dq.id);
                return (
                  <div
                    key={dq.id}
                    className={`bg-white border rounded-xl p-5 shadow-sm space-y-4 transition-all ${
                      isSelectedForAgenda
                        ? 'border-indigo-300 ring-1 ring-indigo-200/60'
                        : 'border-slate-200 opacity-90'
                    }`}
                  >
                    {/* Question Card Header */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex items-center space-x-3">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isSelectedForAgenda}
                            onChange={() => handleToggleAgendaQuestion(dq.id)}
                            className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                          />
                          <span className="text-[10px] font-mono text-slate-500 font-bold">
                            Agenda Item #{idx + 1}
                          </span>
                        </label>
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold text-[10px]">
                          {dq.categoryLabel}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                          Target Role: <span className="text-indigo-700 font-semibold">{dq.targetRole}</span>
                        </span>

                        <button
                          onClick={() => handleCopySingleQuestion(`"${dq.questionText}"`, dq.id)}
                          className="px-2.5 py-1 rounded bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 font-bold text-[10px] border border-slate-200 transition-colors flex items-center space-x-1"
                          title="Copy Question Text"
                        >
                          {copiedSingleDq === dq.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-600">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Question</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Primary Question Display */}
                    <div className="p-4 rounded-xl bg-slate-900 text-white space-y-1.5 shadow-inner">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{dq.questionTitle}</span>
                      </div>
                      <p className="text-sm font-medium leading-relaxed text-slate-100">
                        &quot;{dq.questionText}&quot;
                      </p>
                    </div>

                    {/* 3-Column Analysis: Strategic Purpose, What to Listen For, Recommended Positioning */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      {/* Column 1: Strategic Purpose */}
                      <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80 space-y-1.5">
                        <span className="font-bold text-indigo-950 flex items-center space-x-1 text-[11px]">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                          <span>Strategic Purpose / Why Ask</span>
                        </span>
                        <p className="text-slate-700 leading-relaxed text-[11px]">
                          {dq.strategicPurpose}
                        </p>
                      </div>

                      {/* Column 2: What to Listen For */}
                      <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5">
                        <span className="font-bold text-amber-950 flex items-center space-x-1 text-[11px]">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                          <span>What to Listen For in Answer</span>
                        </span>
                        <p className="text-slate-700 leading-relaxed text-[11px]">
                          {dq.whatToListenFor}
                        </p>
                      </div>

                      {/* Column 3: Recommended Pitch Response */}
                      <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
                        <span className="font-bold text-emerald-950 flex items-center space-x-1 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Recommended Pitch Response</span>
                        </span>
                        <p className="text-slate-700 leading-relaxed text-[11px]">
                          {dq.recommendedPositioning}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Generated Agenda Live Text Export Preview */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span className="font-bold text-xs text-slate-900">
                  Exportable Discovery Workshop Agenda Document ({selectedAgendaQuestionIds.length} Selected Questions)
                </span>
              </div>
              <button
                onClick={handleCopyAgenda}
                className="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center space-x-1 border border-slate-300"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedAgenda ? 'Copied!' : 'Copy Document'}</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 text-slate-200 font-mono text-[11px] leading-relaxed overflow-x-auto border border-slate-800 max-h-80">
              <pre className="whitespace-pre-wrap">{generateAgendaText()}</pre>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: KFUPM 4-PHASE ROADMAP */}
      {activeSubTab === 'roadmap' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Workflow className="w-5 h-5 text-indigo-600" />
              <span>Recommended 4-Phase Implementation Roadmap for KFUPM</span>
            </h3>
            <p className="text-xs text-slate-500">
              Presenting a structured, crawl-walk-run roadmap builds confidence with ServiceNow project managers and technical leaders:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-600 text-white">Weeks 1-4</span>
                  <span className="text-[10px] font-bold text-indigo-800">Phase 1</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs">Foundation & NCA Scoping</h4>
                <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc list-inside">
                  <td>Import NCA ECC-1:2018 Authority Documents.</td>
                  <td>Map Citations to Control Objectives.</td>
                  <td>Define Entity Types for KFUPM CIs.</td>
                  <td>Establish baseline Policy hierarchy.</td>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-600 text-white">Weeks 5-8</span>
                  <span className="text-[10px] font-bold text-emerald-800">Phase 2</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs">CAM Automated Telemetry</h4>
                <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc list-inside">
                  <td>Deploy 30+ Automated Script Indicators.</td>
                  <td>Connect CMDB CI configs to Controls.</td>
                  <td>Integrate SecOps VR for zero-day CVEs.</td>
                  <td>Enable automatic Issue auto-creation.</td>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-600 text-white">Weeks 9-12</span>
                  <span className="text-[10px] font-bold text-amber-800">Phase 3</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs">Advanced Risk (RAM)</h4>
                <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc list-inside">
                  <td>Configure 5x5 RAM Heatmaps.</td>
                  <td>Setup Financial ALE Formulas (SAR).</td>
                  <td>Configure Risk Statements & KRI triggers.</td>
                  <td>Train Risk Assessment owners.</td>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-600 text-white">Weeks 13-16</span>
                  <span className="text-[10px] font-bold text-purple-800">Phase 4</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs">VRM & CISO Dashboards</h4>
                <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc list-inside">
                  <td>Launch Vendor Portal for suppliers.</td>
                  <td>Automate SIG questionnaire workflows.</td>
                  <td>Build Executive CISO Boardroom Hub.</td>
                  <td>Final Audit Readiness Sign-Off.</td>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 6: INTERACTIVE PROPOSAL GENERATOR */}
      {activeSubTab === 'proposal_builder' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  <span>Interactive KFUPM Proposal & Technical Plan Builder</span>
                </h3>
                <p className="text-xs text-slate-500">Select solution parameters to generate a formal executive proposal to share with KFUPM leadership</p>
              </div>

              <button
                onClick={handleCopyProposal}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all shadow-sm flex items-center space-x-2"
              >
                {copiedProposal ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Formal Proposal Text</span>
                  </>
                )}
              </button>
            </div>

            {/* Scope Toggles */}
            <div className="space-y-3">
              <span className="font-bold text-xs text-slate-900">Select IRM Modules & Compliance Scope:</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.pcm}
                    onChange={e => setProposalScope(p => ({ ...p, pcm: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">Policy & Compliance (PCM)</span>
                </label>

                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.cam}
                    onChange={e => setProposalScope(p => ({ ...p, cam: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">CAM Telemetry Engine</span>
                </label>

                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.arm}
                    onChange={e => setProposalScope(p => ({ ...p, arm: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">Advanced Risk (ARM)</span>
                </label>

                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.vrm}
                    onChange={e => setProposalScope(p => ({ ...p, vrm: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">Vendor Risk (VRM)</span>
                </label>

                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.bcm}
                    onChange={e => setProposalScope(p => ({ ...p, bcm: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">Business Continuity (BCM)</span>
                </label>

                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.secops}
                    onChange={e => setProposalScope(p => ({ ...p, secops: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">SecOps Integration</span>
                </label>

                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.ncaEcc}
                    onChange={e => setProposalScope(p => ({ ...p, ncaEcc: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">Saudi NCA ECC-1:2018</span>
                </label>

                <label className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center space-x-2 cursor-pointer hover:bg-white">
                  <input
                    type="checkbox"
                    checked={proposalScope.pdpl}
                    onChange={e => setProposalScope(p => ({ ...p, pdpl: e.target.checked }))}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-slate-800">SDAIA PDPL (Privacy)</span>
                </label>
              </div>
            </div>

            {/* Live Generated Document Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900">Generated Proposal Document Output:</span>
                <span className="text-[10px] font-mono text-slate-500">Plaintext Format</span>
              </div>
              <div className="p-5 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800 max-h-96">
                <pre>{generateProposalText()}</pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
