import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Cpu,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  Award,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  X,
  Copy,
  Check,
  Menu,
  Sliders,
  Sparkles,
  FileText,
  ChevronRight,
  Building2,
  TrendingUp,
  Lock,
  Eye,
  Compass,
  ExternalLink,
  ArrowDown,
  UserCheck,
  XCircle,
  Database,
  Activity,
  Play,
  RotateCcw,
  Printer
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid
} from 'recharts';

// ============================================================================
// DATA DEFINITIONS
// ============================================================================

const LENSES = [
  {
    id: 'overview',
    label: 'Executive Overview',
    shortLabel: 'Overview',
    subtitle:
      'Global Quality, Operations Excellence, Enterprise PMO & Applied AI Executive — turning fragmented plants, rogue project portfolios, and autonomous AI workflows into disciplined, scalable operating systems.',
    kpiOrder: ['kerry', 'niagen', 'copernicus', 'ipswich'],
    caseFilter: 'All'
  },
  {
    id: 'qfs',
    label: 'Quality & Food Safety (QFS)',
    shortLabel: 'QFS',
    subtitle:
      '30-Plant Americas QFS Harmonization, Master Specification Architecture, Zero-Observation FDA/SQF Audits & ISO 17025 Lab Leadership.',
    kpiOrder: ['kerry', 'niagen', 'ipswich', 'copernicus'],
    caseFilter: 'Quality & Food Safety'
  },
  {
    id: 'ops',
    label: 'Operations & Commercialization (NPI)',
    shortLabel: 'Ops & NPI',
    subtitle:
      'Concept-to-Commercialization NPI (-50% Cycle Time), Plant Crisis Turnarounds (+70% Efficiency), $14M CapEx Launches & Interim CEO P&L Stewardship.',
    kpiOrder: ['ipswich', 'niagen', 'kerry', 'copernicus'],
    caseFilter: 'Operations Turnaround'
  },
  {
    id: 'ai',
    label: 'AI Ops, PMO & Transformation',
    shortLabel: 'AI & PMO',
    subtitle:
      "Human-in-the-Loop (HITL) Quality Gates ('The Throttle & The Brake'), Enterprise Portfolio Governance, Intake AI Agents (4 Days → 1 Hr) & Copilot/Claude Cowork Integration.",
    kpiOrder: ['copernicus', 'niagen', 'kerry', 'ipswich'],
    caseFilter: 'Applied AI Operations'
  }
];

const KPIS = {
  kerry: {
    id: 'kerry',
    metric: '30 Plants / 9 Mos',
    title: 'Multi-Site QFS Harmonization',
    detail: '100% GQMS/GFSI Compliance · 0 FDA/SQF Observations (Kerry Foods)',
    accent: 'teal',
    lens: 'qfs'
  },
  niagen: {
    id: 'niagen',
    metric: '-50% NPD Cycle',
    title: 'Enterprise PMO & Stage-Gate',
    detail: 'Idea-to-Prototype Reduction · Centralized Viability Scoring (Niagen)',
    accent: 'amber',
    lens: 'ops'
  },
  copernicus: {
    id: 'copernicus',
    metric: '4 Days → 1 Hr',
    title: 'Applied AI & HITL Governance',
    detail: '10-Min AI Intake Agents + Human Release Gate · 100% Compliance (Copernicus AI)',
    accent: 'teal',
    lens: 'ai'
  },
  ipswich: {
    id: 'ipswich',
    metric: '+70% Efficiency',
    title: 'Plant Crisis Turnaround',
    detail: '25% Capacity Restored in <2 Wks Post-Lightning Strike (Ipswich, MA)',
    accent: 'amber',
    lens: 'ops'
  }
};

const ICONIC_BRANDS = [
  { name: 'Kraft Foods', sub: 'Singles & Velveeta Launch' },
  { name: 'Eli Lilly', sub: 'Prozac Process & Quality Eng.' },
  { name: "King's Hawaiian", sub: 'Flagship Bread · SQF Level 3' },
  { name: 'Kerry Foods', sub: '30 Americas Plants · 0 Obs.' },
  { name: 'Niagen Bioscience', sub: 'Global CMO, PMO & ISO 22716' },
  { name: 'Copernicus AI', sub: 'HITL Quality & Ops Governance' }
];

const IMPACT_METRICS = [
  {
    id: 'wyeth',
    name: 'Wyeth Change Control',
    shortName: 'Wyeth Change Control',
    value: 320,
    displayValue: '+320%',
    category: 'Quality & Compliance',
    color: '#0F2342',
    company: 'Wyeth Pharmaceuticals',
    story:
      'Re-engineered global Change Control and CAPA workflows ahead of TrackWise deployment and established a Change Control Review Board—increasing approval efficiency by 320% and earning the Best Practice Award.'
  },
  {
    id: 'genos-sourcing',
    name: "Geno's Sourcing Efficiency",
    shortName: "Geno's Sourcing Eff.",
    value: 300,
    displayValue: '+300%',
    category: 'Operations & Cost',
    color: '#D99B26',
    company: "Geno's Foods (Interim CEO)",
    story:
      'Built a global Co-Man and ingredient sourcing matrix as Interim CEO, boosting sourcing efficiency by 300% while shipping $330K+ across 120+ retail stores in 6 months.'
  },
  {
    id: 'sandoz',
    name: 'Sandoz CAPA Backlog Cut',
    shortName: 'Sandoz CAPA Backlog',
    value: 80,
    displayValue: '-80%',
    category: 'Quality & Compliance',
    color: '#14B8A6',
    company: 'Sandoz / Novartis',
    story:
      'Built a new Quality Excellence department for a $100M generic pharma facility—eliminating 80% of the CAPA backlog, cutting cycle time from 9 to 3 months (-67%), and lifting Change Control efficiency by 200%.'
  },
  {
    id: 'kerry-capa',
    name: 'Kerry CAPA Backlog Cut',
    shortName: 'Kerry CAPA Backlog',
    value: 75,
    displayValue: '-75%',
    category: 'Quality & Compliance',
    color: '#14B8A6',
    company: 'Kerry Foods (Americas)',
    story:
      'Standardized quality systems across 30 post-acquisition plants in the U.S., Canada, Mexico, and Brazil—slashing regional CAPA backlogs by 75% and passing 2 FDA and 4 SQF audits with zero observations.'
  },
  {
    id: 'ipswich-eff',
    name: 'Ipswich Plant Efficiency',
    shortName: 'Ipswich Plant Eff.',
    value: 70,
    displayValue: '+70%',
    category: 'Operations & Cost',
    color: '#D99B26',
    company: 'Ipswich, MA Plant Recovery',
    story:
      'Applied "go slow first, then go fast"—converting tribal knowledge into formal SOPs and an Operations Manual post-lightning strike, restoring 25% lost capacity in <2 weeks and lifting overall efficiency by 70%.'
  },
  {
    id: 'kerry-cycle',
    name: 'Kerry Investigation Cycle',
    shortName: 'Kerry Inv. Cycle Time',
    value: 60,
    displayValue: '-60%',
    category: 'Speed & Cycle Time',
    color: '#0D9488',
    company: 'Kerry Foods (Americas)',
    story:
      'Through Train-the-Trainer coaching for 70%+ of regional quality leaders and unified root-cause protocols, reduced investigation cycle times by 60% across 30 manufacturing sites.'
  },
  {
    id: 'niagen-npd',
    name: 'Niagen NPD Cycle Time',
    shortName: 'Niagen NPD Cycle',
    value: 50,
    displayValue: '-50%',
    category: 'Speed & Cycle Time',
    color: '#0D9488',
    company: 'Niagen Bioscience',
    story:
      'Redesigned fragmented NPD Stage-Gate governance via multi-day in-person cross-functional mapping and a centralized idea repository—cutting idea-to-prototype cycle time by 50%.'
  },
  {
    id: 'genos-cogs',
    name: "Geno's Formula COGS Cut",
    shortName: "Geno's Formula COGS",
    value: 20,
    displayValue: '-20%',
    category: 'Operations & Cost',
    color: '#D99B26',
    company: "Geno's Foods (Interim CEO)",
    story:
      'Re-engineered formulations and supplier agreements as Interim CEO, reducing formula Cost of Goods Sold (COGS) by 20% while protecting product quality and retail margin.'
  }
];

const SPOTLIGHT_COMPARISONS = [
  {
    title: 'Copernicus AI — Autonomous Intake & HITL Gate',
    badge: '99% Faster',
    beforeLabel: 'Before (Manual Triage)',
    beforeValue: '96 Hours (4 Days)',
    beforeDesc: 'Manual review of client intake forms & outreach emails; slow turnaround and scope risk.',
    afterLabel: 'After (AOS + HITL)',
    afterValue: '1 Hour Total',
    afterDesc: '10-min AI Agent vetting & solution draft + 50-min Human-in-the-Loop release gate (100% compliance).'
  },
  {
    title: 'Kerry Foods — 30-Plant Americas Harmonization',
    badge: '0 Observations',
    beforeLabel: 'Before (Post-M&A)',
    beforeValue: 'Fragmented SOPs',
    beforeDesc: '30 acquired plants across 4 countries running disconnected legacy SOPs and inconsistent standards.',
    afterLabel: 'After (9 Months)',
    afterValue: '100% Unified GQMS',
    afterDesc: '46 QA leaders aligned via Train-the-Trainer; 2 FDA & 4 SQF audits passed with zero observations.'
  },
  {
    title: 'Niagen Bioscience — Enterprise PMO & NPD',
    badge: '-50% Cycle Time',
    beforeLabel: 'Before (Ad-Hoc)',
    beforeValue: 'Rogue Pet Projects',
    beforeDesc: 'Unvetted initiatives slipped onto the agenda, stretched R&D/SC/QA thin, and failed dramatically.',
    afterLabel: 'After (Centralized PMO)',
    afterValue: 'Viability-Scored Portfolio',
    afterDesc: 'In-person cross-functional mapping + centralized idea repository cut idea-to-prototype time by 50%.'
  }
];

const CASE_STUDIES = [
  {
    id: 'kerry',
    tag: 'Quality & Food Safety',
    company: 'Kerry Foods (Americas)',
    role: 'Corporate Director, Quality Systems – Americas',
    headline: 'Ending Post-Acquisition Fragmentation Across 30 Americas Plants in 9 Months',
    headlineMetric: '30 Plants · 0 Observations',
    breakingPoint:
      'Years of aggressive acquisitions left 30 food and ingredient plants across the U.S., Canada, Mexico, and Brazil operating on disconnected legacy SOPs and inconsistent local quality standards.',
    strategicMove:
      'Ran targeted internal audits and gap analyses to identify the highest-risk sites needing a personal touch, visited those facilities first, deployed a unified Global QMS standard, and led Train-the-Trainer coaching for 46 quality managers (70%+ of regional leaders).',
    results: [
      '100% Global QMS, GFSI, HACCP & Sanitation compliance across 30 plants in 9 months',
      'Passed 2 FDA and 4 SQF regulatory audits with zero observations',
      'Slashed regional CAPA backlogs by 75% and cut investigation cycle times by 60%',
      'Coached and aligned 46 site quality leaders across 4 countries'
    ],
    fullStory: {
      context:
        'Following rapid M&A growth across the Americas, Kerry Foods faced a classic post-acquisition operational risk: acquired facilities continued running their own legacy SOPs, audit protocols, and quality standards. Leadership needed uniformity across coatings, seasonings, dairy, dry blending, extrusion, and aseptic sites without paralyzing plant throughput.',
      execution:
        'Rather than issuing a corporate mandate from headquarters, I started with structured internal audits and gap analyses across all 30 facilities to pinpoint exactly which sites needed immediate, hands-on support. I visited those highest-risk plants first to build trust on the shop floor, establish clear Global QMS expectations, and roll out a Train-the-Trainer program that equipped over 70% of regional quality leaders to sustain the new standard locally.',
      takeaway:
        'Sustainable multi-site harmonization is never won by policy binders alone—it requires risk-based triage, visible plant-floor leadership, and empowering local quality managers to own the operating system.'
    }
  },
  {
    id: 'niagen',
    tag: 'PMO & Commercialization',
    company: 'Niagen Bioscience',
    role: 'VP, Global Quality Operations & PMO',
    headline: 'Eliminating Rogue Projects & Cutting NPD Cycle Time by 50%',
    headlineMetric: '-50% NPD Cycle Time',
    breakingPoint:
      'Cross-functional teams across R&D, Supply Chain, Quality, and Marketing were stretched thin by unvetted "pet projects" and rogue initiatives that slipped onto the agenda, gained momentum, and failed dramatically.',
    strategicMove:
      'Pitched an Enterprise PMO blueprint directly to the CEO, who immediately funded it and placed Albert in charge. Convened multi-day cross-functional working sessions—insisting later-stage alignment happen in person—to strip out redundant steps and build a centralized idea repository with viability scoring and % resource-utilization mapping.',
    results: [
      'Cut NPD idea-to-prototype cycle time by 50% across cross-functional teams',
      'Shelved low-ROI initiatives to unlock trapped R&D, Supply Chain, and Quality bandwidth',
      'Right First Time launches across supplements, shakes, ISO 22716 skincare, and pharma API/injectable device',
      'Built & accredited in-house cGMP pilot plant and ISO 17025 / ISO 17034 analytical laboratory'
    ],
    fullStory: {
      context:
        'High-growth innovation companies often suffer from a paradox: too many ideas and not enough disciplined execution. At Niagen Bioscience, unvetted pet projects routinely bypassed formal governance, consuming critical engineering and regulatory capacity until they stalled or failed late in development.',
      execution:
        'Recognizing the massive organizational frustration, I authored and pitched a formal Enterprise PMO proposal directly to the CEO. With executive sponsorship secured, I resisted the urge to immediately buy software. Instead, I pulled impact players from R&D, Supply Chain, Quality, and Marketing into multi-day process mapping sessions—insisting that later-stage alignment meetings happen in person so every function co-owned the final workflow. We stripped out ambiguous steps and built a centralized idea repository where every concept was scored for viability alongside % resource-utilization mapping, then formally ranked, prioritized, parked, or eliminated.',
      takeaway:
        'When every function co-designs the manual Stage-Gate process and sees resource capacity transparently, rogue projects disappear and commercialization speed doubles.'
    }
  },
  {
    id: 'ipswich',
    tag: 'Operations Turnaround',
    company: 'Ipswich, MA Precision Supplier (SBG Global)',
    role: 'Plant Turnaround Lead',
    headline: '"Go Slow First, Then Go Fast" — Rebuilding a Lightning-Struck Plant from Tribal Knowledge',
    headlineMetric: '+70% Plant Efficiency',
    breakingPoint:
      "A catastrophic lightning strike knocked out critical capacity at a precision manufacturing facility where core operating procedures existed only as tribal knowledge inside 1 or 2 people's heads—great job security for individuals, terrible way to run a business.",
    strategicMove:
      'Convinced ownership to "go slow first, and then go fast"—pausing ad-hoc firefighting to map every critical workflow, write formal SOPs, and build a complete Operations Manual before executing a disciplined rebuild powered by rapid changeovers, SPC, and Lean.',
    results: [
      'Restored 25% of lost plant capacity in under 2 weeks',
      'Lifted overall plant operating efficiency by +70%',
      'Eliminated single-point-of-failure tribal knowledge with a complete Operations Manual & SOPs',
      'Embedded Statistical Process Control (SPC) and rapid changeover discipline'
    ],
    fullStory: {
      context:
        "When a lightning strike severely damaged production capability at an Ipswich, MA manufacturing plant, leadership's instinct was to rush equipment back online through heroic firefighting. However, the crisis exposed a deeper structural vulnerability: critical setup and operating knowledge lived exclusively in the heads of one or two veteran operators.",
      execution:
        'I convinced the owners to adopt a counterintuitive discipline: "go slow first, and then go fast." Before restarting lines chaotically, we sat down with operators to map every critical process, document formal Standard Operating Procedures, and assemble a structured Operations Manual. With the baseline locked down, we executed a rapid, disciplined rebuild integrating Lean workflows, rapid changeovers, and Statistical Process Control (SPC).',
      takeaway:
        'Tribal knowledge is an operational liability disguised as experience. Capturing the process first lets you rebuild faster—and come back 70% stronger than before the crisis.'
    }
  },
  {
    id: 'copernicus',
    tag: 'Applied AI Operations',
    company: 'Copernicus AI, LLC',
    role: 'Head of AI Operations & Business Process Applications',
    headline: '4 Days to 1 Hour — Autonomous Intake Agents with Human-in-the-Loop Quality Gates',
    headlineMetric: '4 Days → 1 Hour',
    breakingPoint:
      'Scaling client intake—capturing website forms and outreach emails outlining 30/90/180/365-day pain points—manually created 4-day bottlenecks and risked misaligned proposals shipping to customers.',
    strategicMove:
      'As process owner of the Copernicus Autonomous Operations System (AOS), personally designed intake AI agents that vet client pain points against technical capabilities in ~10 minutes—routing every output through structured Human-in-the-Loop (HITL) quality gates ("the throttle and the brake") alongside an Asana-integrated vetting tool and Copilot/Claude Cowork workflows.',
    results: [
      'Consistently cut project intake & alignment review from 4 days to 1 hour (10m AI + HITL gate)',
      'Maintained 100% release-gate compliance (zero unapproved deliverables shipped)',
      'Built custom PM tools, live KPI dashboards & an Asana-integrated opportunity vetting app',
      'Led Microsoft 365 Copilot & Claude Cowork workflow integration and governance training'
    ],
    fullStory: {
      context:
        'Autonomous AI agents can generate proposals and analyses at extraordinary speed, but without structured release controls they create brand, scope, and quality risk. Copernicus AI needed a scalable operating model to vet incoming client field reports and build custom business applications with zero unapproved outputs.',
      execution:
        'Reporting directly to the COO as process owner of the Copernicus AOS and Operations Console, I designed specialized intake AI agents that ingest client forms and emails, evaluate pain points against our capabilities, and draft initial project solutions or pass recommendations in roughly 10 minutes. Those outputs automatically route to a Human-in-the-Loop (HITL) project manager review gate—turning a 4-day manual triage cycle into a disciplined 1-hour decision loop. In parallel, I deployed an Asana-integrated vetting app, live operational dashboards, and hands-on Microsoft 365 Copilot / Claude Cowork governance training.',
      takeaway:
        'In enterprise AI, speed without governance is reckless, and governance without automation is slow. Acting as "the throttle and the brake" delivers both.'
    }
  }
];

const MASTER_SPEC_PILLARS = [
  {
    id: 'identity',
    num: '01',
    title: 'Identity',
    summary: 'Exact product definition, grade, botanical/chemical specification, and approved analytical verification methods.',
    control: 'Change Control locks approved raw material sources and COA verification criteria—verified via ISO 17025 lab testing.'
  },
  {
    id: 'formula',
    num: '02',
    title: 'Formula',
    summary: 'Non-negotiable bill of materials, active ratios, allergen declarations, and exact processing tolerances.',
    control: 'Prevents unauthorized Co-Man ingredient substitutions or silent formula drift through mandatory Change Control sign-off.'
  },
  {
    id: 'safety',
    num: '03',
    title: 'Safety Limits',
    summary: 'Microbiological, heavy metal, allergen, HACCP/CCP, and regulatory compliance thresholds across target markets.',
    control: 'Backed by Supplier Quality Agreements (SQAs) and real-time "Boots on the Ground" live production witnessing.'
  },
  {
    id: 'packaging',
    num: '04',
    title: 'Packaging',
    summary: 'Primary/secondary container specs, barrier properties, seal integrity, and exact line/equipment compatibility.',
    control: 'Change Control locks down how, and on what exact equipment products are manufactured—eliminating line-trial defects.'
  },
  {
    id: 'labeling',
    num: '05',
    title: 'Labeling',
    summary: 'Multi-country regulatory claims, nutrition/supplement facts, allergen callouts, and QR-code COA transparency.',
    control: 'Eliminates the #1 driver of food and CPG recalls through locked artwork version control and pre-run line verification.'
  },
  {
    id: 'shipping',
    num: '06',
    title: 'Shipping & Handling',
    summary: 'Cold-chain/temperature boundaries, palletization, shelf-life stability, and distribution release criteria.',
    control: 'Protects product integrity from the Co-Man loading dock all the way to retail shelves and consumers.'
  }
];

