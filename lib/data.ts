import {
  ClipboardCheck,
  PackageCheck,
  MessageSquareHeart,
  ShieldCheck,
  ScanLine,
  Utensils,
  Scale,
  Wrench,
  ClipboardList,
  Headphones,
  type LucideIcon,
} from "lucide-react";

export type Module = {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: LucideIcon;
  bullets: string[];
  workflow: string;
  keywords: string[];
};
export const modules: Module[] = [
  {
    slug: "helpdesk",
    name: "Helpdesk Management",
    short: "Capture every service need, task and exception.",
    description:
      "Digitize hospital complaints and service requests with ownership, TAT/SLA, escalation and closure visibility.",
    icon: Headphones,
    bullets: [
      "Requests from staff, patients and operations teams",
      "Routing to the right owner with TAT/SLA",
      "Escalations, evidence and closure tracking",
      "Service trends and recurring-failure visibility",
    ],
    workflow: "Request → Assign → Execute → Verify → Close",
    keywords: [
      "hospital helpdesk software",
      "hospital complaint management software",
      "hospital service request software",
    ],
  },
  {
    slug: "checklist-management",
    name: "Checklist Management",
    short: "Turn SOPs into executable daily workflows.",
    description:
      "Convert recurring hospital SOPs and checks into assigned, time-bound workflows with evidence and auditability.",
    icon: ClipboardCheck,
    bullets: [
      "Digital SOPs and recurring checklists",
      "Role and department ownership",
      "Evidence capture and exception tracking",
      "Completion dashboards and audit history",
    ],
    workflow: "Define → Assign → Execute → Verify → Improve",
    keywords: [
      "hospital checklist management software",
      "hospital SOP management software",
      "digital SOP hospital",
    ],
  },
  {
    slug: "asset-management",
    name: "Asset Management",
    short: "Know what exists, where it is and how it is performing.",
    description:
      "Create a connected asset lifecycle for registers, PPM, breakdowns, AMC/CMC and physical verification.",
    icon: PackageCheck,
    bullets: [
      "Central asset register and location mapping",
      "Preventive maintenance scheduling",
      "Breakdown and corrective action tracking",
      "AMC/CMC visibility and physical audits",
    ],
    workflow: "Register → Maintain → Verify → Act → Analyse",
    keywords: [
      "hospital asset management software",
      "hospital maintenance software",
      "hospital equipment maintenance management",
    ],
  },
  {
    slug: "feedback-management",
    name: "Feedback Management",
    short: "Turn patient and staff feedback into service recovery.",
    description:
      "Capture feedback, identify negative signals, assign actions and track service recovery through closure.",
    icon: MessageSquareHeart,
    bullets: [
      "Patient, attendant and staff feedback",
      "NPS, CSAT and CES tracking",
      "Negative-feedback detection and routing",
      "Service recovery actions and trend analysis",
    ],
    workflow: "Capture → Classify → Act → Recover → Learn",
    keywords: [
      "hospital feedback management software",
      "patient feedback management",
      "hospital patient experience software",
    ],
  },
  {
    slug: "audit-management",
    name: "Audit Management",
    short: "Make audits structured, evidence-led and actionable.",
    description:
      "Digitize audit schedules, scorecards, findings and CAPA so quality teams can close the loop.",
    icon: ClipboardList,
    bullets: [
      "Audit plans, checklists and scorecards",
      "Findings and evidence capture",
      "CAPA ownership and due dates",
      "Trend reporting across departments",
    ],
    workflow: "Plan → Audit → Find → Correct → Verify",
    keywords: [
      "hospital audit management software",
      "healthcare audit software",
      "hospital CAPA management",
    ],
  },
  {
    slug: "gatepass-management",
    name: "Gatepass Management",
    short: "Control material, vendor and asset movement.",
    description:
      "Digitize approvals, verification and movement history for operational items entering or leaving the hospital.",
    icon: ScanLine,
    bullets: [
      "Material, vendor and asset movement requests",
      "Digital approval workflow",
      "Verification at movement point",
      "Complete movement history and audit trail",
    ],
    workflow: "Request → Approve → Verify → Move → Record",
    keywords: [
      "hospital gatepass management software",
      "hospital material movement software",
      "hospital vendor management",
    ],
  },
  {
    slug: "fb-order-management",
    name: "F&B Order Management",
    short: "Digitize patient, attendant, staff and cafeteria orders.",
    description:
      "Connect ordering, kitchen preparation, dispatch and delivery with status and TAT visibility.",
    icon: Utensils,
    bullets: [
      "Patient, attendant and staff orders",
      "Kitchen routing and preparation status",
      "Dispatch and delivery TAT",
      "Order history and operational visibility",
    ],
    workflow: "Order → Kitchen → Prepare → Dispatch → Deliver",
    keywords: [
      "hospital food order management",
      "hospital cafeteria order software",
      "patient food ordering software",
    ],
  },
  {
    slug: "compliance-management",
    name: "Compliance Management",
    short: "Never lose sight of a due date, expiry or evidence.",
    description:
      "Create a compliance calendar with owners, evidence, reminders, renewals and audit history.",
    icon: ShieldCheck,
    bullets: [
      "Compliance calendar and owners",
      "Due-date and expiry tracking",
      "Evidence repository and renewal alerts",
      "Audit history and risk visibility",
    ],
    workflow: "Plan → Assign → Evidence → Renew → Audit",
    keywords: [
      "hospital compliance management software",
      "healthcare compliance software",
      "hospital compliance calendar",
    ],
  },
  {
    slug: "legal-case-management",
    name: "Legal Case Management",
    short: "Bring cases, hearings, owners and documents into one view.",
    description:
      "Track legal cases, hearings, responsibilities, documents and key dates with centralized visibility.",
    icon: Scale,
    bullets: [
      "Central case repository",
      "Hearing and key-date tracking",
      "Responsibility and follow-up ownership",
      "Document and case history",
    ],
    workflow: "Register → Assign → Track → Update → Review",
    keywords: [
      "hospital legal case management software",
      "healthcare legal case management",
      "hospital legal compliance software",
    ],
  },
];