const MASTER_SPEC_LIFECYCLE = [
  {
    id: 'inception',
    stage: '01 · Inception',
    title: 'Concept, Formula Lock & Baseline Spec',
    summary:
      'The MasterSpec is born at product inception—locking the 6 foundational pillars (Identity, Formula, Safety Limits, Packaging, Labeling, Shipping/Handling) before any Co-Man quote or pilot run begins.',
    storedRecords: [
      { label: 'Master Formula & BOM', detail: 'Approved raw materials, tolerances & allergen profile' },
      { label: 'Regulatory & Label Rules', detail: 'Multi-country claim boundaries & artwork specs' },
      { label: 'Initial Risk Profile', detail: 'FMEA baseline & target analytical test methods' }
    ],
    supplierInsight: {
      status: 'Qualification Gate',
      summary: 'Candidate suppliers & Co-Mans are vetted against the MasterSpec capability matrix before approval.'
    }
  },
  {
    id: 'pilot',
    stage: '02 · Pilot & Transfer',
    title: 'cGMP Pilot Validation & Tech Transfer',
    summary:
      'As the product moves through pilot trials and CMO tech transfer, equipment parameters, stability protocols, and validated analytical methods are appended directly into the same MasterSpec record.',
    storedRecords: [
      { label: 'Pilot & Trial Batch Records', detail: 'Exact line speeds, temperatures & approved equipment IDs' },
      { label: 'LIMS Method Validation', detail: 'ISO 17025 / 17034 baseline potency, micro & purity profiles' },
      { label: 'Change Control Baseline', detail: 'Locked process parameters for commercial scale-up' }
    ],
    supplierInsight: {
      status: 'Trial Witnessing',
      summary: '"Boots on the Ground" trial scores logged per CMO to verify process capability prior to launch.'
    }
  },
  {
    id: 'commercial',
    stage: '03 · Commercial Mfg',
    title: 'Live Production, LIMS & Quality Data Capture',
    summary:
      'Every commercial production run writes directly into the living MasterSpec database—unifying batch manufacturing records, LIMS lab results, Quality release data, and deviations in one single source of truth.',
    storedRecords: [
      { label: 'Manufacturing Records', detail: 'Lot-by-lot executed batch records, yields & equipment logs' },
      { label: 'LIMS & Quality Data', detail: 'Real-time COA test results, SPC trends & release sign-offs' },
      { label: 'Deviations & CAPAs', detail: 'Every OOS, line deviation, root cause & corrective action linked to lot' }
    ],
    supplierInsight: {
      status: 'Live Scorecard Active',
      summary: 'Automatically exposes which suppliers/Co-Mans deliver Right First Time vs. driving recurring deviations & COPQ.'
    }
  },
  {
    id: 'optimization',
    stage: '04 · Continuous Review',
    title: 'Supplier Performance & Change Control Evolution',
    summary:
      'Because historical LIMS, deviation, and manufacturing data live together inside the MasterSpec, leadership can immediately spot drifting suppliers, tighten specs, or execute controlled VAVE cost reductions.',
    storedRecords: [
      { label: 'Supplier Performance Trends', detail: 'Rolling RFT %, deviation frequency & COPQ by Co-Man/vendor' },
      { label: 'Change Control History', detail: 'Full audit trail of every approved formula, label or equipment update' },
      { label: 'Executive QMR & Audit Pack', detail: 'Instant zero-observation FDA/SQF inspection & mock recall trace-back' }
    ],
    supplierInsight: {
      status: 'Tiered Governance',
      summary: 'Top-performing suppliers earn expanded SKU allocation; underperformers trigger CAPA or dual-source transition.'
    }
  },
  {
    id: 'delisting',
    stage: '05 · Delisting',
    title: 'Controlled Sunset, Retention & Institutional Memory',
    summary:
      'When a SKU reaches end-of-life and is delisted, the MasterSpec closes cleanly—preserving the complete cradle-to-grave history (inception to delisting) for regulatory retention, post-market surveillance, and future R&D.',
    storedRecords: [
      { label: 'Complete Product Dossier', detail: 'Every batch, LIMS result, deviation & change control from Day 1' },
      { label: 'Final Lot & Shelf-Life Closeout', detail: 'Stability retention & market wind-down verification' },
      { label: 'Supplier Legacy Record', detail: 'Preserved vendor scorecard informing future product launches' }
    ],
    supplierInsight: {
      status: 'Archived & Auditable',
      summary: 'Zero institutional knowledge lost—every lesson learned remains searchable for the next generation of products.'
    }
  }
];

const AS_IS_NPD_CHAOS = [
  {
    id: 'src1',
    source: 'Executive / Board "Pet Project"',
    title: 'Bypassed Vetting — Straight to R&D',
    status: 'misaligned',
    badge: 'CUT: Rogue Intake',
    note: 'Slips onto the agenda without a business case or corporate goal check, draining senior bandwidth.'
  },
  {
    id: 'src2',
    source: 'Sales & Retail Rush Request',
    title: 'Unscoped Custom SKU Promised to Buyer',
    status: 'misaligned',
    badge: 'CUT: Unvetted Scope',
    note: 'No Co-Man capability check or Master Spec—triggers emergency firefighting and margin erosion.'
  },
  {
    id: 'src3',
    source: 'Marketing Trend Chase',
    title: 'Seasonal Line Extension (Zero Capacity Check)',
    status: 'misaligned',
    badge: 'CUT: Misaligned',
    note: 'Pushes R&D, Supply Chain, and Quality past 115% theoretical capacity; core launches stall.'
  },
  {
    id: 'src4',
    source: 'R&D Benchtop Side-Quest',
    title: 'Formulation Built Before Commercial Alignment',
    status: 'retained',
    note: 'Valid innovation—rerouted into Centralized Idea Repository for objective scoring.'
  },
  {
    id: 'src5',
    source: 'Siloed Email & Hallway Handoffs',
    title: 'Duplicate Tracking & Late-Stage Quality Surprises',
    status: 'misaligned',
    badge: 'CUT: Rework Loop',
    note: 'Quality & Regulatory engaged too late—causing dramatic late-stage failures and recalls.'
  },
  {
    id: 'src6',
    source: 'Core Strategic Pipeline',
    title: 'High-Value Commercial Launch Starved of Resources',
    status: 'retained',
    note: 'Protected & fully resourced once rogue initiatives are scored, ranked, and shelved.'
  }
];

const TO_BE_NPD_CYCLE = {
  stage1: {
    id: 'stage1',
    kind: 'step',
    title: '1. Centralized Idea Repository',
    shortDesc: 'Every concept enters one intake portal—ending hallway & rogue pet projects.',
    gradient: 'from-orange-500 to-amber-600',
    owner: 'Enterprise PMO & Cross-Functional Intake',
    detail:
      'All product ideas from Sales, Marketing, R&D, and Leadership enter a single centralized repository with standardized commercial, technical, and strategic inputs.'
  },
  gate1: {
    id: 'gate1',
    kind: 'stage-gate',
    title: 'GATE 1: AI Rubric & Goal Alignment',
    shortDesc: 'AI scores viability against rubric & corporate objectives.',
    owner: 'AI PMO Engine + PMO Director',
    detail:
      'The Niagen AI PMO component evaluates every candidate project against the objective viability rubric and fundamental alignment with corporate goals—auto-scoring each concept and flagging misaligned pet projects.'
  },
  stage2: {
    id: 'stage2',
    kind: 'step',
    title: '2. Feasibility & Capacity Modeling',
    shortDesc: 'Dynamic % resource-utilization simulation across R&D, SC, QA & Mktg.',
    gradient: 'from-slate-500 to-slate-700',
    owner: 'PMO & Functional Heads',
    detail:
      'Before committing capital or lab hours, the AI PMO engine recalculates theoretical team capacities based on moving forward with Project X, Y, or Z—exposing bottlenecks up front.'
  },
  gate2: {
    id: 'gate2',
    kind: 'hitl-gate',
    title: 'APPROVAL GATE 2: Executive Go / Park / Kill',
    shortDesc: 'ELT formally ranks, funds, parks, or kills concepts & locks capacity.',
    owner: 'CEO / Executive Leadership Team (HITL)',
    detail:
      'Human executive decision-makers review AI scores and theoretical capacity curves to formally approve, park, or eliminate initiatives—freeing trapped bandwidth for top strategic launches.'
  },
  stage3: {
    id: 'stage3',
    kind: 'step',
    title: '3. Formulation, Master Spec & Pilot',
    shortDesc: 'Lock 6-pillar Master Spec, formula tolerances & cGMP pilot validation.',
    gradient: 'from-yellow-500 to-amber-500',
    owner: 'R&D, Quality & Pilot Plant Teams',
    detail:
      'Cross-functional SMEs lock the Master Specification (Identity, Formula, Safety Limits, Packaging, Labeling, Shipping/Handling) and validate prototypes in the cGMP pilot plant.'
  },
  gate3: {
    id: 'gate3',
    kind: 'stage-gate',
    title: 'GATE 3: Design Freeze & Change Control',
    shortDesc: 'Regulatory, COA & Change Control sign-off before CMO scale-up.',
    owner: 'Quality, Regulatory & Supply Chain',
    detail:
      'Formal design freeze locks how and on what equipment the product will be manufactured. Any post-gate deviation requires explicit cost, timing, and operational Change Control sign-off.'
  },
  stage4: {
    id: 'stage4',
    kind: 'step',
    title: '4. CMO Scale-Up & Live Witnessing',
    shortDesc: 'SKU-to-CMO capability matching & "Boots on the Ground" line trials.',
    gradient: 'from-blue-600 to-indigo-700',
    owner: 'Supply Chain & Quality Operations',
    detail:
      'Each SKU is matched to a vetted CMO/CDMO via the capability matrix, backed by proactive "Boots on the Ground" technical witnessing during commercial trials to prevent failures upstream.'
  },
  gate4: {
    id: 'gate4',
    kind: 'hitl-gate',
    title: 'APPROVAL GATE 4: Final Release Authority',
    shortDesc: '100% COA, label, and Master Spec verification prior to shipment.',
    owner: 'VP Quality & Commercial Release (HITL)',
    detail:
      'Final Human-in-the-Loop release gate confirms ISO 17025 analytical verification, artwork lock, and supply chain readiness—guaranteeing zero unapproved products ship.'
  },
  stage5: {
    id: 'stage5',
    kind: 'step',
    title: '5. Right First Time (RFT) Launch',
    shortDesc: '-50% idea-to-prototype cycle time; multi-prong commercial success.',
    gradient: 'from-emerald-500 to-green-600',
    owner: 'Commercial & Operations Delivery',
    detail:
      'Products launch Right First Time across supplements, shakes, ISO 22716 prestige skincare, and pharma/device channels—cutting idea-to-prototype cycle time by 50%.'
  }
};

const BASELINE_KTLO_LOAD = { rd: 15, sc: 15, qa: 15, mktg: 15 };

const PMO_MATRIX_INITIAL_PROJECTS = [
  {
    id: 'mx-1',
    code: 'P1',
    name: 'Core Line VAVE Formula Optimization',
    category: 'Margin & Cost',
    origin: 'Operations Excellence Roadmap',
    active: true,
    capacity: { rd: 10, sc: 8, qa: 10, mktg: 4 },
    goalAlignment: 88,
    commercialRoi: 90,
    strategicImpact: 76,
    regulatoryTech: 30,
    capexTimeline: 22,
    aiAnalysis:
      'Immediate Quick Win: low cross-functional load (8% avg/team) with high margin ROI and zero Co-Man disruption.'
  },
  {
    id: 'mx-2',
    code: 'P2',
    name: 'Prestige Dual-Pump Serum (ISO 22716)',
    category: 'New Product Dev · Project X',
    origin: 'Strategic Growth Roadmap',
    active: true,
    capacity: { rd: 18, sc: 14, qa: 16, mktg: 20 },
    goalAlignment: 92,
    commercialRoi: 88,
    strategicImpact: 86,
    regulatoryTech: 42,
    capexTimeline: 34,
    aiAnalysis:
      'High gross margin & direct match to Strategic Pillar #1. Verified CMO capability keeps effort low—clear Quick Win.'
  },
  {
    id: 'mx-3',
    code: 'P3',
    name: 'Pharma-Grade Injectable Pen (21 CFR 820)',
    category: 'Clinical / Device · Project Z',
    origin: 'Clinical / Executive Strategy',
    active: true,
    capacity: { rd: 34, sc: 26, qa: 35, mktg: 14 },
    goalAlignment: 96,
    commercialRoi: 94,
    strategicImpact: 95,
    regulatoryTech: 92,
    capexTimeline: 88,
    aiAnalysis:
      'High-value Big Bet with heavy R&D (34%) and QA/Reg (35%) load—executable only when low-value Time Sinks are shelved.'
  },
  {
    id: 'mx-4',
    code: 'P4',
    name: 'Global RTD Shake Multi-Country Rollout',
    category: 'Commercial Scale · Project Y',
    origin: 'Commercial Portfolio Plan',
    active: true,
    capacity: { rd: 22, sc: 30, qa: 22, mktg: 22 },
    goalAlignment: 85,
    commercialRoi: 82,
    strategicImpact: 80,
    regulatoryTech: 68,
    capexTimeline: 72,
    aiAnalysis:
      'Strong retail velocity and core nutrition alignment. Moderate Supply Chain load (30%)—prioritized Big Bet with milestone gates.'
  },
  {
    id: 'mx-5',
    code: 'P5',
    name: 'Minor Label Font & QR Refresh',
    category: 'Maintenance',
    origin: 'Brand Sustaining Backlog',
    active: false,
    capacity: { rd: 4, sc: 8, qa: 8, mktg: 8 },
    goalAlignment: 38,
    commercialRoi: 28,
    strategicImpact: 32,
    regulatoryTech: 25,
    capexTimeline: 18,
    aiAnalysis:
      'Classic Fill-In: minimal resource drain (7% avg/team) but low strategic lift—defer to spare bandwidth or bundle into next print run.'
  },
  {
    id: 'mx-6',
    code: 'P6',
    name: 'Unvetted "Pet Project" Seasonal Gummy',
    category: 'Rogue / Unvetted · Project W',
    origin: 'Ad-Hoc Hallway Request',
    active: true,
    capacity: { rd: 32, sc: 34, qa: 30, mktg: 28 },
    goalAlignment: 24,
    commercialRoi: 32,
    strategicImpact: 26,
    regulatoryTech: 76,
    capexTimeline: 78,
    aiAnalysis:
      'Time Sink / Money Pit: fails goal alignment (24/100) while consuming 30–34% across R&D, SC, and QA—pushes entire org past 100%.'
  },
  {
    id: 'mx-7',
    code: 'P7',
    name: 'Custom One-Off Retail Club Pack',
    category: 'Sales Rush Request',
    origin: 'Unscoped Buyer Promise',
    active: true,
    capacity: { rd: 24, sc: 32, qa: 22, mktg: 26 },
    goalAlignment: 34,
    commercialRoi: 36,
    strategicImpact: 22,
    regulatoryTech: 62,
    capexTimeline: 70,
    aiAnalysis:
      'Time Sink / Money Pit: drains 32% Supply Chain and 26% Marketing bandwidth for low margin—shelve unless scope is stripped down.'
  }
];

const TIMELINE_ITEMS = [
  {
    id: 'copernicus-tl',
    period: 'Aug 2026 – Present',
    company: 'Copernicus AI, LLC',
    role: 'Head of AI Operations & Business Process Applications',
    location: 'Atlanta, GA (Remote)',
    categories: ['Applied AI & PMO', 'Turnarounds & Consulting'],
    highlights: [
      'Process owner of Copernicus AOS; cut client intake vetting from 4 days to 1 hour (10m AI + HITL gate).',
      'Built custom PM tools, live KPI dashboards & an Asana-integrated opportunity vetting application.',
      'Leads Microsoft 365 Copilot & Claude Cowork workflow integration and workforce AI governance training.'
    ]
  },
  {
    id: 'niagen-tl',
    period: 'Nov 2018 – Aug 2026',
    company: 'Niagen Bioscience',
    role: 'VP, Global Quality Operations & PMO (3 Director Direct Reports)',
    location: 'Los Angeles, CA',
    categories: ['Applied AI & PMO', 'Food & Beverage', 'Pharma & MedTech'],
    highlights: [
      'Built Enterprise PMO & centralized idea repository from scratch, cutting NPD idea-to-prototype cycle time by 50%.',
      'Architected CEO-sponsored Corporate AI Governance, Board reporting, and AI-Agent Pharmacovigilance (PMS) dashboard.',
      'Governed global CMO/CDMO network ("Boots on the Ground" + Master Spec) and built in-house cGMP pilot plant & ISO 17025/17034 lab.'
    ]
  },
  {
    id: 'sbg-tl',
    period: '2013 – 2018',
    company: 'SBG Global & Delicious Beverage',
    role: "Management Consultant, Interim CEO (Geno's Foods) & Founder",
    location: 'U.S. Multi-Site',
    categories: ['Turnarounds & Consulting', 'Food & Beverage'],
    highlights: [
      'Ipswich, MA Plant Recovery: Converted tribal knowledge into SOPs/Operations Manual; restored 25% capacity in <2 wks (+70% efficiency).',
      "Interim CEO at Geno's Foods: Cut formula COGS by 20%, boosted sourcing efficiency +300%, shipped $330K+ across 120+ stores.",
      'Founded & scaled Delicious Beverage from $60K seed to profitability in 12 months with 4 licensees.'
    ]
  },
  {
    id: 'kings-tl',
    period: '2015 – 2017',
    company: "King's Hawaiian",
    role: 'Corporate Quality & Food Safety Leader',
    location: 'CA & GA (3 Plants)',
    categories: ['Food & Beverage'],
    highlights: [
      'Built 3-plant corporate QA organization (3 QA managers, 50+ staff) and introduced the Master Specification.',
      'Elevated flagship facility to SQF Level 3 and instituted cross-functional Co-Man vetting.',
      'Architected enterprise mock recall & crisis-simulation protocols and led SME-mapped eQMS deployment.'
    ]
  },
  {
    id: 'kerry-tl',
    period: '2011 – 2013',
    company: 'Kerry Foods',
    role: 'Corporate Director, Quality Systems – Americas Region',
    location: 'Beloit, WI (U.S., Canada, Mexico, Brazil)',
    categories: ['Food & Beverage', 'Turnarounds & Consulting'],
    highlights: [
      'Directed 46 quality managers across 30 Americas plants; achieved 100% Global QMS/GFSI/HACCP compliance in 9 months.',
      'Passed 2 FDA and 4 SQF audits with zero observations; coached 70%+ of regional leaders via Train-the-Trainer.',
      'Slashed regional CAPA backlogs by 75% and cut investigation cycle times by 60%.'
    ]
  },
  {
    id: 'qsi-tl',
    period: '2003 – 2011',
    company: 'Quality Systems Improvements (QSI, Inc.)',
    role: 'Co-Founder & Principal Management Consultant',
    location: 'Chicago, IL',
    categories: ['Turnarounds & Consulting', 'Pharma & MedTech'],
    highlights: [
      '8+ years advising pharma, med-device, and CPG executives on business process redesign, CSV, Six Sigma, and audit readiness.',
      'Guided multi-site organizations through regulatory remediation and supply chain transformation.'
    ]
  },
  {
    id: 'foundations-tl',
    period: '1996 – 2003',
    company: 'Wyeth · Sandoz (Novartis) · Eli Lilly · Kraft Foods',
    role: 'Process Redesign, Quality Excellence & Engineering Leadership',
    location: 'IL · NJ · IN',
    categories: ['Pharma & MedTech', 'Food & Beverage'],
    highlights: [
      'Wyeth: Re-engineered global Change Control & CAPA ahead of TrackWise deployment (+320% approval efficiency, Best Practice Award).',
      'Sandoz (Novartis): Built Quality Excellence dept for $100M facility (-80% CAPA backlog, -67% cycle time, +200% Change Control efficiency).',
      'Eli Lilly & Kraft Foods: Led FMEA OpEx teams ($600K+ savings) and co-led $14M CapEx dairy/food commercialization ($0.38/lb savings).'
    ]
  },
  {
    id: 'navy-tl',
    period: '1988 – 1993',
    company: 'U.S. Navy Submarine Force (SSBN 655 Henry L. Stimson)',
    role: 'Naval Nuclear Engineer ("Nuke") — Reactor & Plant Operations',
    location: 'Atlantic Fleet',
    categories: ['Turnarounds & Consulting'],
    highlights: [
      'Operated and regulated naval nuclear reactor systems and primary plant chemistry under zero-error standard work and QA governance.'
    ]
  }
];