export const useCases = [
  {
    slug: "hospital-operations",
    title: "Hospital Operations",
    description:
      "Create one operational truth across service requests, tasks, exceptions, assets and support functions.",
    points: [
      "Centralize daily operational requests",
      "Track SLA/TAT and escalations",
      "Measure departmental workload",
      "Surface recurring operational failures",
    ],
  },
  {
    slug: "facility-management",
    title: "Facility & Support Services",
    description:
      "Give housekeeping, engineering, security and other support teams structured workflows and accountability.",
    points: [
      "Digital service requests",
      "Assigned ownership and TAT",
      "Maintenance and asset workflows",
      "Evidence-led closure",
    ],
  },
  {
    slug: "patient-experience",
    title: "Patient Experience",
    description:
      "Connect patient and attendant feedback with service recovery, ownership and measurable outcomes.",
    points: [
      "Capture service feedback",
      "Route negative feedback",
      "Track recovery actions",
      "Measure experience trends",
    ],
  },
  {
    slug: "quality-compliance",
    title: "Quality & Compliance",
    description:
      "Turn audits, CAPA, compliance deadlines and evidence into visible operational workflows.",
    points: [
      "Audit plans and scorecards",
      "CAPA tracking",
      "Compliance calendar",
      "Evidence and expiry visibility",
    ],
  },
  {
    slug: "engineering-maintenance",
    title: "Engineering & Maintenance",
    description:
      "Move from reactive follow-up to a structured asset and maintenance lifecycle.",
    points: [
      "Asset register",
      "Preventive maintenance",
      "Breakdown tracking",
      "AMC/CMC visibility",
    ],
  },
  {
    slug: "hospital-administration",
    title: "Hospital Administration",
    description:
      "Give leadership a command centre for service, people, assets, quality, risk and operations.",
    points: [
      "Management command centre",
      "Department performance",
      "Operational exceptions",
      "Cross-functional visibility",
    ],
  },
];