const AOS_SCENARIOS = [
  {
    id: 'law-firm-intake',
    label: 'Law Firm Intake & Copilot',
    client: 'Multi-Practice Regional Law Firm (85 Attorneys · 5 Divisions)',
    channel: 'Website Intake Form + Managing Partner Outreach',
    painPoints:
      '30/90/180-day goals: Build an automated website intake mechanism that summarizes prospective client issues, prioritizes matters by firm areas of expertise, and routes them to the proper legal division. Also requesting Microsoft 365 Copilot implementation with strict client privacy, attorney-client confidentiality, and Human-in-the-Loop (HITL) controls to prevent errors.',
    aiDuration: '9m 28s',
    fitScore: 95,
    aiRecommendation: 'Approve & Build — High Fit (Intake Automation + Copilot Governance)',
    recTone: 'emerald',
    proposedSolution:
      'Deploy an automated website intake agent that summarizes incoming matters, prioritizes by practice-area fit, and routes dossiers to the right division queue—paired with a tenant-isolated Microsoft 365 Copilot rollout (zero training on client data, Purview DLP/sensitivity labels) and mandatory Attorney/Paralegal HITL gates before any external response.',
    riskFlags: [
      'CRITICAL: Attorney-client confidentiality requires strict Microsoft 365 tenant isolation, role-based permissions, and zero-retention LLM endpoints.',
      'HIGH: Automated intake summaries must never constitute legal advice—mandatory HITL conflict check & review gate required before client outreach.'
    ],
    hitlChecklist: [
      'Verified intake workflow summarizes issue, prioritizes by firm expertise, and routes to the proper practice division',
      'Confirmed Microsoft 365 Copilot privacy & confidentiality architecture (Purview DLP, ethical walls, zero data training)',
      'Locked Human-in-the-Loop (HITL) Partner/Paralegal release gate to prevent misrouting, hallucinations, or intake errors'
    ]
  },
  {
    id: 'pharma-pms',
    label: 'AI Pharmacovigilance',
    client: 'Nutraceutical & Consumer Health Company',
    channel: 'Executive Referral Intake Dossier',
    painPoints:
      '30/90/180-day goals: Automate triage of 2,400+ monthly consumer Adverse Event (AE) emails and call transcripts into FDA MedWatch-ready drafts with zero unreviewed submissions.',
    aiDuration: '10m 15s',
    fitScore: 88,
    aiRecommendation: 'Hold & Redline — Require Medical Safety HITL Lock',
    recTone: 'amber',
    proposedSolution:
      'Multi-agent AE classification & severity scoring pipeline feeding a locked Human-in-the-Loop Pharmacovigilance Nurse/QA review queue.',
    riskFlags: [
      'HIGH: Client initially requested "fully autonomous FDA reporting"—violates HITL governance policy.',
      'Requires HIPAA/PII redaction layer before LLM classification.'
    ],
    hitlChecklist: [
      'Redlined SOW to mandate 100% human clinical review before external submission',
      'Scoped PII redaction guardrail & immutable audit log',
      'Aligned Phase 1 to internal triage dashboard before regulatory integration'
    ]
  },
  {
    id: 'rogue-crypto',
    label: 'Unaligned Custom ERP',
    client: 'Early-Stage Logistics Startup',
    channel: 'Cold Website Form',
    painPoints:
      '30-day goal: Wants a custom ground-up ERP replacement built by autonomous AI agents in 3 weeks with no documented SOPs or internal process owner.',
    aiDuration: '8m 18s',
    fitScore: 29,
    aiRecommendation: 'Recommend Pass — Fails Process & Governance Gate',
    recTone: 'rose',
    proposedSolution:
      'Decline custom build. Offer a 2-week paid "Optimize Before You Automate" process-mapping discovery workshop first, or gracefully pass.',
    riskFlags: [
      'CRITICAL: Zero documented manual workflows ("automating chaos produces faster waste").',
      'Unrealistic 3-week timeline with no designated client SME or HITL owner.'
    ],
    hitlChecklist: [
      'Confirmed opportunity fails minimum 70-point viability rubric (Score: 29)',
      'Protected engineering capacity from high-burn scope creep',
      'Drafted polite executive pass + optional process-mapping advisory offer'
    ]
  }
];

const MASTERSPEC_RECORDS = [
  {
    id: 'rtd-shake',
    sku: 'MS-2041-GLB',
    name: 'Functional Nutrition RTD Shake (Global Export)',
    category: 'Nutritional Beverage · Multi-Country',
    standard: 'FDA 21 CFR 111 / 117 · Canada CFIA · UK/EU',
    status: 'Commercial Active',
    primaryCoMan: 'Midwest Aseptic Partners (Plant #2)',
    markets: 'U.S., Canada, UK',
    summaryMetrics: {
      rft: '98.4%',
      copqYtd: '$14,200',
      costAvoidanceYtd: '$70,300',
      openCapas: 1
    },
    general: {
      description:
        'Ready-to-drink high-protein functional nutrition shake packaged in 330mL aseptic cartons for U.S., Canadian, and UK retail channels. Governed end-to-end inside a single living MasterSpec database from formulation lock through commercial manufacturing, lab verification, and vendor scorecards.',
      owner: 'VP Global Quality Operations & PMO',
      effectiveDate: 'Rev 4.2 · Active Since Q1 2024',
      lifecyclePhase: 'Commercial Production (86 Executed Lots · 644 LIMS Tests)'
    },
    specs: [
      { pillar: '01. Identity', spec: 'Vanilla-Bean Functional RTD Shake, pH 6.6–6.9, brix 14.2 ± 0.4', control: 'COA + ISO 17025 ID' },
      { pillar: '02. Formula / BOM', spec: 'Active Blend 300mg/serving (95–110% label claim); Zero unauthorized excipient swaps', control: 'Locked Master BOM' },
      { pillar: '03. Safety Limits', spec: 'Commercial sterility (aseptic), TPC <10 CFU/mL, Heavy Metals <USP <232>, Milk allergen declared', control: 'HACCP / CCP-1 & LIMS' },
      { pillar: '04. Packaging', spec: '330mL Tetra Prisma Aseptic · Approved Line #4 (Filler ID: TP-402) only', control: 'Equipment Lock CCR' },
      { pillar: '05. Labeling', spec: 'Market-specific artwork: US-LBL-04A (FDA), CA-LBL-04B (Bilingual CFIA), UK-LBL-04C', control: 'Pre-Run Line Clearance' },
      { pillar: '06. Shipping & Handling', spec: 'Ambient 50–80°F; pallet Ti-Hi 12x4; 12-month real-time stability verified', control: 'Distribution Release' }
    ],
    quality: {
      counts: { changeControls: 4, capas: 1, oos: 1, deviations: 3, copq: '$14,200' },
      records: [
        { id: 'CCR-2026-019', type: 'Change Control', summary: 'Added secondary protein isolate supplier after 3-lot qualification', status: 'Approved & Closed', impact: '$0 COPQ' },
        { id: 'DEV-2026-044', type: 'Deviation', summary: 'Minor carton coder ink smudge during Shift 2 startup (42 cases culled)', status: 'Closed', impact: '$1,850 COPQ' },
        { id: 'OOS-2026-008', type: 'OOS', summary: 'Retain viscosity slightly elevated at 9-mo accelerated point; re-test confirmed lab prep error', status: 'Closed (Lab Error)', impact: '$1,100 COPQ' },
        { id: 'CAPA-2026-011', type: 'CAPA', summary: 'Standardize bilingual vs. U.S. label staging cages prior to Line #4 changeover', status: 'Open (Due in 12d)', impact: 'Preventive' }
      ],
      bootsOnGround: [
        {
          id: 'BOG-2026-07',
          date: 'Oct 14, 2026',
          site: 'Midwest Aseptic Partners — Plant #2 (Pre-Run Production Witnessing)',
          auditor: 'Albert Rembert (VP Quality Ops)',
          finding:
            'During pre-run floor walk prior to a 45,000-unit Canadian export run, caught staging crew loading U.S. domestic label rolls (US-LBL-04A) onto Line #4 instead of bilingual Canadian CFIA labels (CA-LBL-04B). Halted startup before a single carton ran.',
          costBreakdown: [
            { item: 'Scrapped Label Roll Stock Avoided', amount: '$6,800' },
            { item: 'Full Lost Production Day & Changeover Avoided', amount: '$18,500' },
            { item: 'Downstream Rework / Customs Hold / Recall Exposure Avoided', amount: '$45,000' }
          ],
          totalAvoided: '$70,300'
        }
      ]
    },
    manufacturing: {
      batchRecords: [
        { lot: 'LOT-261014A', date: 'Oct 14, 2026', line: 'Line #4 (TP-402)', yield: '99.1%', status: 'Released' },
        { lot: 'LOT-260928B', date: 'Sep 28, 2026', line: 'Line #4 (TP-402)', yield: '98.7%', status: 'Released' },
        { lot: 'LOT-260902A', date: 'Sep 02, 2026', line: 'Line #4 (TP-402)', yield: '97.4%', status: 'Released (w/ DEV-044)' }
      ],
      limsData: [
        { lot: 'LOT-261014A', test: 'Active Potency (HPLC)', limit: '95.0 – 110.0%', result: '102.4%', status: 'Pass' },
        { lot: 'LOT-261014A', test: 'Aseptic Commercial Sterility', limit: 'Negative / No Growth', result: 'Negative', status: 'Pass' },
        { lot: 'LOT-261014A', test: 'Heavy Metals (ICP-MS)', limit: '< 0.5 ppm Pb', result: '0.04 ppm', status: 'Pass' },
        { lot: 'LOT-260928B', test: 'Active Potency (HPLC)', limit: '95.0 – 110.0%', result: '100.8%', status: 'Pass' }
      ]
    },
    vendors: [
      { name: 'Midwest Aseptic Partners', role: 'Primary Co-Man (Aseptic)', rft: '98.4%', otd: '96.0%', openCapas: 1, tier: 'Tier 1 — Watch Label Staging' },
      { name: 'Nordic Dairy Ingredients', role: 'Protein Isolate Supplier', rft: '99.6%', otd: '99.0%', openCapas: 0, tier: 'Tier 1 — Preferred' },
      { name: 'Tri-State Print & Label', role: 'Multi-Country Label Vendor', rft: '94.1%', otd: '92.5%', openCapas: 1, tier: 'Tier 2 — Color-Code Cartons' }
    ],
    aiAnalysis: {
      headline: 'Strong Manufacturing & Lab Control; Label Staging is #1 Operational Risk',
      performanceSnapshot:
        'Across 86 commercial lots and 644 LIMS assays, product potency averages 101.6% of label claim with 98.4% Right First Time (RFT) yield and zero microbiological failures.',
      qualitySnapshot:
        'YTD COPQ is tightly contained at $14,200 (0.19% of COGS), while proactive "Boots on the Ground" presence generated $70,300 in documented cost avoidance—a 4.9x ROI over total COPQ.',
      risks: [
        'HIGH: Similar pallet packaging between U.S. and Canadian label rolls created a near-miss mislabeling event on Line #4.',
        'LOW: Minor coder alignment drift on Shift 2 startups (addressed via operator checklist).'
      ],
      recommendations: [
        'Close CAPA-2026-011 by mandating color-coded country staging cages and barcode scanner interlocks before Line #4 startup.',
        'Maintain Nordic Dairy Ingredients as preferred primary supplier; expand SKU allocation.'
      ]
    }
  },
  {
    id: 'skincare',
    sku: 'MS-1088-COS',
    name: 'Prestige Dual-Pump Serum (ISO 22716)',
    category: 'Prestige Skincare · Global Cosmetic',
    standard: 'ISO 22716 · MoCRA · EU Cosmetics Reg.',
    status: 'Commercial Active',
    primaryCoMan: 'Pacific Prestige Formulations (CA)',
    markets: 'U.S., EU, Prestige Retail',
    summaryMetrics: {
      rft: '99.2%',
      copqYtd: '$6,400',
      costAvoidanceYtd: '$52,000',
      openCapas: 0
    },
    general: {
      description:
        'Dual-chamber prestige skincare serum combining stabilized active emulsion and botanical complex. Managed inside the MasterSpec SSOT to unify formula tolerances, pump torque specs, LIMS micro/stability data, and Co-Man audit performance.',
      owner: 'VP Global Quality Operations & PMO',
      effectiveDate: 'Rev 3.0 · Active Since Q3 2024',
      lifecyclePhase: 'Commercial Production (42 Executed Lots · 318 LIMS Tests)'
    },
    specs: [
      { pillar: '01. Identity', spec: 'Dual-chamber translucent gel + pearlized emulsion; pH 5.2–5.6', control: 'ISO 17025 Physical/Chem' },
      { pillar: '02. Formula / BOM', spec: 'Locked dual-phase ratios; preservative efficacy (USP <51>) verified', control: 'Master Formula Lock' },
      { pillar: '03. Safety Limits', spec: 'TAMC <100 CFU/g, TYMC <10 CFU/g, Absence of P. aeruginosa / S. aureus', control: 'LIMS Micro Release' },
      { pillar: '04. Packaging', spec: '30mL Airless Dual-Pump; torque 14–18 in-lb; vacuum leak test @ -20 inHg', control: 'Approved Line #2 Only' },
      { pillar: '05. Labeling', spec: 'INCI compliant US/EU folding carton + QR-code batch COA transparency link', control: 'Locked Artwork Rev 3.0' },
      { pillar: '06. Shipping & Handling', spec: 'Controlled 59–77°F; freeze-thaw cycle qualified (3 cycles)', control: 'Cold-Season Thermal Wrap' }
    ],
    quality: {
      counts: { changeControls: 2, capas: 0, oos: 0, deviations: 1, copq: '$6,400' },
      records: [
        { id: 'CCR-2026-009', type: 'Change Control', summary: 'Upgraded airless pump gasket material to eliminate high-altitude weeping', status: 'Approved & Closed', impact: '$0 COPQ' },
        { id: 'DEV-2026-021', type: 'Deviation', summary: 'Incoming folding carton varnish gloss variance rejected at receiving QA', status: 'Closed (Vendor Credit)', impact: '$6,400 COPQ' }
      ],
      bootsOnGround: [
        {
          id: 'BOG-2026-04',
          date: 'Aug 22, 2026',
          site: 'Pacific Prestige Formulations — Scale-Up & Line Witnessing',
          auditor: 'Albert Rembert (VP Quality Ops)',
          finding:
            'Observed unapproved homogenizer shear-speed adjustment during bulk compounding that risked emulsion separation at 90 days. Restored validated MasterSpec RPM profile in real time and verified viscosity before filling.',
          costBreakdown: [
            { item: 'Bulk Emulsion Batch Scrap Avoided (1,200 kg)', amount: '$31,000' },
            { item: 'Airless Pump Packaging & Filling Re-Run Avoided', amount: '$21,000' }
          ],
          totalAvoided: '$52,000'
        }
      ]
    },
    manufacturing: {
      batchRecords: [
        { lot: 'LOT-260822S', date: 'Aug 22, 2026', line: 'Compounder B / Line #2', yield: '99.4%', status: 'Released' },
        { lot: 'LOT-260715S', date: 'Jul 15, 2026', line: 'Compounder B / Line #2', yield: '99.1%', status: 'Released' }
      ],
      limsData: [
        { lot: 'LOT-260822S', test: 'Viscosity (Brookfield)', limit: '12,000 – 16,000 cP', result: '14,150 cP', status: 'Pass' },
        { lot: 'LOT-260822S', test: 'Microbial Plate Count (TAMC)', limit: '< 100 CFU/g', result: '< 10 CFU/g', status: 'Pass' },
        { lot: 'LOT-260822S', test: 'Vacuum Leak Integrity', limit: '0 Leaks @ -20 inHg', result: '0 Leaks', status: 'Pass' }
      ]
    },
    vendors: [
      { name: 'Pacific Prestige Formulations', role: 'Primary Cosmetic CMO', rft: '99.2%', otd: '98.5%', openCapas: 0, tier: 'Tier 1 — Preferred' },
      { name: 'EuroAirless Packaging', role: 'Dual-Pump Component Supplier', rft: '98.8%', otd: '97.0%', openCapas: 0, tier: 'Tier 1 — Preferred' },
      { name: 'Apex Luxury Cartons', role: 'Secondary Folding Cartons', rft: '93.5%', otd: '91.0%', openCapas: 0, tier: 'Tier 2 — Incoming Audit' }
    ],
    aiAnalysis: {
      headline: 'Zero Open CAPAs & 99.2% RFT — Exemplary ISO 22716 Control',
      performanceSnapshot:
        '42 consecutive lots released with zero OOS results and 99.2% RFT. Airless pump gasket upgrade (CCR-2026-009) eliminated transit weeping complaints.',
      qualitySnapshot:
        'Boots on the Ground compounding oversight prevented a $52,000 bulk batch failure, keeping YTD COPQ at just $6,400 (recovered via vendor credit).',
      risks: [
        'MEDIUM: Secondary carton print vendor (Apex) showed varnish consistency drift at incoming inspection.',
        'LOW: Operator adherence to compounding shear-speed setpoints requires locked HMI recipe control.'
      ],
      recommendations: [
        'Lock Compounder B shear-speed parameters into HMI recipe permissions at Pacific Prestige.',
        'Require pre-shipment color/varnish drawdown approval from Apex Luxury Cartons.'
      ]
    }
  }
];

const QUADRANT_PLAYBOOK = [
  {
    id: 'quick-wins',
    num: '1',
    title: 'Quick Wins',
    axisTag: 'High Impact · Low Effort',
    tone: 'emerald',
    action: 'Move forward immediately.',
    guidance:
      'These projects deliver the highest return on investment with minimal resource drain, making them ideal for building momentum and clearing immediate bottlenecks.'
  },
  {
    id: 'big-bets',
    num: '2',
    title: 'Major Projects / Big Bets',
    axisTag: 'High Impact · High Effort',
    tone: 'amber',
    action: 'Move forward selectively with dedicated planning.',
    guidance:
      'Because these require heavy capital, cross-functional coordination, or long timelines, break them into smaller milestones and secure clear stakeholder alignment before committing full capacity.'
  },
  {
    id: 'fill-ins',
    num: '3',
    title: 'Fill-Ins',
    axisTag: 'Low Impact · Low Effort',
    tone: 'slate',
    action: 'Defer until you have spare bandwidth.',
    guidance:
      'Do not let these displace higher-value work, though they can be useful for team downtime or bundled into larger releases.'
  },
  {
    id: 'time-sinks',
    num: '4',
    title: 'Time Sinks / Money Pits',
    axisTag: 'Low Impact · High Effort',
    tone: 'rose',
    action: 'Shelve, redesign, or eliminate.',
    guidance:
      'These initiatives consume disproportionate budget and team capacity without moving core goals forward. Only revisit them if you can strip down the scope to lower the effort.'
  }
];

const EXECUTIVE_BIO_DATA = {
  name: 'ALBERT REMBERT',
  subtitle:
    'Chief Quality Officer / VP of Global Quality, Operations, Food Safety, PMO & Applied AI Governance',
  contactLine:
    'Greater Atlanta, GA (Open to Relocation & Global Travel)  |  323-989-2926  |  albert.rembert99@gmail.com  |  AlbertRembert.com',
  kpis: [
    { value: '30+ Years', sub: 'Owned & Asset-Light Multi-Site Leadership' },
    { value: '30 Plants', sub: '100% GQMS/GFSI in 9 Mos · 0 FDA & SQF Observations' },
    { value: '75% – 80%', sub: 'CAPA Backlog Slashed (Kerry Foods & Sandoz)' },
    { value: 'Applied AI & PMO', sub: 'HITL Ops, Copilot/Cowork, ISO 17025/34 & Board AI' }
  ],
  profileParagraphs: [
    'Albert Rembert is a transformational Global Operations, Quality, Food Safety, PMO, and Applied AI Governance Executive with more than 30 years of progressive leadership across Food & Beverage, Consumer Packaged Goods (CPG), Prestige Beauty/Skincare, Nutraceuticals, Pharmaceuticals, and Medical Devices/Combination Products. A U.S. Navy Nuclear Power Veteran and Chemical Engineer, Albert pairs high-consequence engineering rigor with hands-on "Boots on the Ground" execution—spanning both large owned manufacturing networks (up to 30 plants) and asset-light, multi-site CMO/CDMO models to protect consumers, optimize margins, and accelerate Right First Time (RFT) commercialization.',
    'Currently serving as Head of AI Operations & Business Process Applications at Copernicus AI (Aug 2026–Present, reporting to the COO), Albert operates an Autonomous Operations System (AOS)—architecting Human-in-the-Loop (HITL) quality gates, custom PMO/Asana vetting tools, operational KPI dashboards, and Microsoft 365 Copilot & Claude Cowork workflow integrations. Previously as VP of Global Quality Operations & PMO at Niagen Bioscience (2018–2026), he architected an asset-light CMO/CDMO network supported by an in-house cGMP pilot plant and ISO 17025/17034 lab, built Enterprise Portfolio Governance from zero (-50% NPD cycle time), instituted monthly COPQ reviews, and was tapped by the CEO to lead Corporate AI Governance and advise the Board of Directors.'
  ],
  impactBullets: [
    {
      lead: 'Applied AI Operations, HITL Quality Gating & Custom PMO Tools (Copernicus AI):',
      body: 'Process owner of an Autonomous Operations System (AOS) and Operations Console—serving as "the throttle and the brake" on an autonomous multi-agent engine via HITL review queues and release gates, cutting client intake review from 4 days to 1 hour. Built custom project management tools, live operations dashboards, and an Asana-integrated opportunity vetting app, while leading Microsoft 365 Copilot and Claude Cowork integration and governance training.'
    },
    {
      lead: 'Asset-Light Multi-Site CMO/CDMO Network & 3-Prong Commercialization (Niagen Bioscience):',
      body: 'Governed global external manufacturing via a SKU-to-CMO capability matrix, Master Specifications, and proactive "Boots on the Ground" live production witnessing—preventing failures upstream across pharma-grade API and an adjustable pen injectable combination device (21 CFR 820 / ISO 13485); solid dosage, powdered nutrition, and dairy/non-dairy shakes (21 CFR 111/117); and prestige skincare (ISO 22716). Built and accredited the in-house cGMP pilot plant and ISO 17025/17034 botanical reference lab.'
    },
    {
      lead: 'Enterprise Portfolio Governance & Global PMO Transformation (Niagen Bioscience):',
      body: 'Created a centralized, executive-visible project portfolio database and objective viability-scoring rubric where none existed—mapping critical R&D, Supply Chain, Quality, and Marketing resources by percent utilization, shelving low-ROI "pet projects," cutting NPD idea-to-prototype cycle time by 50%, and migrating priority launches onto an AI-enabled PMO platform.'
    },
    {
      lead: "Multi-Site Owned-Plant QFS Harmonization (Kerry Foods & King's Hawaiian):",
      body: "Directed 46 quality managers across 30 Americas plants (coatings, seasonings, dairy, specialty ingredients via spray drying, dry blending, fermentation, extrusion, and aseptic processing), achieving 100% GQMS/GFSI/HACCP compliance in 9 months, passing 2 FDA and 4 SQF audits with zero observations, and coaching 70%+ of regional leaders. Built King's Hawaiian's 3-plant corporate QA organization (50+ staff, SQF Level 3) and enterprise mock recall/crisis-simulation protocols."
    },
    {
      lead: "Operational Turnarounds, COGS/VAVE & Pharma Rigor (Delicious Beverage, SBG Global, Wyeth, Sandoz, Eli Lilly, Kraft):",
      body: "Founded and scaled Delicious Beverage (multi-state QSR & 4 licensees) to profitability in 12 months. Served as Interim CEO at Geno's Foods (-20% COGS, +300% sourcing efficiency) and led a +70% plant efficiency crisis recovery in Ipswich, MA (SBG Global). Delivered major CAPA/Change Control turnarounds at Sandoz (-80% backlog), Wyeth (+320% efficiency), and Eli Lilly ($600K+ savings), and co-led a $14M CapEx launch ($0.38/lb Value Engineering savings) at Kraft Foods."
    }
  ],
  targetMandate: [
    { label: 'Roles', text: 'CQO, VP Operations, VP Quality, Head of QFS, Sr. Director PMO/COE' },
    { label: 'Sectors', text: 'Food & Beverage, CPG, Prestige Beauty, Nutraceuticals, Biotech, Pharma, Med-Device, QSR' },
    { label: 'Mobility', text: 'Greater Atlanta, GA; open to relocation & global travel' }
  ],
  credentials: [
    { label: 'Standards', text: 'FDA (FSMA / 21 CFR 11, 58, 111, 117, 210/211, 820 QMSR), EMA/MHRA, USDA, GFSI, SQF, HACCP, ISO 13485/17025/17034/22716' },
    { label: 'Education', text: 'B.S. Chemical Engineering, Univ. of Illinois Urbana-Champaign (1996)' },
    { label: 'Credentials', text: 'U.S. Navy Nuclear Power Engineer (SSBN 655); Certified Six Sigma Practitioner; Certified Lead Auditor' }
  ]
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeLens, setActiveLens] = useState('overview');
  const [impactCategory, setImpactCategory] = useState('All Impact');
  const [selectedMetric, setSelectedMetric] = useState(IMPACT_METRICS[0]);
  const [caseFilter, setCaseFilter] = useState('All');
  const [activeCaseModal, setActiveCaseModal] = useState(null);
  const [showWasteAudit, setShowWasteAudit] = useState(true);
  const [selectedFlowNodeId, setSelectedFlowNodeId] = useState('gate1');
  const [activePillar, setActivePillar] = useState(MASTER_SPEC_PILLARS[0]);
  const [activeLifecycleStage, setActiveLifecycleStage] = useState(MASTER_SPEC_LIFECYCLE[2]);
  const [timelineFilter, setTimelineFilter] = useState('All');
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [bioModalOpen, setBioModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const [activeSimTab, setActiveSimTab] = useState('masterspec');
  const [aosScenarioId, setAosScenarioId] = useState('law-firm-intake');
  const [aosStage, setAosStage] = useState('hitl');
  const [aosDecision, setAosDecision] = useState(null);
  const [msSkuId, setMsSkuId] = useState('rtd-shake');
  const [msSectionTab, setMsSectionTab] = useState('quality');
  const [msAiGenerating, setMsAiGenerating] = useState(false);
  const [matrixProjects, setMatrixProjects] = useState(PMO_MATRIX_INITIAL_PROJECTS);
  const [selectedMatrixProjId, setSelectedMatrixProjId] = useState('mx-6');

  const currentLensObj = useMemo(
    () => LENSES.find((l) => l.id === activeLens) || LENSES[0],
    [activeLens]
  );

  const orderedKpis = useMemo(
    () => currentLensObj.kpiOrder.map((id) => KPIS[id]),
    [currentLensObj]
  );

  const filteredMetrics = useMemo(() => {
    if (impactCategory === 'All Impact') return IMPACT_METRICS;
    return IMPACT_METRICS.filter((m) => m.category === impactCategory);
  }, [impactCategory]);

  const filteredCases = useMemo(() => {
    if (caseFilter === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.tag === caseFilter);
  }, [caseFilter]);

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === 'All') return TIMELINE_ITEMS;
    return TIMELINE_ITEMS.filter((item) => item.categories.includes(timelineFilter));
  }, [timelineFilter]);

  const activeAosScenario = useMemo(
    () => AOS_SCENARIOS.find((s) => s.id === aosScenarioId) || AOS_SCENARIOS[0],
    [aosScenarioId]
  );

  const activeMasterSpec = useMemo(
    () => MASTERSPEC_RECORDS.find((r) => r.id === msSkuId) || MASTERSPEC_RECORDS[0],
    [msSkuId]
  );

  const matrixComputed = useMemo(() => {
    const items = matrixProjects.map((p) => {
      const avgTeamLoad = Math.round(
        (p.capacity.rd + p.capacity.sc + p.capacity.qa + p.capacity.mktg) / 4
      );
      const resourceDrain = Math.min(100, Math.round(avgTeamLoad * 2.5));
      const valueScore = Math.round((p.goalAlignment + p.commercialRoi + p.strategicImpact) / 3);
      const effortScore = Math.round((resourceDrain + p.regulatoryTech + p.capexTimeline) / 3);
      const rubricScore = Math.round(valueScore * 0.6 + (100 - effortScore) * 0.4);

      let quadrant = 'fill-ins';
      if (valueScore >= 50 && effortScore < 50) quadrant = 'quick-wins';
      else if (valueScore >= 50 && effortScore >= 50) quadrant = 'big-bets';
      else if (valueScore < 50 && effortScore >= 50) quadrant = 'time-sinks';

      const recommendation =
        quadrant === 'quick-wins'
          ? 'Fund Now (Quick Win)'
          : quadrant === 'big-bets'
          ? 'Phase / Plan (Big Bet)'
          : quadrant === 'fill-ins'
          ? 'Defer (Fill-In)'
          : 'Shelve (Time Sink)';
      const recTone =
        quadrant === 'quick-wins'
          ? 'emerald'
          : quadrant === 'big-bets'
          ? 'amber'
          : quadrant === 'time-sinks'
          ? 'rose'
          : 'slate';

      return {
        ...p,
        avgTeamLoad,
        resourceDrain,
        valueScore,
        effortScore,
        rubricScore,
        quadrant,
        recommendation,
        recTone
      };
    });

    const activeItems = items.filter((p) => p.active);
    const totals = activeItems.reduce(
      (acc, p) => ({
        rd: acc.rd + p.capacity.rd,
        sc: acc.sc + p.capacity.sc,
        qa: acc.qa + p.capacity.qa,
        mktg: acc.mktg + p.capacity.mktg
      }),
      { ...BASELINE_KTLO_LOAD }
    );
    const maxLoad = Math.max(totals.rd, totals.sc, totals.qa, totals.mktg);
    const overloadedTeams = [
      totals.rd > 100 ? 'R&D' : null,
      totals.sc > 100 ? 'Supply Chain' : null,
      totals.qa > 100 ? 'Quality' : null,
      totals.mktg > 100 ? 'Marketing' : null
    ].filter(Boolean);

    const avgScore =
      activeItems.length > 0
        ? Math.round(activeItems.reduce((sum, p) => sum + p.rubricScore, 0) / activeItems.length)
        : 0;
    const avgAlignment =
      activeItems.length > 0
        ? Math.round(activeItems.reduce((sum, p) => sum + p.goalAlignment, 0) / activeItems.length)
        : 0;

    const allTimeSinks = items.filter((p) => p.quadrant === 'time-sinks');
    const activeTimeSinks = allTimeSinks.filter((p) => p.active);
    const trappedTotals = activeTimeSinks.reduce(
      (acc, p) => ({
        rd: acc.rd + p.capacity.rd,
        sc: acc.sc + p.capacity.sc,
        qa: acc.qa + p.capacity.qa,
        mktg: acc.mktg + p.capacity.mktg
      }),
      { rd: 0, sc: 0, qa: 0, mktg: 0 }
    );
    const trappedAvgBandwidth = Math.round(
      (trappedTotals.rd + trappedTotals.sc + trappedTotals.qa + trappedTotals.mktg) / 4
    );

    const selectedItem = items.find((p) => p.id === selectedMatrixProjId) || items[0];

    return {
      items,
      activeItems,
      totals,
      maxLoad,
      overloadedTeams,
      avgScore,
      avgAlignment,
      allTimeSinks,
      activeTimeSinks,
      trappedTotals,
      trappedAvgBandwidth,
      selectedItem
    };
  }, [matrixProjects, selectedMatrixProjId]);

  const updateMatrixSlider = (projectId, field, newVal) => {
    setMatrixProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, [field]: Number(newVal) } : p))
    );
  };

  const updateCapacitySlider = (projectId, dept, newVal) => {
    setMatrixProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, capacity: { ...p.capacity, [dept]: Number(newVal) } }
          : p
      )
    );
  };

  const toggleProjectSelection = (projectId) => {
    setMatrixProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, active: !p.active } : p))
    );
  };

  const simulateAsIsAllActive = () => {
    setMatrixProjects((prev) =>
      prev.map((p) => ({ ...p, active: p.id !== 'mx-5' }))
    );
  };

  const applyAiPmoRecommendation = () => {
    setMatrixProjects((prev) =>
      prev.map((p) => {
        const computed = matrixComputed.items.find((i) => i.id === p.id);
        const keepActive =
          computed && (computed.quadrant === 'quick-wins' || computed.quadrant === 'big-bets');
        return { ...p, active: Boolean(keepActive) };
      })
    );
  };

  const toggleShelveTimeSinks = () => {
    const hasActiveSinks = matrixComputed.activeTimeSinks.length > 0;
    setMatrixProjects((prev) =>
      prev.map((p) => {
        const computed = matrixComputed.items.find((i) => i.id === p.id);
        if (computed && computed.quadrant === 'time-sinks') {
          return { ...p, active: !hasActiveSinks };
        }
        return p;
      })
    );
  };

  const resetMatrixProjects = () => {
    setMatrixProjects(PMO_MATRIX_INITIAL_PROJECTS);
    setSelectedMatrixProjId('mx-6');
  };

  const jumpToMatrixProject = (projectId) => {
    setSelectedMatrixProjId(projectId);
    setActiveSimTab('pmo');
    scrollToSection('simulators');
  };

  const handleRunAosAgent = (scenarioId) => {
    const nextId = scenarioId || aosScenarioId;
    setAosScenarioId(nextId);
    setAosDecision(null);
    setAosStage('running');
    setTimeout(() => {
      setAosStage('hitl');
    }, 850);
  };

  const handleGenerateMsAiReport = () => {
    setMsSectionTab('ai');
    setMsAiGenerating(true);
    setTimeout(() => {
      setMsAiGenerating(false);
    }, 700);
  };

  const handleLensChange = (lensId) => {
    setActiveLens(lensId);
    const lens = LENSES.find((l) => l.id === lensId);
    if (lens) {
      setCaseFilter(lens.caseFilter);
    }
  };

  const handleCategoryChange = (cat) => {
    setImpactCategory(cat);
    const nextList =
      cat === 'All Impact'
        ? IMPACT_METRICS
        : IMPACT_METRICS.filter((m) => m.category === cat);
    if (nextList.length > 0) {
      setSelectedMetric(nextList[0]);
    }
  };

  const handleCopy = (text, field) => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handlePrintExecutiveBio = () => {
    window.print();
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased bg-slate-50 text-slate-900 selection:bg-teal-500/20 selection:text-teal-900">
      {/* =====================================================================
          1. STICKY TOP NAVIGATION BAR (Option A — Executive Boardroom)
      ===================================================================== */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/95 border-b border-slate-200/90 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm tracking-tight shadow-sm group-hover:scale-105 transition-transform bg-[#1B365D] text-white border border-[#1B365D]">
                AR
              </div>
              <div className="text-left">
                <div className="font-semibold tracking-wider text-sm sm:text-base leading-none text-[#1B365D]">
                  ALBERT REMBERT
                </div>
                <div className="text-[10px] tracking-widest uppercase mt-0.5 hidden sm:block font-semibold text-teal-700">
                  Executive Command Center
                </div>
              </div>
            </button>

            <nav className="hidden md:flex items-center gap-6">
              {[
                { label: 'Impact', id: 'impact' },
                { label: 'Case Studies', id: 'case-studies' },
                { label: 'Philosophy', id: 'philosophy' },
                { label: 'Simulators', id: 'simulators' },
                { label: 'Timeline', id: 'timeline' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-slate-600 hover:text-[#1B365D] transition-colors"
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => setBioModalOpen(true)}
                className="text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                1-Page Bio
              </button>

              <button
                onClick={() => setContactModalOpen(true)}
                className="px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-sm flex items-center gap-1.5 bg-[#1B365D] hover:bg-[#13294B] text-white"
              >
                Connect
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </nav>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:text-[#1B365D] hover:bg-slate-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-b px-4 pt-2 pb-4 space-y-1 bg-white border-slate-200">
            {[
              { label: 'Impact Dashboard', id: 'impact' },
              { label: 'Case Studies', id: 'case-studies' },
              { label: 'Operating Philosophy', id: 'philosophy' },
              { label: 'Live Simulators', id: 'simulators' },
              { label: 'Career Timeline', id: 'timeline' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setBioModalOpen(true);
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-teal-700 hover:bg-teal-50"
            >
              View / Download 1-Page Executive Bio
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setContactModalOpen(true);
              }}
              className="mt-2 w-full px-4 py-2.5 rounded-lg font-semibold text-sm text-center bg-[#1B365D] text-white"
            >
              Connect with Albert
            </button>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO COMMAND CENTER (Option A — Executive Boardroom)
      ===================================================================== */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-white via-slate-50/80 to-slate-100/70 text-[#0F2342] border-slate-200 print:hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #1B365D 1px, transparent 1px), linear-gradient(to bottom, #1B365D 1px, transparent 1px)',
            backgroundSize: '44px 44px'
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold tracking-wide mb-5 bg-[#1B365D]/[0.06] border-[#1B365D]/20 text-[#1B365D]">
                <Award className="w-3.5 h-3.5 text-teal-700" />
                <span>30+ Years · U.S. Navy Nuclear · Chemical Engineer · Applied AI Operations</span>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold tracking-wide mb-5 bg-[#1B365D]/[0.06] border-[#1B365D]/20 text-[#1B365D]">
                <Award className="w-3.5 h-3.5 text-teal-700" />
                <span>30+ Years of Quality Excellence · U.S. Navy Nuclear · Chemical Engineer</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-[#0F2342]">
                Protecting the World’s <span className="text-teal-700">Most Beloved Brands</span> Through{' '}
                <span className="text-[#B87E14]">30+ Years of Quality Excellence</span> &amp; Operational Rigor
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-3xl text-slate-600">
                {currentLensObj.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollToSection('simulators')}
                  className="px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 bg-[#1B365D] hover:bg-[#13294B] text-white shadow-md shadow-[#1B365D]/15"
                >
                  <Sliders className="w-4 h-4" />
                  Launch Live Executive Simulators
                </button>
                <button
                  onClick={() => setBioModalOpen(true)}
                  className="px-5 py-3 rounded-xl font-semibold text-sm border transition-all flex items-center gap-2 bg-white hover:bg-slate-50 text-[#1B365D] border-slate-300 shadow-sm"
                >
                  <FileText className="w-4 h-4 text-[#B87E14]" />
                  1-Page Executive Bio (PDF)
                </button>
                <button
                  onClick={() => scrollToSection('case-studies')}
                  className="px-5 py-3 rounded-xl font-semibold text-sm border transition-all flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border-slate-300 shadow-sm"
                >
                  Turnaround Case Studies
                  <ArrowRight className="w-4 h-4 text-teal-700" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border p-5 bg-white border-slate-200/90 shadow-md shadow-slate-200/60">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#1B365D]">
                  Executive Profile
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full animate-pulse bg-emerald-500" />
                  Open to C-Suite / VP
                </span>
              </div>
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 shrink-0 mt-0.5 text-[#B87E14]" />
                  <div>
                    <div className="font-semibold text-[#0F2342]">Current Role</div>
                    <div className="text-slate-600">
                      Head of AI Operations &amp; Business Process Applications, Copernicus AI
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Compass className="w-4 h-4 shrink-0 mt-0.5 text-teal-700" />
                  <div>
                    <div className="font-semibold text-[#0F2342]">Prior VP Scale</div>
                    <div className="text-slate-600">
                      VP Global Quality Operations &amp; PMO (Niagen) · 30 Plants (Kerry Foods)
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#B87E14]" />
                  <div>
                    <div className="font-semibold text-[#0F2342]">Location &amp; Mobility</div>
                    <div className="text-slate-600">
                      Greater Atlanta, GA · Open to Relocation &amp; Global Travel
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 p-4 rounded-2xl border bg-white border-slate-200/90 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1B365D]">
                <Sparkles className="w-4 h-4 text-[#B87E14]" />
                <span>Choose Your Executive Lens</span>
              </div>
              <span className="text-xs text-slate-500">
                Dynamically reorders KPIs &amp; filters case studies to match your search
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {LENSES.map((lens) => {
                const isActive = activeLens === lens.id;
                return (
                  <button
                    key={lens.id}
                    onClick={() => handleLensChange(lens.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-[#1B365D] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 border border-slate-200/80'
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {orderedKpis.map((kpi, idx) => {
              const isHighlighted = activeLens !== 'overview' && idx === 0;
              return (
                <div
                  key={kpi.id}
                  className={`rounded-xl p-5 border transition-all duration-300 bg-white ${
                    isHighlighted
                      ? 'border-[#1B365D] ring-1 ring-[#1B365D]/20 shadow-md'
                      : 'border-slate-200/90 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {kpi.title}
                    </span>
                    {isHighlighted && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#1B365D]/10 text-[#1B365D]">
                        Primary Fit
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                      kpi.accent === 'teal' ? 'text-[#1B365D]' : 'text-[#B87E14]'
                    }`}
                  >
                    {kpi.metric}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{kpi.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 pt-7 border-t border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-500">
              Protecting &amp; Scaling Iconic Brands Across Food, Pharma, Beauty &amp; AI
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {ICONIC_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="px-3.5 py-2.5 rounded-lg border bg-white border-slate-200/90 shadow-xs"
                >
                  <div className="text-sm font-semibold text-[#0F2342]">{brand.name}</div>
                  <div className="text-[11px] mt-0.5 text-slate-500">{brand.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. QUANTIFIED TURNAROUND IMPACT DASHBOARD (Live Recharts)
      ===================================================================== */}
      <section id="impact" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/80 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
                <BarChart3 className="w-4 h-4" />
                <span>Quantified Executive Performance</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2342]">
                Turnaround &amp; Efficiency Benchmarks
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Filter verified operational turnarounds across Pharma, Food &amp; Beverage, CPG, and AI. Click any bar to inspect the executive story behind the number.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All Impact', 'Quality & Compliance', 'Operations & Cost', 'Speed & Cycle Time'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                    impactCategory === cat
                      ? 'bg-[#1B365D] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-[#0F2342] uppercase tracking-wider">
                  Magnitude of Verified Improvement (%)
                </h3>
                <span className="text-xs text-slate-500">Click any bar to inspect story</span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={filteredMetrics}
                    layout="vertical"
                    margin={{ top: 5, right: 28, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} unit="%" />
                    <YAxis
                      type="category"
                      dataKey="shortName"
                      width={145}
                      tick={{ fontSize: 11, fill: '#1E293B', fontWeight: 600 }}
                    />
                    <Tooltip
                      cursor={{ fill: '#F1F5F9' }}
                      formatter={(_val, _name, props) => [props.payload.displayValue, props.payload.company]}
                      contentStyle={{
                        borderRadius: '10px',
                        border: '1px solid #CBD5E1',
                        fontSize: '12px'
                      }}
                    />
                    <Bar
                      dataKey="value"
                      radius={[0, 6, 6, 0]}
                      barSize={22}
                      onClick={(data) => {
                        if (data && data.payload) setSelectedMetric(data.payload);
                      }}
                      className="cursor-pointer"
                    >
                      {filteredMetrics.map((entry) => (
                        <Cell
                          key={entry.id}
                          fill={entry.color}
                          opacity={selectedMetric?.id === entry.id ? 1 : 0.72}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0F2342] text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-700/80">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                    Selected Benchmark
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300">
                    {selectedMetric.category}
                  </span>
                </div>
                <div className="mt-5">
                  <div className="text-4xl font-extrabold text-[#EAB348] tracking-tight">
                    {selectedMetric.displayValue}
                  </div>
                  <h3 className="text-xl font-bold mt-1 text-white">{selectedMetric.name}</h3>
                  <div className="text-xs font-semibold text-teal-300 mt-0.5">{selectedMetric.company}</div>
                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">{selectedMetric.story}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-400">
                <span>Click any bar on the left to switch benchmarks</span>
                <TrendingUp className="w-4 h-4 text-teal-400" />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {SPOTLIGHT_COMPARISONS.map((spot) => (
              <div
                key={spot.title}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h4 className="text-sm font-bold text-[#0F2342] leading-snug">{spot.title}</h4>
                    <span className="shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                      {spot.badge}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-200/70">
                      <span className="font-bold text-rose-800">{spot.beforeLabel}: </span>
                      <span className="font-semibold text-rose-900">{spot.beforeValue}</span>
                      <p className="text-slate-600 mt-0.5">{spot.beforeDesc}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200/70">
                      <span className="font-bold text-emerald-800">{spot.afterLabel}: </span>
                      <span className="font-semibold text-emerald-900">{spot.afterValue}</span>
                      <p className="text-slate-600 mt-0.5">{spot.afterDesc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. FLAGSHIP EXECUTIVE CASE STUDIES
      ===================================================================== */}
      <section id="case-studies" className="py-16 lg:py-20 border-b bg-white border-slate-200/80 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2 text-amber-700">
                <FileText className="w-4 h-4" />
                <span>Verified Turnaround Narratives</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2342]">
                Flagship Executive Case Studies
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Real breaking points, hands-on operational playbooks, and quantified outcomes. Click any card to open the full executive reader.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'All',
                'Quality & Food Safety',
                'PMO & Commercialization',
                'Operations Turnaround',
                'Applied AI Operations'
              ].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setCaseFilter(tag)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                    caseFilter === tag
                      ? 'bg-[#1B365D] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCases.map((cs) => (
              <div
                key={cs.id}
                onClick={() => setActiveCaseModal(cs)}
                className="group cursor-pointer rounded-2xl border shadow-sm hover:shadow-md p-6 transition-all flex flex-col justify-between bg-slate-50/70 hover:bg-white border-slate-200 hover:border-teal-500/60"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0F2342]/10 text-[#0F2342]">
                      {cs.tag}
                    </span>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-full border bg-teal-50 text-teal-800 border-teal-200">
                      {cs.headlineMetric}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-slate-500">
                    {cs.company} · {cs.role}
                  </div>
                  <h3 className="text-xl font-bold mt-1 leading-snug transition-colors text-[#0F2342] group-hover:text-teal-800">
                    {cs.headline}
                  </h3>

                  <div className="mt-4 space-y-2.5 text-sm">
                    <div className="p-3 rounded-xl border bg-rose-50/60 border-rose-200/60">
                      <span className="text-[11px] font-bold uppercase tracking-wider block mb-0.5 text-rose-700">
                        The Breaking Point
                      </span>
                      <p className="text-xs leading-relaxed text-slate-700">{cs.breakingPoint}</p>
                    </div>
                    <div className="p-3 rounded-xl border bg-teal-50/50 border-teal-200/60">
                      <span className="text-[11px] font-bold uppercase tracking-wider block mb-0.5 text-teal-800">
                        The Strategic Move
                      </span>
                      <p className="text-xs leading-relaxed text-slate-700">{cs.strategicMove}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t flex items-center justify-between text-xs font-bold border-slate-200/80 text-[#0F2342] group-hover:text-teal-700">
                  <span>Read Full Executive Case Study</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. OPERATING PHILOSOPHY & INTERACTIVE FRAMEWORKS
      ===================================================================== */}
      <section id="philosophy" className="py-16 lg:py-20 border-b bg-slate-50 border-slate-200/80 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2 text-teal-700">
              <Layers className="w-4 h-4" />
              <span>How I Build Scalable Operating Systems</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2342]">
              Operating Philosophy &amp; Interactive Frameworks
            </h2>
            <p className="mt-2 text-slate-600">
              Explore the two signature methodologies behind my turnarounds: transforming chaotic New Product Development into an AI-governed Stage-Gate engine, and locking product quality via the living Master Specification.
            </p>
          </div>

          <div id="npd-simulator" className="rounded-2xl border shadow-sm p-6 sm:p-8 bg-white border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="max-w-3xl">
                <div className="text-xs font-bold uppercase tracking-widest mb-1 text-amber-700">
                  Principle 01 · New Product Development (NPD) &amp; AI PMO Transformation
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0F2342]">
                  From Unvetted Chaos to an AI-Governed Stage-Gate NPD Cycle
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  You never automate a broken pipeline. Below is a simplified view of how I transformed fragmented{' '}
                  <strong className="text-[#0F2342]">New Product Development (NPD)</strong>—stripping out unvetted &ldquo;pet projects,&rdquo; aligning every concept to corporate goals via Stage Gates, and using an{' '}
                  <strong className="text-[#0F2342]">AI PMO Rubric &amp; Capacity Engine</strong> to model team load before greenlighting Project X, Y, or Z.
                </p>
              </div>

              <div className="shrink-0 p-1 rounded-xl border inline-flex bg-slate-100 border-slate-200">
                <button
                  onClick={() => setShowWasteAudit(false)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    !showWasteAudit
                      ? 'bg-[#0F2342] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  View Raw As-Is Chaos
                </button>
                <button
                  onClick={() => setShowWasteAudit(true)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    showWasteAudit
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Expose &amp; Cut Misaligned Intake
                </button>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border p-5 sm:p-6 bg-slate-50 border-slate-200/90">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-rose-100 text-rose-800">
                    As-Is State
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F2342]">
                    Projects Coming From Everywhere — Unvetted, Misaligned &amp; Overloading Teams
                  </h4>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {showWasteAudit ? '4 Rogue / Misaligned Channels Flagged & Cut' : 'Showing Unfiltered As-Is Intake'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {AS_IS_NPD_CHAOS.map((item) => {
                  const isCut = showWasteAudit && item.status === 'misaligned';
                  return (
                    <div
                      key={item.id}
                      className={`relative rounded-xl p-4 border transition-all ${
                        isCut
                          ? 'bg-rose-50/85 border-rose-300/90 opacity-95'
                          : 'bg-white border-slate-200/90'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {item.source}
                        </span>
                        {isCut && (
                          <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wide">
                            <XCircle className="w-3 h-3" />
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-sm font-bold leading-snug ${
                          isCut
                            ? 'line-through decoration-rose-600 decoration-2 text-rose-900/75'
                            : 'text-[#0F2342]'
                        }`}
                      >
                        {item.title}
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isCut ? 'text-rose-700 font-medium' : 'text-slate-500'
                        }`}
                      >
                        {item.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="my-4 flex flex-col items-center justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm bg-[#0F2342] text-white">
                <ArrowDown className="w-3.5 h-3.5 text-teal-400" />
                <span>In-Person Cross-Functional Mapping → Aligned 5-Stage NPD Cycle with Stage &amp; Approval Gates</span>
                <ArrowDown className="w-3.5 h-3.5 text-teal-400" />
              </div>
            </div>

            <div className="rounded-2xl border-2 p-5 sm:p-7 bg-gradient-to-b from-slate-50 to-white border-[#0F2342]/15">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-teal-100 text-teal-800">
                    To-Be State
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F2342]">
                    Aligned New Product Development (NPD) Cycle — Stage Gates &amp; Approval Steps
                  </h4>
                </div>
                <span className="text-xs font-semibold text-teal-700">
                  Click any Stage or Gate below to inspect its control logic
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
                <button
                  onClick={() => setSelectedFlowNodeId('stage1')}
                  className={`md:col-span-4 text-left rounded-xl p-4 text-white bg-gradient-to-br ${TO_BE_NPD_CYCLE.stage1.gradient} shadow-md transition-all hover:scale-[1.01] ${
                    selectedFlowNodeId === 'stage1' ? 'ring-4 ring-orange-300' : ''
                  }`}
                >
                  <div className="text-sm font-bold">{TO_BE_NPD_CYCLE.stage1.title}</div>
                  <p className="mt-1 text-xs text-white/90 leading-relaxed">
                    {TO_BE_NPD_CYCLE.stage1.shortDesc}
                  </p>
                </button>

                <div className="md:col-span-3 flex flex-col items-center justify-center py-1">
                  <button
                    onClick={() => setSelectedFlowNodeId('gate1')}
                    className={`w-full px-3 py-2 rounded-lg border-2 text-center transition-all ${
                      selectedFlowNodeId === 'gate1'
                        ? 'bg-[#0F2342] text-white border-[#0F2342] shadow-md scale-[1.02]'
                        : 'bg-white text-[#0F2342] border-[#0F2342]/30 hover:border-[#0F2342]'
                    }`}
                  >
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500">
                      Stage Gate 1 (AI)
                    </div>
                    <div className="text-[11px] font-bold leading-tight mt-0.5">
                      Rubric &amp; Goal Alignment
                    </div>
                  </button>
                  <ArrowRight className="hidden md:block w-5 h-5 text-orange-500 mt-1" />
                  <ArrowDown className="md:hidden w-5 h-5 text-orange-500 mt-1" />
                </div>

                <button
                  onClick={() => setSelectedFlowNodeId('stage2')}
                  className={`md:col-span-4 text-left rounded-xl p-4 text-white bg-gradient-to-br ${TO_BE_NPD_CYCLE.stage2.gradient} shadow-md transition-all hover:scale-[1.01] ${
                    selectedFlowNodeId === 'stage2' ? 'ring-4 ring-slate-300' : ''
                  }`}
                >
                  <div className="text-sm font-bold">{TO_BE_NPD_CYCLE.stage2.title}</div>
                  <p className="mt-1 text-xs text-white/90 leading-relaxed">
                    {TO_BE_NPD_CYCLE.stage2.shortDesc}
                  </p>
                </button>
              </div>

              <div className="my-3 flex flex-col items-center">
                <div className="w-full max-w-2xl flex items-center justify-center relative py-2">
                  <div className="hidden md:block absolute inset-x-12 top-1/2 h-0.5 -z-0 bg-slate-300" />
                  <button
                    onClick={() => setSelectedFlowNodeId('gate2')}
                    className={`relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 text-xs font-bold transition-all ${
                      selectedFlowNodeId === 'gate2'
                        ? 'bg-teal-600 text-white border-teal-400 shadow-md scale-[1.02]'
                        : 'bg-teal-50 text-teal-900 border-teal-400 hover:bg-teal-100'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 shrink-0" />
                    <span>APPROVAL GATE 2: Executive Go / Park / Kill &amp; Capacity Lock</span>
                    <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
                <button
                  onClick={() => setSelectedFlowNodeId('stage3')}
                  className={`md:col-span-4 text-left rounded-xl p-4 text-slate-950 bg-gradient-to-br ${TO_BE_NPD_CYCLE.stage3.gradient} shadow-md transition-all hover:scale-[1.01] ${
                    selectedFlowNodeId === 'stage3' ? 'ring-4 ring-yellow-300' : ''
                  }`}
                >
                  <div className="text-sm font-bold">{TO_BE_NPD_CYCLE.stage3.title}</div>
                  <p className="mt-1 text-xs text-slate-900/90 leading-relaxed font-medium">
                    {TO_BE_NPD_CYCLE.stage3.shortDesc}
                  </p>
                </button>

                <div className="md:col-span-3 flex flex-col items-center justify-center py-1">
                  <button
                    onClick={() => setSelectedFlowNodeId('gate3')}
                    className={`w-full px-3 py-2 rounded-lg border-2 text-center transition-all ${
                      selectedFlowNodeId === 'gate3'
                        ? 'bg-[#0F2342] text-white border-[#0F2342] shadow-md scale-[1.02]'
                        : 'bg-white text-[#0F2342] border-[#0F2342]/30 hover:border-[#0F2342]'
                    }`}
                  >
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500">
                      Stage Gate 3
                    </div>
                    <div className="text-[11px] font-bold leading-tight mt-0.5">
                      Design Freeze &amp; Change Control
                    </div>
                  </button>
                  <ArrowRight className="hidden md:block w-5 h-5 text-amber-500 mt-1" />
                  <ArrowDown className="md:hidden w-5 h-5 text-amber-500 mt-1" />
                </div>

                <button
                  onClick={() => setSelectedFlowNodeId('stage4')}
                  className={`md:col-span-4 text-left rounded-xl p-4 text-white bg-gradient-to-br ${TO_BE_NPD_CYCLE.stage4.gradient} shadow-md transition-all hover:scale-[1.01] ${
                    selectedFlowNodeId === 'stage4' ? 'ring-4 ring-blue-300' : ''
                  }`}
                >
                  <div className="text-sm font-bold">{TO_BE_NPD_CYCLE.stage4.title}</div>
                  <p className="mt-1 text-xs text-white/90 leading-relaxed">
                    {TO_BE_NPD_CYCLE.stage4.shortDesc}
                  </p>
                </button>
              </div>

              <div className="my-3 flex flex-col items-center">
                <div className="w-full max-w-2xl flex items-center justify-center relative py-2">
                  <div className="hidden md:block absolute inset-x-12 top-1/2 h-0.5 -z-0 bg-blue-300" />
                  <button
                    onClick={() => setSelectedFlowNodeId('gate4')}
                    className={`relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 text-xs font-bold transition-all ${
                      selectedFlowNodeId === 'gate4'
                        ? 'bg-teal-600 text-white border-teal-400 shadow-md scale-[1.02]'
                        : 'bg-teal-50 text-teal-900 border-teal-400 hover:bg-teal-100'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>APPROVAL GATE 4: Final Release Authority (HITL)</span>
                    <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
                <button
                  onClick={() => setSelectedFlowNodeId('stage5')}
                  className={`md:col-span-5 text-left rounded-xl p-4 text-white bg-gradient-to-br ${TO_BE_NPD_CYCLE.stage5.gradient} shadow-md transition-all hover:scale-[1.01] ${
                    selectedFlowNodeId === 'stage5' ? 'ring-4 ring-emerald-300' : ''
                  }`}
                >
                  <div className="text-sm font-bold">{TO_BE_NPD_CYCLE.stage5.title}</div>
                  <p className="mt-1 text-xs text-white/95 leading-relaxed">
                    {TO_BE_NPD_CYCLE.stage5.shortDesc}
                  </p>
                </button>

                <div className="md:col-span-6 rounded-xl bg-[#07101E] text-white p-4 sm:p-5 border border-slate-700 shadow-inner">
                  {TO_BE_NPD_CYCLE[selectedFlowNodeId] && (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400">
                          Selected Stage / Gate Governance
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-amber-300">
                          Owner: {TO_BE_NPD_CYCLE[selectedFlowNodeId].owner}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-white">
                        {TO_BE_NPD_CYCLE[selectedFlowNodeId].title}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                        {TO_BE_NPD_CYCLE[selectedFlowNodeId].detail}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-[#0A1628] text-white border border-slate-800 p-5 sm:p-7 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-teal-400 mb-1">
                    <Cpu className="w-4 h-4" />
                    <span>Live Interactive Sandbox · Synced with 4-Box Decision Grid</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    AI PMO Capacity Simulator — Direct Input to Cross-Functional Resource Drain
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300">
                    Toggle any portfolio project below to see live team utilization across R&amp;D, Supply Chain, Quality &amp; Marketing. Each project&apos;s functional load feeds directly into its{' '}
                    <strong className="text-amber-300">Cross-Functional Resource Drain</strong> coordinate on the 4-Box Decision Grid.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    onClick={simulateAsIsAllActive}
                    className="px-3 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 text-xs font-bold transition-colors"
                  >
                    Simulate As-Is (Overloaded)
                  </button>
                  <button
                    onClick={applyAiPmoRecommendation}
                    className="px-3 py-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 text-teal-200 text-xs font-bold transition-colors"
                  >
                    Shelve Time Sinks (AI Rec)
                  </button>
                  <button
                    onClick={() => jumpToMatrixProject(selectedMatrixProjId)}
                    className="px-3 py-2 rounded-lg bg-[#D99B26] hover:bg-[#E5A935] text-[#0A1628] text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    Open 4-Box Grid
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-2.5">
                  {matrixComputed.items.map((proj) => {
                    const isSelected = proj.active;
                    const recColors =
                      proj.recTone === 'emerald'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                        : proj.recTone === 'amber'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                        : proj.recTone === 'rose'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-400/30'
                        : 'bg-slate-700/60 text-slate-300 border-slate-600';

                    return (
                      <div
                        key={proj.id}
                        onClick={() => toggleProjectSelection(proj.id)}
                        className={`cursor-pointer rounded-xl p-3.5 border transition-all ${
                          isSelected
                            ? 'bg-slate-900/95 border-teal-400/70 ring-1 ring-teal-400/30'
                            : 'bg-slate-900/40 border-slate-800 opacity-70 hover:opacity-100 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`w-5 h-5 rounded flex items-center justify-center border text-xs font-bold shrink-0 ${
                                isSelected
                                  ? 'bg-teal-500 border-teal-400 text-[#0A1628]'
                                  : 'bg-slate-800 border-slate-600 text-transparent'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                                  {proj.code}
                                </span>
                                <span className="text-sm font-bold text-white">{proj.name}</span>
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {proj.category} · {proj.origin}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${recColors}`}>
                              {proj.recommendation}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                isSelected ? 'bg-teal-500 text-[#0A1628]' : 'bg-slate-800 text-slate-400'
                              }`}
                            >
                              {isSelected ? 'Active' : 'Shelved'}
                            </span>
                          </div>
                        </div>

                        <div className="mt-2.5 pt-2.5 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-3">
                            <div>
                              <span className="text-slate-400">Value: </span>
                              <span className="font-bold text-teal-300">{proj.valueScore}</span>
                            </div>
                            <div>
                              <span className="text-slate-400">Drain Score: </span>
                              <span className="font-bold text-amber-300">{proj.resourceDrain}/100</span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                jumpToMatrixProject(proj.id);
                              }}
                              className="text-[10px] font-bold text-teal-400 hover:text-teal-300 underline underline-offset-2"
                            >
                              Tune on 4-Box Grid →
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-300">
                            <span className="px-1.5 py-0.5 rounded bg-slate-800">R&amp;D +{proj.capacity.rd}%</span>
                            <span className="px-1.5 py-0.5 rounded bg-slate-800">SC +{proj.capacity.sc}%</span>
                            <span className="px-1.5 py-0.5 rounded bg-slate-800">QA +{proj.capacity.qa}%</span>
                            <span className="px-1.5 py-0.5 rounded bg-slate-800">Mktg +{proj.capacity.mktg}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-5 bg-slate-900/90 rounded-xl border border-slate-800 p-5 space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
                        Live Capacity Model (Synced with 4-Box Grid)
                      </div>
                      <h5 className="text-sm font-bold text-white mt-0.5">
                        Theoretical Team Utilization (Incl. 15% KTLO)
                      </h5>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        matrixComputed.overloadedTeams.length > 0
                          ? 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                      }`}
                    >
                      {matrixComputed.overloadedTeams.length > 0 ? 'Overloaded' : 'Executable'}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      { label: 'R&D / Formulation', value: matrixComputed.totals.rd },
                      { label: 'Supply Chain & CMOs', value: matrixComputed.totals.sc },
                      { label: 'Quality & Regulatory', value: matrixComputed.totals.qa },
                      { label: 'Marketing & Commercial', value: matrixComputed.totals.mktg }
                    ].map((team) => {
                      const isOver = team.value > 100;
                      const isTight = team.value > 85 && team.value <= 100;
                      const barWidth = Math.min(team.value, 100);
                      return (
                        <div key={team.label}>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-semibold text-slate-200">{team.label}</span>
                            <span
                              className={`font-bold ${
                                isOver
                                  ? 'text-rose-400'
                                  : isTight
                                  ? 'text-amber-300'
                                  : 'text-teal-300'
                              }`}
                            >
                              {team.value}% {isOver ? '(BOTTLENECK)' : ''}
                            </span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isOver
                                  ? 'bg-rose-500'
                                  : isTight
                                  ? 'bg-amber-400'
                                  : 'bg-teal-400'
                              }`}
                              style={{ width: `${barWidth}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 rounded-lg bg-[#0A1628] border border-slate-800 text-[11px] text-slate-300 leading-relaxed">
                    <span className="font-bold text-amber-300">Live Link to 4-Box Grid:</span> Each project&apos;s average load across these 4 departments (<code className="text-teal-300">Avg % × 2.5</code>) directly computes its{' '}
                    <strong className="text-white">Cross-Functional Resource Drain</strong> on the Value vs. Complexity Matrix below.
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-800 text-center">
                    <div className="p-2.5 rounded-lg bg-[#0A1628] border border-slate-800">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Active</div>
                      <div className="text-lg font-bold text-white mt-0.5">
                        {matrixComputed.activeItems.length} / {matrixComputed.items.length}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0A1628] border border-slate-800">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Avg Rubric</div>
                      <div className="text-lg font-bold text-amber-400 mt-0.5">
                        {matrixComputed.avgScore}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0A1628] border border-slate-800">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Alignment</div>
                      <div className="text-lg font-bold text-teal-400 mt-0.5">
                        {matrixComputed.avgAlignment}%
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                      matrixComputed.overloadedTeams.length > 0
                        ? 'bg-rose-950/50 border-rose-500/40 text-rose-200'
                        : 'bg-teal-950/40 border-teal-500/40 text-teal-100'
                    }`}
                  >
                    {matrixComputed.overloadedTeams.length > 0 ? (
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Capacity Breach ({matrixComputed.overloadedTeams.join(', ')}):</strong>{' '}
                          Running Time Sinks ({matrixComputed.activeTimeSinks.map((p) => p.code).join(' & ') || 'low-ROI work'}) pushes teams above 100% theoretical capacity. Click <strong>Shelve Time Sinks</strong> to bring every department back under 100%.
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Balanced &amp; Executable Portfolio:</strong> Peak load is{' '}
                          {matrixComputed.maxLoad}%. Cross-functional teams have protected bandwidth to deliver Right First Time launches.
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border shadow-sm p-6 sm:p-8 space-y-8 bg-white border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-1 text-teal-700">
                  <Database className="w-3.5 h-3.5" />
                  <span>Principle 02 · Living Product Lifecycle Database</span>
                </div>
                <h3 className="text-2xl font-bold text-[#0F2342]">
                  The MasterSpec: Living Record from Inception to Delisting
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Introduced at King&apos;s Hawaiian and Niagen, the <strong>Master Specification</strong> is not a static binder—it is a <strong>living document and unified database</strong> that follows a product through every phase of its lifecycle, from <strong>inception to delisting</strong>.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  As products are manufactured, <strong>manufacturing records, LIMS data, quality data, deviations, and supplier performance</strong> are all stored in the same database—defended by Change Control and real-time &quot;Boots on the Ground&quot; witnessing.
                </p>

                <div className="mt-5 p-4 rounded-xl border bg-slate-50 border-slate-200">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F2342]">
                    <Lock className="w-4 h-4 text-amber-500" />
                    <span>
                      {activePillar.num}. {activePillar.title}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {activePillar.summary}
                  </p>
                  <div className="mt-3 pt-3 border-t flex items-start gap-2 text-xs font-medium border-slate-200/80 text-teal-800">
                    <Eye className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>{activePillar.control}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="text-xs font-bold uppercase tracking-wider mb-3 text-slate-500">
                  Foundational 6-Pillar Blueprint (Click any pillar to inspect)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {MASTER_SPEC_PILLARS.map((pillar) => {
                    const isActive = activePillar.id === pillar.id;
                    return (
                      <button
                        key={pillar.id}
                        onClick={() => setActivePillar(pillar)}
                        className={`p-4 rounded-xl text-left border transition-all ${
                          isActive
                            ? 'bg-[#0F2342] text-white border-[#0F2342] shadow-md'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`text-[10px] font-bold ${
                            isActive ? 'text-amber-400' : 'text-slate-400'
                          }`}
                        >
                          PILLAR {pillar.num}
                        </div>
                        <div className="text-sm font-bold mt-1">{pillar.title}</div>
                        <p
                          className={`text-[11px] mt-1.5 line-clamp-2 ${
                            isActive ? 'text-slate-200' : 'text-slate-500'
                          }`}
                        >
                          {pillar.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0A1628] text-white border border-slate-800 p-5 sm:p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-teal-400">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Single-Database Product Lifecycle (Inception → Delisting)</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    Every Record, Lab Result, Deviation &amp; Supplier Score in One Living System
                  </h4>
                </div>
                <span className="text-xs text-slate-400">
                  Click any lifecycle stage to see what lives in the MasterSpec
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {MASTER_SPEC_LIFECYCLE.map((phase) => {
                  const isActive = activeLifecycleStage.id === phase.id;
                  return (
                    <button
                      key={phase.id}
                      onClick={() => setActiveLifecycleStage(phase)}
                      className={`px-3 py-2.5 rounded-xl text-left border transition-all ${
                        isActive
                          ? 'bg-teal-500/20 border-teal-400 text-white shadow-sm'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div
                        className={`text-[10px] font-extrabold uppercase tracking-wider ${
                          isActive ? 'text-teal-300' : 'text-slate-500'
                        }`}
                      >
                        {phase.stage}
                      </div>
                      <div className="text-xs font-bold mt-0.5 line-clamp-1">{phase.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7 bg-slate-900/80 rounded-xl border border-slate-800 p-4 sm:p-5 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      {activeLifecycleStage.stage} — {activeLifecycleStage.title}
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {activeLifecycleStage.summary}
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {activeLifecycleStage.storedRecords.map((rec) => (
                      <div
                        key={rec.label}
                        className="p-3 rounded-lg bg-[#0A1628] border border-slate-700/80"
                      >
                        <div className="text-[11px] font-bold text-teal-300">{rec.label}</div>
                        <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">{rec.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-slate-900/80 rounded-xl border border-slate-800 p-4 sm:p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Built-In Supplier Intelligence
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-[10px] font-bold">
                        {activeLifecycleStage.supplierInsight.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {activeLifecycleStage.supplierInsight.summary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2 pt-3 border-t border-slate-800">
                    <div className="flex items-center justify-between text-[11px] p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
                      <span className="font-semibold text-emerald-200">Co-Man Partner A (Tier 1)</span>
                      <span className="font-bold text-emerald-300">99.2% RFT · 0 Deviations</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] p-2 rounded-lg bg-rose-950/40 border border-rose-500/30">
                      <span className="font-semibold text-rose-200">Raw Material Vendor C</span>
                      <span className="font-bold text-rose-300">3 LIMS OOS · CAPA Open</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. PHASE 2: INTERACTIVE EXECUTIVE SIMULATORS WORKBENCH
      ===================================================================== */}
      <section id="simulators" className="py-16 lg:py-20 border-b bg-white border-slate-200 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider mb-3 bg-[#1B365D]/[0.06] border-[#1B365D]/20 text-[#1B365D]">
                <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                <span>Phase 2 Live Workbench — Interactive Business Tools</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2342]">
                Test My Executive Frameworks Live
              </h2>
              <p className="mt-2 text-slate-600 leading-relaxed">
                A static PDF tells you what I built. Use these three interactive simulators to test my actual{' '}
                <strong>MasterSpec Product Database</strong>,{' '}
                <strong>Value vs. Complexity 2x2 Decision Grid</strong>, and{' '}
                <strong>Copernicus AOS Intake Agent &amp; HITL Gate</strong> hands-on.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {[
              {
                id: 'masterspec',
                icon: Database,
                badge: 'Single Source of Truth',
                title: '1. MasterSpec Product Database',
                sub: 'Specs, Quality/Boots on the Ground, LIMS, Vendors & AI Report'
              },
              {
                id: 'pmo',
                icon: Sliders,
                badge: '2x2 Decision Grid',
                title: '2. Value vs. Complexity Matrix',
                sub: 'Slide Rubric Inputs & Watch Projects Move Across Quadrants'
              },
              {
                id: 'aos',
                icon: Cpu,
                badge: '4 Days → 1 Hr',
                title: '3. Copernicus AOS & HITL Gate',
                sub: '10-Min AI Intake Agent + Human Release Authority'
              }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSimTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSimTab(tab.id)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                    isActive
                      ? 'bg-[#1B365D] text-white border-[#1B365D] shadow-md'
                      : 'bg-slate-50 text-[#0F2342] border-slate-200 hover:border-[#1B365D]/40 hover:bg-white'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-teal-500/20 text-teal-300' : 'bg-[#1B365D]/10 text-[#1B365D]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isActive ? 'text-amber-300' : 'text-teal-700'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    </div>
                    <div className="text-sm font-bold mt-0.5">{tab.title}</div>
                    <div className={`text-xs mt-0.5 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                      {tab.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeSimTab === 'aos' && (
            <div className="rounded-2xl bg-[#0A1628] text-white border border-slate-800 p-6 sm:p-8 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-400">
                    <Cpu className="w-4 h-4" />
                    <span>Copernicus AOS · Autonomous Intake + Human-in-the-Loop Gate</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
                    4 Days → 1 Hour: Test the 10-Min AI Agent &amp; Human Release Authority
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Select an incoming client scenario below, run the 10-minute AI Intake Agent, inspect its risk flags, and make the final Human-in-the-Loop (&ldquo;Throttle &amp; Brake&rdquo;) release decision.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {AOS_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      onClick={() => handleRunAosAgent(sc.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-all ${
                        aosScenarioId === sc.id
                          ? 'bg-teal-500 text-[#0A1628] border-teal-400'
                          : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        Step 1 · Incoming Client Dossier
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {activeAosScenario.channel}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white">{activeAosScenario.client}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{activeAosScenario.painPoints}</p>
                    <button
                      onClick={() => handleRunAosAgent(activeAosScenario.id)}
                      className="w-full mt-2 py-2.5 px-4 rounded-xl bg-[#D99B26] hover:bg-[#E5A935] text-[#0A1628] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Re-Run 10-Min AI Intake Agent
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Legacy Manual Review</div>
                      <div className="text-sm font-bold text-rose-400 line-through">96 Hours (4 Days)</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-teal-400" />
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Copernicus AOS + HITL</div>
                      <div className="text-sm font-bold text-emerald-400">
                        {activeAosScenario.aiDuration} AI + ~50m HITL
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {aosStage === 'running' ? (
                    <div className="p-12 rounded-xl bg-slate-900/80 border border-teal-500/40 text-center space-y-3">
                      <div className="w-9 h-9 mx-auto rounded-full border-2 border-teal-400 border-t-transparent animate-spin" />
                      <div className="text-sm font-bold text-teal-300">
                        AI Intake Agent Vetting Scope, Capabilities &amp; Governance Guardrails...
                      </div>
                      <div className="text-xs text-slate-400">
                        Simulating ~10-minute autonomous analysis before routing to Human-in-the-Loop queue
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 sm:p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
                            Step 2 · AI Agent Analysis ({activeAosScenario.aiDuration})
                          </div>
                          <div className="text-base font-bold text-white mt-0.5">
                            {activeAosScenario.aiRecommendation}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">AI Fit Score</div>
                          <div
                            className={`text-2xl font-extrabold ${
                              activeAosScenario.fitScore >= 85
                                ? 'text-emerald-400'
                                : activeAosScenario.fitScore >= 60
                                ? 'text-amber-400'
                                : 'text-rose-400'
                            }`}
                          >
                            {activeAosScenario.fitScore}/100
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div className="p-3.5 rounded-lg bg-[#0A1628] border border-slate-800">
                          <div className="font-bold uppercase tracking-wider text-teal-400 mb-1">
                            Drafted Technical Solution
                          </div>
                          <p className="text-slate-200 leading-relaxed">{activeAosScenario.proposedSolution}</p>
                        </div>

                        <div className="p-3.5 rounded-lg bg-rose-950/35 border border-rose-500/30 space-y-1.5">
                          <div className="font-bold uppercase tracking-wider text-rose-400">
                            Governance &amp; Scope Risk Flags
                          </div>
                          {activeAosScenario.riskFlags.map((flag, i) => (
                            <div key={i} className="flex items-start gap-2 text-rose-100">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                              <span>{flag}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-800 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                            <UserCheck className="w-4 h-4" />
                            <span>Step 3 · Human-in-the-Loop (HITL) Release Gate</span>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/30">
                            100% Release-Gate Compliance
                          </span>
                        </div>

                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {activeAosScenario.hitlChecklist.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                          {[
                            { id: 'approve', label: 'Approve & Release', tone: 'bg-emerald-500 hover:bg-emerald-400 text-[#0A1628]' },
                            { id: 'redline', label: 'Hold & Redline', tone: 'bg-amber-400 hover:bg-amber-300 text-[#0A1628]' },
                            { id: 'pass', label: 'Recommend Pass', tone: 'bg-rose-500 hover:bg-rose-400 text-white' }
                          ].map((btn) => (
                            <button
                              key={btn.id}
                              onClick={() => {
                                setAosDecision(btn.label);
                                setAosStage('decided');
                              }}
                              className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all ${btn.tone} ${
                                aosDecision === btn.label ? 'ring-2 ring-white' : ''
                              }`}
                            >
                              {btn.label}
                            </button>
                          ))}
                        </div>

                        {aosStage === 'decided' && aosDecision && (
                          <div className="p-3 rounded-lg bg-teal-950/60 border border-teal-400/40 text-xs text-teal-100 flex items-center justify-between gap-2">
                            <span>
                              <strong>HITL Decision Logged:</strong> &ldquo;{aosDecision}&rdquo; synced to Asana &amp; Operations Console. Zero unapproved outputs shipped.
                            </span>
                            <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeSimTab === 'masterspec' && (
            <div className="rounded-2xl bg-[#0A1628] text-white border border-slate-800 p-6 sm:p-8 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-400">
                    <Database className="w-4 h-4" />
                    <span>MasterSpec Single Source of Truth (SSOT) · {activeMasterSpec.sku}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
                    {activeMasterSpec.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    {activeMasterSpec.standard} · Primary Co-Man: {activeMasterSpec.primaryCoMan}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {MASTERSPEC_RECORDS.map((rec) => (
                    <button
                      key={rec.id}
                      onClick={() => setMsSkuId(rec.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-all ${
                        msSkuId === rec.id
                          ? 'bg-teal-500 text-[#0A1628] border-teal-400'
                          : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      {rec.sku} · {rec.id === 'rtd-shake' ? 'RTD Shake (Global)' : 'Prestige Serum'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Right First Time (RFT)
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-400 mt-0.5">
                    {activeMasterSpec.summaryMetrics.rft}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Boots on the Ground Cost Avoidance
                  </div>
                  <div className="text-2xl font-extrabold text-teal-300 mt-0.5">
                    {activeMasterSpec.summaryMetrics.costAvoidanceYtd}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    YTD Cost of Poor Quality (COPQ)
                  </div>
                  <div className="text-2xl font-extrabold text-amber-400 mt-0.5">
                    {activeMasterSpec.summaryMetrics.copqYtd}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Open CAPAs
                  </div>
                  <div className="text-2xl font-extrabold text-white mt-0.5">
                    {activeMasterSpec.summaryMetrics.openCapas}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 pb-4 border-b border-slate-800">
                {[
                  { id: 'general', label: '1. General Description' },
                  { id: 'specs', label: '2. Specifications' },
                  { id: 'quality', label: '3. Quality & Boots on the Ground' },
                  { id: 'mfg', label: '4. Manufacturing & LIMS' },
                  { id: 'vendor', label: '5. Vendor Performance' },
                  { id: 'ai', label: '6. AI Analysis & Report' }
                ].map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() =>
                      sec.id === 'ai' ? handleGenerateMsAiReport() : setMsSectionTab(sec.id)
                    }
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                      msSectionTab === sec.id
                        ? 'bg-[#D99B26] text-[#0A1628] shadow-sm'
                        : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              {msSectionTab === 'general' && (
                <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-8 bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-teal-400">
                      Product Overview &amp; Scope
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {activeMasterSpec.general.description}
                    </p>
                    <div className="pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-400 block">Lifecycle Status</span>
                        <span className="font-bold text-emerald-400">{activeMasterSpec.general.lifecyclePhase}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Target Markets</span>
                        <span className="font-bold text-white">{activeMasterSpec.markets}</span>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-4 bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-3 text-xs">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      Document Control Metadata
                    </div>
                    <div>
                      <span className="text-slate-400 block">MasterSpec ID</span>
                      <span className="font-bold text-white">{activeMasterSpec.sku}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Revision &amp; Effective Date</span>
                      <span className="font-bold text-white">{activeMasterSpec.general.effectiveDate}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Document Owner</span>
                      <span className="font-bold text-white">{activeMasterSpec.general.owner}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Primary Manufacturing Site</span>
                      <span className="font-bold text-teal-300">{activeMasterSpec.primaryCoMan}</span>
                    </div>
                  </div>
                </div>
              )}

              {msSectionTab === 'specs' && (
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {activeMasterSpec.specs.map((row) => (
                    <div
                      key={row.pillar}
                      className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                            {row.pillar}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-400/30">
                            {row.control}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">{row.spec}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {msSectionTab === 'quality' && (
                <div className="mt-5 space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
                    {[
                      { label: 'Change Controls', val: activeMasterSpec.quality.counts.changeControls },
                      { label: 'Open CAPAs', val: activeMasterSpec.quality.counts.capas },
                      { label: 'OOS Events', val: activeMasterSpec.quality.counts.oos },
                      { label: 'Deviations', val: activeMasterSpec.quality.counts.deviations },
                      { label: 'YTD COPQ', val: activeMasterSpec.quality.counts.copq }
                    ].map((stat) => (
                      <div key={stat.label} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">{stat.label}</div>
                        <div className="text-lg font-extrabold text-white mt-0.5">{stat.val}</div>
                      </div>
                    ))}
                  </div>

                  {activeMasterSpec.quality.bootsOnGround.map((report) => (
                    <div
                      key={report.id}
                      className="rounded-xl bg-gradient-to-br from-teal-950/60 to-slate-900 border-2 border-teal-500/40 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-teal-500/25">
                        <div>
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-teal-300">
                            <Eye className="w-3.5 h-3.5" />
                            <span>Boots on the Ground Field Report · {report.id}</span>
                          </div>
                          <div className="text-sm font-bold text-white mt-0.5">
                            {report.site} ({report.date})
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] uppercase tracking-wider text-teal-300">
                            Documented Cost Avoidance
                          </div>
                          <div className="text-2xl font-extrabold text-emerald-400">
                            {report.totalAvoided}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        <div className="lg:col-span-7 text-xs text-slate-200 leading-relaxed space-y-2">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                            Plant Visit / Real-Time Intervention Summary ({report.auditor})
                          </div>
                          <p>{report.finding}</p>
                        </div>

                        <div className="lg:col-span-5 bg-[#0A1628] rounded-xl border border-slate-700/80 p-4 space-y-2">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-teal-400">
                            Itemized Cost Avoidance Calculation
                          </div>
                          {report.costBreakdown.map((line) => (
                            <div
                              key={line.item}
                              className="flex items-center justify-between gap-2 text-xs text-slate-300 py-1 border-b border-slate-800 last:border-b-0"
                            >
                              <span>{line.item}</span>
                              <span className="font-bold text-emerald-300 shrink-0">{line.amount}</span>
                            </div>
                          ))}
                          <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-xs font-extrabold text-white">
                            <span>Total Prevented Loss</span>
                            <span className="text-emerald-400">{report.totalAvoided}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-4 sm:p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Linked Quality Records (Change Control, CAPA, OOS, Deviations &amp; COPQ)
                    </div>
                    <div className="space-y-2">
                      {activeMasterSpec.quality.records.map((rec) => (
                        <div
                          key={rec.id}
                          className="p-3 rounded-lg bg-[#0A1628] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-bold shrink-0">
                              {rec.type}
                            </span>
                            <div>
                              <span className="font-bold text-white">{rec.id}: </span>
                              <span className="text-slate-300">{rec.summary}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[11px] font-semibold text-slate-400">{rec.impact}</span>
                            <span className="px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 font-bold text-[10px]">
                              {rec.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {msSectionTab === 'mfg' && (
                <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                      Executed Manufacturing Batch Records
                    </div>
                    <div className="space-y-2.5">
                      {activeMasterSpec.manufacturing.batchRecords.map((b) => (
                        <div
                          key={b.lot}
                          className="p-3 rounded-lg bg-[#0A1628] border border-slate-800 flex items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <div className="font-bold text-white">{b.lot} · {b.line}</div>
                            <div className="text-[11px] text-slate-400">{b.date} · Yield: {b.yield}</div>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold text-[10px]">
                            {b.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3">
                      LIMS Analytical &amp; Release Data
                    </div>
                    <div className="space-y-2.5">
                      {activeMasterSpec.manufacturing.limsData.map((l, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg bg-[#0A1628] border border-slate-800 flex items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <div className="font-bold text-white">{l.test} ({l.lot})</div>
                            <div className="text-[11px] text-slate-400">
                              Spec: {l.limit} · Result: <strong className="text-teal-300">{l.result}</strong>
                            </div>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold text-[10px]">
                            {l.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {msSectionTab === 'vendor' && (
                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeMasterSpec.vendors.map((v) => (
                    <div
                      key={v.name}
                      className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-4"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400">
                          {v.role}
                        </span>
                        <h4 className="text-sm font-bold text-white mt-0.5">{v.name}</h4>
                        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                          <div className="p-2 rounded-lg bg-[#0A1628] border border-slate-800">
                            <div className="text-[10px] text-slate-400">RFT</div>
                            <div className="text-xs font-bold text-emerald-400">{v.rft}</div>
                          </div>
                          <div className="p-2 rounded-lg bg-[#0A1628] border border-slate-800">
                            <div className="text-[10px] text-slate-400">On-Time</div>
                            <div className="text-xs font-bold text-white">{v.otd}</div>
                          </div>
                          <div className="p-2 rounded-lg bg-[#0A1628] border border-slate-800">
                            <div className="text-[10px] text-slate-400">CAPAs</div>
                            <div className="text-xs font-bold text-amber-400">{v.openCapas}</div>
                          </div>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-slate-800 text-[11px] font-bold text-amber-300">
                        {v.tier}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {msSectionTab === 'ai' && (
                <div className="mt-5">
                  {msAiGenerating ? (
                    <div className="bg-slate-900/80 rounded-xl border border-teal-500/40 p-10 text-center space-y-3">
                      <div className="w-9 h-9 mx-auto rounded-full border-2 border-teal-400 border-t-transparent animate-spin" />
                      <div className="text-sm font-bold text-teal-300">
                        Synthesizing MasterSpec Performance, LIMS, COPQ, Boots on the Ground &amp; Vendor Data...
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-900/90 rounded-xl border border-teal-500/40 p-5 sm:p-6 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                        <div>
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-teal-400">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>AI-Generated MasterSpec Executive Report · {activeMasterSpec.sku}</span>
                          </div>
                          <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                            {activeMasterSpec.aiAnalysis.headline}
                          </h4>
                        </div>
                        <button
                          onClick={handleGenerateMsAiReport}
                          className="px-3.5 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-[#0A1628] text-xs font-bold flex items-center gap-1.5 transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Regenerate AI Snapshot
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="p-4 rounded-xl bg-[#0A1628] border border-slate-800">
                          <div className="font-bold uppercase tracking-wider text-teal-400 mb-1.5">
                            Performance &amp; LIMS Snapshot
                          </div>
                          <p className="text-slate-300 leading-relaxed">
                            {activeMasterSpec.aiAnalysis.performanceSnapshot}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-[#0A1628] border border-slate-800">
                          <div className="font-bold uppercase tracking-wider text-amber-400 mb-1.5">
                            Quality, COPQ &amp; Cost Avoidance ROI
                          </div>
                          <p className="text-slate-300 leading-relaxed">
                            {activeMasterSpec.aiAnalysis.qualitySnapshot}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="p-4 rounded-xl bg-rose-950/35 border border-rose-500/30 space-y-2">
                          <div className="font-bold uppercase tracking-wider text-rose-400">
                            Key Risks Surfaced by AI
                          </div>
                          {activeMasterSpec.aiAnalysis.risks.map((r, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-rose-100">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                              <span>{r}</span>
                            </div>
                          ))}
                        </div>
                        <div className="p-4 rounded-xl bg-emerald-950/35 border border-emerald-500/30 space-y-2">
                          <div className="font-bold uppercase tracking-wider text-emerald-400">
                            AI-Recommended Executive Actions
                          </div>
                          {activeMasterSpec.aiAnalysis.recommendations.map((a, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-emerald-100">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{a}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeSimTab === 'pmo' && (
            <div className="rounded-2xl bg-[#0A1628] text-white border border-slate-800 p-6 sm:p-8 shadow-lg space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-400">
                    <Sliders className="w-4 h-4" />
                    <span>Enterprise PMO Scoring Rubric · Live-Linked to Capacity Simulator</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
                    The 4-Box Decision Grid — Value vs. Complexity &amp; Live Capacity Feed
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
                    Every project&apos;s <strong className="text-amber-300">Cross-Functional Resource Drain</strong> is calculated directly from the{' '}
                    <strong className="text-teal-300">Capacity Simulator</strong> (R&amp;D, Supply Chain, Quality &amp; Marketing %). Click any project dot, slide its department loads or value drivers, and watch both the 2x2 Grid and Live Team Utilization recalculate in lockstep.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    onClick={toggleShelveTimeSinks}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                      matrixComputed.activeTimeSinks.length === 0
                        ? 'bg-emerald-500 text-[#0A1628] border-emerald-400'
                        : 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border-rose-400/40'
                    }`}
                  >
                    {matrixComputed.activeTimeSinks.length === 0 ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Time Sinks Shelved (Restore)
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        Shelve Time Sinks ({matrixComputed.activeTimeSinks.length})
                      </>
                    )}
                  </button>
                  <button
                    onClick={resetMatrixProjects}
                    className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Snapshot
                  </button>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                  matrixComputed.activeTimeSinks.length === 0
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                    : 'bg-rose-950/45 border-rose-500/40 text-rose-100'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {matrixComputed.activeTimeSinks.length === 0 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    {matrixComputed.activeTimeSinks.length === 0 ? (
                      <span>
                        <strong>Zero Active Time Sinks — Portfolio Executable (Peak Load: {matrixComputed.maxLoad}%):</strong>{' '}
                        All Low-Value / High-Effort drains are shelved, bringing R&amp;D ({matrixComputed.totals.rd}%), Supply Chain ({matrixComputed.totals.sc}%), Quality ({matrixComputed.totals.qa}%), and Marketing ({matrixComputed.totals.mktg}%) into healthy capacity.
                      </span>
                    ) : (
                      <span>
                        <strong>Portfolio Snapshot Alert:</strong>{' '}
                        {matrixComputed.activeTimeSinks.length} active project{matrixComputed.activeTimeSinks.length > 1 ? 's' : ''} (
                        <strong>{matrixComputed.activeTimeSinks.map((p) => `${p.code}: ${p.name}`).join(' · ')}</strong>) trap{' '}
                        <strong>
                          {matrixComputed.trappedTotals.rd}% R&amp;D, {matrixComputed.trappedTotals.sc}% SC, {matrixComputed.trappedTotals.qa}% QA &amp; {matrixComputed.trappedTotals.mktg}% Mktg
                        </strong>{' '}
                        (avg {matrixComputed.trappedAvgBandwidth}%/team) inside <strong>Time Sinks / Money Pits</strong>—pushing the org over 100% capacity.
                      </span>
                    )}
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-700 font-bold text-[11px] text-amber-300">
                  {matrixComputed.activeItems.length} Active / {matrixComputed.items.length} Total
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Interactive 2x2 Plot (Click any project dot to tune)
                      </span>
                      <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-rose-300/60" />
                          Active Time Sink
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-500 opacity-45" />
                          Shelved
                        </span>
                      </div>
                    </div>

                    <div className="flex items-stretch gap-3">
                      <div className="flex flex-col justify-between items-center py-2 w-7 shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <span className="text-rose-300">High</span>
                        <span className="-rotate-90 whitespace-nowrap text-xs tracking-widest text-amber-300">
                          Complexity / Effort ↑
                        </span>
                        <span className="text-emerald-300">Low</span>
                      </div>

                      <div className="relative flex-1 h-[340px] sm:h-[380px] rounded-xl overflow-hidden border border-slate-700 bg-[#07101E]">
                        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                          <div className="p-3 border-r border-b border-dashed border-slate-700/90 bg-rose-950/35 flex flex-col justify-between">
                            <div>
                              <div className="text-[10px] font-extrabold uppercase tracking-wider text-rose-400">
                                4. Time Sinks / Money Pits
                              </div>
                              <div className="text-[10px] text-rose-200/75">Low Value · High Effort · Shelve / Eliminate</div>
                            </div>
                          </div>

                          <div className="p-3 border-b border-dashed border-slate-700/90 bg-amber-950/30 flex flex-col justify-between text-right">
                            <div>
                              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                                2. Major Projects / Big Bets
                              </div>
                              <div className="text-[10px] text-amber-200/75">High Value · High Effort · Selective Planning</div>
                            </div>
                          </div>

                          <div className="p-3 border-r border-dashed border-slate-700/90 bg-slate-900/60 flex flex-col justify-end">
                            <div>
                              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300">
                                3. Fill-Ins
                              </div>
                              <div className="text-[10px] text-slate-400">Low Value · Low Effort · Defer to Spare Bandwidth</div>
                            </div>
                          </div>

                          <div className="p-3 bg-emerald-950/35 flex flex-col justify-end text-right">
                            <div>
                              <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                                1. Quick Wins
                              </div>
                              <div className="text-[10px] text-emerald-200/75">High Value · Low Effort · Move Forward Immediately</div>
                            </div>
                          </div>
                        </div>

                        {matrixComputed.items.map((proj) => {
                          const isSelected = proj.id === matrixComputed.selectedItem.id;
                          const isShelvedNow = !proj.active;
                          const leftPct = Math.max(6, Math.min(94, proj.valueScore));
                          const bottomPct = Math.max(7, Math.min(92, proj.effortScore));

                          const dotTone =
                            proj.quadrant === 'quick-wins'
                              ? 'bg-emerald-400 text-[#0A1628] border-emerald-200'
                              : proj.quadrant === 'big-bets'
                              ? 'bg-amber-400 text-[#0A1628] border-amber-200'
                              : proj.quadrant === 'time-sinks'
                              ? 'bg-rose-500 text-white border-rose-200'
                              : 'bg-slate-400 text-[#0A1628] border-slate-200';

                          return (
                            <button
                              key={proj.id}
                              onClick={() => setSelectedMatrixProjId(proj.id)}
                              style={{ left: `${leftPct}%`, bottom: `${bottomPct}%` }}
                              title={`${proj.code}: ${proj.name} (Value: ${proj.valueScore}, Effort: ${proj.effortScore}, Resource Drain: ${proj.resourceDrain})`}
                              className={`absolute -translate-x-1/2 translate-y-1/2 transition-all duration-300 ease-out group focus:outline-none ${
                                isSelected ? 'z-30 scale-115' : 'z-20 hover:z-30 hover:scale-110'
                              } ${isShelvedNow ? 'opacity-35 grayscale' : 'opacity-100'}`}
                            >
                              <div
                                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 font-extrabold text-xs flex items-center justify-center shadow-lg ${dotTone} ${
                                  isSelected ? 'ring-4 ring-teal-400/70' : ''
                                }`}
                              >
                                {proj.code}
                              </div>
                              <div
                                className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded text-[10px] font-bold shadow-md pointer-events-none transition-opacity ${
                                  bottomPct > 78 ? 'top-full mt-1' : 'bottom-full mb-1'
                                } ${
                                  isSelected
                                    ? 'bg-teal-400 text-[#0A1628] opacity-100'
                                    : 'bg-[#0A1628]/95 text-slate-200 border border-slate-700 opacity-0 group-hover:opacity-100'
                                }`}
                              >
                                {proj.name} {!proj.active ? '(Shelved)' : ''}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pl-10 pr-2 pt-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <span className="text-rose-300">Low Value</span>
                      <span className="text-xs tracking-widest text-teal-300">Business Value / Impact →</span>
                      <span className="text-emerald-300">High Value</span>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap gap-1.5">
                      {matrixComputed.items.map((proj) => {
                        const isSel = proj.id === matrixComputed.selectedItem.id;
                        const isSink = proj.quadrant === 'time-sinks' && proj.active;
                        return (
                          <button
                            key={proj.id}
                            onClick={() => setSelectedMatrixProjId(proj.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1.5 ${
                              isSel
                                ? 'bg-teal-500 text-[#0A1628] border-teal-400'
                                : isSink
                                ? 'bg-rose-950/50 text-rose-200 border-rose-500/40 hover:border-rose-400'
                                : !proj.active
                                ? 'bg-slate-900/50 text-slate-500 border-slate-800 hover:border-slate-600'
                                : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-slate-500'
                            }`}
                          >
                            <span>{proj.code}</span>
                            <span className="hidden sm:inline font-medium truncate max-w-[130px]">
                              {proj.name}
                            </span>
                            {!proj.active && <span className="text-[9px] uppercase opacity-75">(Off)</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-teal-400" />
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
                            Live Cross-Functional Capacity Feed (Synced 1:1 with Capacity Simulator)
                          </div>
                          <div className="text-xs text-slate-400">
                            Active Projects ({matrixComputed.activeItems.length}) + 15% KTLO Baseline — matches Section 5 totals
                          </div>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                          matrixComputed.overloadedTeams.length > 0
                            ? 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                            : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                        }`}
                      >
                        {matrixComputed.overloadedTeams.length > 0
                          ? `Overloaded (${matrixComputed.maxLoad}%)`
                          : `Executable (${matrixComputed.maxLoad}%)`}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: 'R&D', value: matrixComputed.totals.rd, selectedAdd: matrixComputed.selectedItem.capacity.rd },
                        { label: 'Supply Chain', value: matrixComputed.totals.sc, selectedAdd: matrixComputed.selectedItem.capacity.sc },
                        { label: 'Quality', value: matrixComputed.totals.qa, selectedAdd: matrixComputed.selectedItem.capacity.qa },
                        { label: 'Marketing', value: matrixComputed.totals.mktg, selectedAdd: matrixComputed.selectedItem.capacity.mktg }
                      ].map((team) => {
                        const isOver = team.value > 100;
                        const isTight = team.value > 85 && team.value <= 100;
                        return (
                          <div key={team.label} className="p-3 rounded-xl bg-[#0A1628] border border-slate-800">
                            <div className="flex items-center justify-between text-[11px] mb-1">
                              <span className="font-semibold text-slate-300">{team.label}</span>
                              <span
                                className={`font-extrabold ${
                                  isOver ? 'text-rose-400' : isTight ? 'text-amber-300' : 'text-teal-300'
                                }`}
                              >
                                {team.value}%
                              </span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isOver ? 'bg-rose-500' : isTight ? 'bg-amber-400' : 'bg-teal-400'
                                }`}
                                style={{ width: `${Math.min(team.value, 100)}%` }}
                              />
                            </div>
                            <div className="mt-1.5 text-[10px] text-slate-400">
                              {matrixComputed.selectedItem.code}:{' '}
                              <span className="text-amber-300 font-bold">
                                {matrixComputed.selectedItem.active ? `+${team.selectedAdd}%` : 'Shelved'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-5">
                  <div className="pb-4 border-b border-slate-800">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                        Tuning {matrixComputed.selectedItem.code} · {matrixComputed.selectedItem.category}
                      </span>
                      <button
                        onClick={() => toggleProjectSelection(matrixComputed.selectedItem.id)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border transition-all ${
                          matrixComputed.selectedItem.active
                            ? 'bg-teal-500/20 text-teal-300 border-teal-400/40 hover:bg-teal-500/30'
                            : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                        }`}
                      >
                        {matrixComputed.selectedItem.active ? 'Status: Active (Click to Shelve)' : 'Status: Shelved (Click to Fund)'}
                      </button>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      {matrixComputed.selectedItem.name}
                    </h4>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                      <span className="text-slate-400">
                        Value:{' '}
                        <strong className="text-teal-300">{matrixComputed.selectedItem.valueScore}/100</strong>
                      </span>
                      <span className="text-slate-400">
                        Complexity:{' '}
                        <strong className="text-amber-300">{matrixComputed.selectedItem.effortScore}/100</strong>
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          matrixComputed.selectedItem.quadrant === 'quick-wins'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                            : matrixComputed.selectedItem.quadrant === 'big-bets'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                            : matrixComputed.selectedItem.quadrant === 'time-sinks'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                            : 'bg-slate-700 text-slate-200 border border-slate-600'
                        }`}
                      >
                        {QUADRANT_PLAYBOOK.find((q) => q.id === matrixComputed.selectedItem.quadrant)?.title}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
                        Value / Impact Drivers (Moves Left ↔ Right)
                      </span>
                      <span className="text-xs font-extrabold text-teal-300">
                        Avg: {matrixComputed.selectedItem.valueScore}
                      </span>
                    </div>

                    {[
                      { key: 'goalAlignment', label: 'Corporate Goal & Strategy Alignment' },
                      { key: 'commercialRoi', label: 'Commercial Margin & Revenue ROI' },
                      { key: 'strategicImpact', label: 'Market / Competitive Differentiation' }
                    ].map((input) => (
                      <div key={input.key}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-slate-300">{input.label}</span>
                          <span className="font-bold text-teal-300">
                            {matrixComputed.selectedItem[input.key]}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={matrixComputed.selectedItem[input.key]}
                          onChange={(e) =>
                            updateMatrixSlider(matrixComputed.selectedItem.id, input.key, e.target.value)
                          }
                          className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer accent-teal-400"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3.5 pt-4 border-t border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        Complexity / Effort Drivers (Moves Down ↕ Up)
                      </span>
                      <span className="text-xs font-extrabold text-amber-300">
                        Avg: {matrixComputed.selectedItem.effortScore}
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#0A1628] border border-amber-500/35 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-bold text-white">
                            Cross-Functional Resource Drain
                          </div>
                          <div className="text-[10px] text-teal-300 font-semibold">
                            ← Fed by Capacity Simulator ({matrixComputed.selectedItem.avgTeamLoad}% Avg Load × 2.5)
                          </div>
                        </div>
                        <span className="text-sm font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/30">
                          {matrixComputed.selectedItem.resourceDrain}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        {[
                          { dept: 'rd', label: 'R&D Load' },
                          { dept: 'sc', label: 'Supply Chain' },
                          { dept: 'qa', label: 'Quality / Reg' },
                          { dept: 'mktg', label: 'Marketing' }
                        ].map((d) => (
                          <div key={d.dept}>
                            <div className="flex items-center justify-between text-[10px] mb-0.5">
                              <span className="text-slate-300">{d.label}</span>
                              <span className="font-bold text-amber-300">
                                {matrixComputed.selectedItem.capacity[d.dept]}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="50"
                              value={matrixComputed.selectedItem.capacity[d.dept]}
                              onChange={(e) =>
                                updateCapacitySlider(
                                  matrixComputed.selectedItem.id,
                                  d.dept,
                                  e.target.value
                                )
                              }
                              className="w-full h-1.5 bg-slate-800 rounded-lg cursor-pointer accent-amber-400"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {[
                      { key: 'regulatoryTech', label: 'Regulatory, Tech Transfer & CMO Complexity' },
                      { key: 'capexTimeline', label: 'Capital Expenditure & Timeline Burden' }
                    ].map((input) => (
                      <div key={input.key}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-slate-300">{input.label}</span>
                          <span className="font-bold text-amber-300">
                            {matrixComputed.selectedItem[input.key]}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={matrixComputed.selectedItem[input.key]}
                          onChange={(e) =>
                            updateMatrixSlider(matrixComputed.selectedItem.id, input.key, e.target.value)
                          }
                          className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer accent-amber-400"
                        />
                      </div>
                    ))}
                  </div>

                  {(() => {
                    const activeQ = QUADRANT_PLAYBOOK.find(
                      (q) => q.id === matrixComputed.selectedItem.quadrant
                    );
                    if (!activeQ) return null;
                    return (
                      <div className="p-3.5 rounded-xl bg-[#0A1628] border border-slate-700 text-xs leading-relaxed">
                        <div className="font-bold text-white mb-0.5">
                          Decision Rule ({activeQ.title}):{' '}
                          <span className="text-teal-300">{activeQ.action}</span>
                        </div>
                        <p className="text-slate-400">{activeQ.guidance}</p>
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                  The 4-Box Decision Grid — How to Act on Each Quadrant
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {QUADRANT_PLAYBOOK.map((q) => {
                    const countInQ = matrixComputed.items.filter((p) => p.quadrant === q.id).length;
                    const isCurrent = matrixComputed.selectedItem.quadrant === q.id;
                    const borderTone =
                      q.tone === 'emerald'
                        ? isCurrent
                          ? 'border-emerald-400 bg-emerald-950/35'
                          : 'border-slate-800 bg-slate-900/70'
                        : q.tone === 'amber'
                        ? isCurrent
                          ? 'border-amber-400 bg-amber-950/30'
                          : 'border-slate-800 bg-slate-900/70'
                        : q.tone === 'rose'
                        ? isCurrent
                          ? 'border-rose-400 bg-rose-950/35'
                          : 'border-slate-800 bg-slate-900/70'
                        : isCurrent
                        ? 'border-slate-400 bg-slate-800/80'
                        : 'border-slate-800 bg-slate-900/70';

                    const titleTone =
                      q.tone === 'emerald'
                        ? 'text-emerald-400'
                        : q.tone === 'amber'
                        ? 'text-amber-400'
                        : q.tone === 'rose'
                        ? 'text-rose-400'
                        : 'text-slate-300';

                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${borderTone}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className={`text-xs font-extrabold ${titleTone}`}>
                              {q.num}. {q.title}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                              {countInQ} {countInQ === 1 ? 'Proj' : 'Projs'}
                            </span>
                          </div>
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                            {q.axisTag}
                          </div>
                          <p className="text-xs font-bold text-white mb-1">{q.action}</p>
                          <p className="text-[11px] text-slate-400 leading-relaxed">{q.guidance}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          7. INTERACTIVE CAREER TIMELINE (Filterable by Industry)
      ===================================================================== */}
      <section id="timeline" className="py-16 lg:py-20 border-b bg-slate-50 border-slate-200/80 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2 text-amber-700">
                <Clock className="w-4 h-4" />
                <span>30+ Years of Progression</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2342]">
                Interactive Career Timeline
              </h2>
              <p className="mt-2 text-slate-600">
                Filter by sector to see how high-consequence engineering scales across Food, Pharma, Beauty, and Applied AI.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'All',
                'Applied AI & PMO',
                'Food & Beverage',
                'Pharma & MedTech',
                'Turnarounds & Consulting'
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTimelineFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                    timelineFilter === cat
                      ? 'bg-[#1B365D] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="relative border-l-2 ml-3 sm:ml-4 space-y-6 border-slate-200">
            {filteredTimeline.map((item) => (
              <div key={item.id} className="relative pl-7 sm:pl-9">
                <span className="absolute -left-[9px] top-5 w-4 h-4 rounded-full border-4 ring-2 ring-teal-500/40 bg-[#0F2342] border-white" />

                <div className="rounded-2xl border p-5 sm:p-6 transition-colors bg-white border-slate-200 hover:border-slate-300 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-700">
                        {item.period}
                      </span>
                      <h3 className="text-lg font-bold mt-0.5 text-[#0F2342]">{item.company}</h3>
                      <div className="text-sm font-medium text-slate-600">
                        {item.role} · <span className="text-slate-500">{item.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.categories.slice(0, 2).map((c) => (
                        <span
                          key={c}
                          className="px-2.5 py-1 rounded-md text-[11px] font-semibold border bg-slate-50 border-slate-200 text-slate-600"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <ChevronRight className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. DARK NAVY EXECUTIVE BRIEFCASE & CONTACT FOOTER
      ===================================================================== */}
      <footer id="contact" className="bg-[#0A1628] text-white pt-16 pb-10 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D99B26] to-[#B87E14] flex items-center justify-center text-[#0A1628] font-bold text-base">
                  AR
                </div>
                <div>
                  <div className="text-lg font-bold tracking-wide">ALBERT REMBERT</div>
                  <div className="text-xs text-teal-400">
                    CQO · VP Quality, Operations Excellence, Enterprise PMO &amp; Applied AI
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
                Open to C-Suite, VP, and Senior Director executive leadership roles across Food &amp; Beverage, CPG, Prestige Beauty, Nutraceuticals, Life Sciences, and Applied AI Operations.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setBioModalOpen(true)}
                  className="px-5 py-3 rounded-xl bg-[#D99B26] hover:bg-[#E5A935] text-[#0A1628] font-bold text-sm transition-all flex items-center gap-2 shadow-lg shadow-amber-500/10"
                >
                  <FileText className="w-4 h-4" />
                  View / Download 1-Page Executive Bio
                </button>
                <a
                  href="https://www.linkedin.com/in/albertrembert/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition-all flex items-center gap-2 border border-slate-700"
                >
                  <Linkedin className="w-4 h-4 text-teal-400" />
                  Connect on LinkedIn
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="mailto:albert.rembert99@gmail.com"
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-teal-500/50 transition-colors flex items-start gap-3"
              >
                <Mail className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</div>
                  <div className="text-sm font-semibold text-white mt-0.5 break-all">
                    albert.rembert99@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="tel:3239892926"
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-teal-500/50 transition-colors flex items-start gap-3"
              >
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Direct Line (Google Voice)
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">323-989-2926</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/albertrembert/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-teal-500/50 transition-colors flex items-start gap-3"
              >
                <Linkedin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">LinkedIn</div>
                  <div className="text-sm font-semibold text-white mt-0.5">linkedin.com/in/albertrembert</div>
                </div>
              </a>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-white mt-0.5">Greater Atlanta, GA</div>
                  <div className="text-xs text-slate-400">Open to Relocation &amp; Global Travel</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <div>
              B.S. Chemical Engineering (UIUC) · U.S. Navy Nuclear Power Veteran · Certified Six Sigma Practitioner · Certified Lead Auditor
            </div>
            <div className="shrink-0">© 2026 Albert Rembert</div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          MODAL 1: FULL CASE STUDY EXECUTIVE READER
      ===================================================================== */}
      {activeCaseModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCaseModal(null)}
        >
          <div
            className="rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border bg-white border-slate-200 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#0A1628] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-slate-800">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-teal-400">
                  {activeCaseModal.company} · {activeCaseModal.tag}
                </div>
                <h3 className="text-xl font-bold mt-1 leading-snug">{activeCaseModal.headline}</h3>
              </div>
              <button
                onClick={() => setActiveCaseModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1.5 text-rose-700">
                  1. Operational Context &amp; Breaking Point
                </h4>
                <p className="text-sm leading-relaxed text-slate-700">
                  {activeCaseModal.fullStory.context}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1.5 text-teal-700">
                  2. Executive Execution &amp; Turnaround Playbook
                </h4>
                <p className="text-sm leading-relaxed text-slate-700">
                  {activeCaseModal.fullStory.execution}
                </p>
              </div>

              <div className="p-4 rounded-xl border bg-slate-50 border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2.5 text-[#0F2342]">
                  3. Verified Quantified Outcomes
                </h4>
                <ul className="space-y-2">
                  {activeCaseModal.results.map((res, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl border bg-amber-50/70 border-amber-200/80">
                <div className="text-xs font-bold uppercase tracking-wider mb-1 text-amber-800">
                  Executive Takeaway
                </div>
                <p className="text-sm font-medium italic text-slate-800">
                  &ldquo;{activeCaseModal.fullStory.takeaway}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: EXECUTIVE CONTACT MODAL
      ===================================================================== */}
      {contactModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setContactModalOpen(false)}
        >
          <div
            className="rounded-2xl max-w-md w-full shadow-2xl border overflow-hidden bg-white border-slate-200 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0A1628] text-white px-6 py-5 flex items-center justify-between border-b border-slate-800">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-teal-400">
                  Direct Executive Access
                </div>
                <h3 className="text-lg font-bold mt-0.5">Connect with Albert Rembert</h3>
              </div>
              <button
                onClick={() => setContactModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="p-3.5 rounded-xl border flex items-center justify-between gap-2 bg-slate-50 border-slate-200">
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">Email</div>
                  <div className="text-sm font-semibold text-[#0F2342]">
                    albert.rembert99@gmail.com
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('albert.rembert99@gmail.com', 'email')}
                  className="px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="p-3.5 rounded-xl border flex items-center justify-between gap-2 bg-slate-50 border-slate-200">
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">
                    Direct Line (Google Voice)
                  </div>
                  <div className="text-sm font-semibold text-[#0F2342]">323-989-2926</div>
                </div>
                <button
                  onClick={() => handleCopy('323-989-2926', 'phone')}
                  className="px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <button
                onClick={() => {
                  setContactModalOpen(false);
                  setBioModalOpen(true);
                }}
                className="w-full p-3.5 rounded-xl border text-left transition-all bg-[#1B365D]/[0.05] hover:bg-[#1B365D]/10 border-[#1B365D]/20 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-[#1B365D] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#1B365D]">1-Page Executive Biography</div>
                    <div className="text-[11px] text-slate-600">
                      Open printable Board tear sheet (Save as PDF)
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#1B365D] shrink-0" />
              </button>

              <div className="flex gap-3 pt-1">
                <a
                  href="mailto:albert.rembert99@gmail.com?subject=Executive%20Introduction%20%E2%80%94%20AlbertRembert.com"
                  className="flex-1 py-2.5 rounded-xl font-semibold text-sm text-center transition-colors bg-[#0F2342] hover:bg-[#16325C] text-white"
                >
                  Send Email
                </a>
                <a
                  href="https://www.linkedin.com/in/albertrembert/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm text-center transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: PRINT-READY 1-PAGE EXECUTIVE BIOGRAPHY TEAR SHEET
      ===================================================================== */}
      {bioModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 print:static print:bg-white print:p-0"
          onClick={() => setBioModalOpen(false)}
        >
          <div
            className="rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border bg-white border-slate-200 text-slate-900 print:max-h-none print:overflow-visible print:shadow-none print:border-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#0A1628] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 print:hidden">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-teal-300">
                  1-Page Executive Biography · Board Tear Sheet
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintExecutiveBio}
                  className="px-3.5 py-1.5 rounded-lg bg-[#D99B26] hover:bg-[#E5A935] text-[#0A1628] text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save as 1-Page PDF
                </button>
                <button
                  onClick={() => setBioModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="Close Executive Bio"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="border-b-2 border-[#1B365D] pb-3">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide text-[#1B365D]">
                  {EXECUTIVE_BIO_DATA.name} | EXECUTIVE BIOGRAPHY
                </h2>
                <div className="text-xs sm:text-sm font-bold text-slate-700 mt-0.5">
                  {EXECUTIVE_BIO_DATA.subtitle}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  {EXECUTIVE_BIO_DATA.contactLine}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-[#1B365D] bg-slate-100 divide-y sm:divide-y-0 sm:divide-x divide-slate-300">
                {EXECUTIVE_BIO_DATA.kpis.map((k) => (
                  <div key={k.value} className="p-3 text-center">
                    <div className="text-sm sm:text-base font-extrabold text-[#1B365D]">{k.value}</div>
                    <div className="text-[11px] text-slate-700 mt-0.5 leading-snug">{k.sub}</div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1B365D] border-b border-slate-300 pb-1 mb-2.5">
                  Executive Profile
                </h3>
                <div className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-800">
                  {EXECUTIVE_BIO_DATA.profileParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1B365D] border-b border-slate-300 pb-1 mb-2.5">
                  Signature Leadership Impact
                </h3>
                <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-slate-800 list-disc pl-5">
                  {EXECUTIVE_BIO_DATA.impactBullets.map((b) => (
                    <li key={b.lead}>
                      <strong className="text-[#1B365D]">{b.lead}</strong> {b.body}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1B365D] border-b border-slate-300 pb-1 mb-2.5">
                  Target Mandate Alignment &amp; Regulatory Fluency
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-300 rounded-lg overflow-hidden text-xs">
                  <div className="border-b md:border-b-0 md:border-r border-slate-300">
                    <div className="bg-[#1B365D] text-white font-bold px-3 py-1.5">
                      Target Roles &amp; Sectors
                    </div>
                    <div className="p-3 bg-slate-50 space-y-1.5 text-slate-800">
                      {EXECUTIVE_BIO_DATA.targetMandate.map((r) => (
                        <div key={r.label}>
                          <strong>• {r.label}:</strong> {r.text}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="bg-[#1B365D] text-white font-bold px-3 py-1.5">
                      Regulatory &amp; Technical Credentials
                    </div>
                    <div className="p-3 bg-slate-50 space-y-1.5 text-slate-800">
                      {EXECUTIVE_BIO_DATA.credentials.map((c) => (
                        <div key={c.label}>
                          <strong>• {c.label}:</strong> {c.text}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
