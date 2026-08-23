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
      "Centralize service requests, complaints, tasks and operational issues with clear ownership, TAT/SLA, escalation and closure visibility.",
    icon: Headphones,
    bullets: [
      "Capture requests from customers, employees and operational teams",
      "Route every request to the right owner with TAT/SLA",
      "Track escalations, actions, evidence and closure",
      "Identify service trends and recurring operational issues",
    ],
    workflow: "Request → Assign → Execute → Verify → Close",
    keywords: [
      "helpdesk management software",
      "service request management software",
      "complaint management software",
      "enterprise helpdesk software",
      "internal helpdesk software",
    ],
  },

  {
    slug: "checklist-management",
    name: "Checklist Management",
    short: "Turn SOPs into executable daily workflows.",
    description:
      "Convert recurring SOPs, inspections and operational checks into assigned, time-bound workflows with evidence, accountability and auditability.",
    icon: ClipboardCheck,
    bullets: [
      "Digitize SOPs, inspections and recurring checklists",
      "Assign tasks to specific teams, roles or locations",
      "Capture evidence and track exceptions",
      "Monitor completion, adherence and audit history",
    ],
    workflow: "Define → Assign → Execute → Verify → Improve",
    keywords: [
      "checklist management software",
      "SOP management software",
      "digital checklist software",
      "workflow checklist software",
      "operations checklist management",
    ],
  },

  {
    slug: "asset-management",
    name: "Asset Management",
    short: "Know what exists, where it is and how it is performing.",
    description:
      "Create a connected asset lifecycle covering asset registers, locations, preventive maintenance, breakdowns, service contracts and physical verification.",
    icon: PackageCheck,
    bullets: [
      "Central asset register with location and ownership mapping",
      "Schedule preventive maintenance and recurring inspections",
      "Track breakdowns, service actions and corrective work",
      "Manage AMC/CMC, warranties and physical verification",
    ],
    workflow: "Register → Maintain → Verify → Act → Analyse",
    keywords: [
      "asset management software",
      "enterprise asset management software",
      "asset maintenance software",
      "equipment management software",
      "preventive maintenance management software",
    ],
  },

  {
    slug: "feedback-management",
    name: "Feedback Management",
    short: "Turn feedback into measurable action and improvement.",
    description:
      "Capture customer, employee and stakeholder feedback, identify important signals, assign actions and track resolution through closure.",
    icon: MessageSquareHeart,
    bullets: [
      "Capture customer, employee and stakeholder feedback",
      "Track NPS, CSAT, CES and other feedback metrics",
      "Identify negative signals and route them to the right owner",
      "Track service recovery, actions and recurring feedback trends",
    ],
    workflow: "Capture → Classify → Act → Recover → Learn",
    keywords: [
      "feedback management software",
      "customer feedback management software",
      "employee feedback management",
      "customer experience management software",
      "feedback analytics software",
    ],
  },

  {
    slug: "audit-management",
    name: "Audit Management",
    short: "Make audits structured, evidence-led and actionable.",
    description:
      "Digitize audit schedules, checklists, scorecards, findings and corrective actions so teams can identify gaps and close the loop.",
    icon: ClipboardList,
    bullets: [
      "Create audit plans, checklists and scoring frameworks",
      "Capture findings, observations and supporting evidence",
      "Assign corrective and preventive actions with due dates",
      "Track audit performance and recurring findings across teams",
    ],
    workflow: "Plan → Audit → Find → Correct → Verify",
    keywords: [
      "audit management software",
      "internal audit software",
      "digital audit management",
      "compliance audit software",
      "CAPA management software",
    ],
  },

  {
    slug: "gatepass-management",
    name: "Gatepass Management",
    short: "Control material, visitor, vendor and asset movement.",
    description:
      "Digitize approvals, verification and movement records for materials, assets, vendors, visitors and other operational movements.",
    icon: ScanLine,
    bullets: [
      "Create digital movement and gatepass requests",
      "Manage approval and authorization workflows",
      "Verify items, people and documents at movement points",
      "Maintain complete movement history and audit trails",
    ],
    workflow: "Request → Approve → Verify → Move → Record",
    keywords: [
      "gatepass management software",
      "digital gate pass software",
      "material movement management",
      "visitor and vendor management software",
      "asset movement tracking software",
    ],
  },

  {
    slug: "order-management",
    name: "Order Management",
    short: "Connect every order from request to delivery.",
    description:
      "Digitize ordering, processing, fulfillment, dispatch and delivery with clear ownership, status visibility and TAT tracking.",
    icon: Utensils,
    bullets: [
      "Capture and centralize internal or customer orders",
      "Route orders to the right team for processing",
      "Track preparation, fulfillment, dispatch and delivery status",
      "Monitor order TAT, exceptions and operational performance",
    ],
    workflow: "Order → Process → Prepare → Dispatch → Deliver",
    keywords: [
      "order management software",
      "enterprise order management software",
      "order tracking software",
      "service order management",
      "digital order management system",
    ],
  },

  {
    slug: "compliance-management",
    name: "Compliance Management",
    short: "Never lose sight of a due date, expiry or evidence.",
    description:
      "Create a centralized compliance system with owners, deadlines, evidence, reminders, renewals and audit history.",
    icon: ShieldCheck,
    bullets: [
      "Maintain compliance calendars, requirements and owners",
      "Track due dates, renewals, expiries and obligations",
      "Store evidence and supporting documentation",
      "Maintain audit history and visibility into compliance risks",
    ],
    workflow: "Plan → Assign → Evidence → Renew → Audit",
    keywords: [
      "compliance management software",
      "compliance tracking software",
      "enterprise compliance software",
      "compliance calendar software",
      "regulatory compliance management",
    ],
  },

  {
    slug: "legal-case-management",
    name: "Legal Case Management",
    short: "Bring cases, hearings, owners and documents into one view.",
    description:
      "Centralize legal cases, hearings, responsibilities, documents, follow-ups and key dates for better visibility and control.",
    icon: Scale,
    bullets: [
      "Maintain a centralized repository of cases and matters",
      "Track hearings, deadlines and other critical dates",
      "Assign responsibility and follow-up actions",
      "Organize documents, updates and complete case history",
    ],
    workflow: "Register → Assign → Track → Update → Review",
    keywords: [
      "legal case management software",
      "case management software",
      "legal matter management software",
      "legal operations software",
      "legal document management software",
    ],
  },
];

export const useCases = [
  {
    slug: "enterprise-operations",
    title: "Enterprise Operations",
    description:
      "Create one operational truth across service requests, tasks, exceptions, teams and support functions.",
    points: [
      "Centralize operational requests",
      "Track SLA/TAT and escalations",
      "Measure team and department workload",
      "Identify recurring operational issues",
    ],
  },

  {
    slug: "facility-management",
    title: "Facility & Support Services",
    description:
      "Give facility, housekeeping, engineering, security and support teams structured workflows and clear accountability.",
    points: [
      "Digital service requests",
      "Assigned ownership and TAT",
      "Maintenance and asset workflows",
      "Evidence-led task closure",
    ],
  },

  {
    slug: "customer-experience",
    title: "Customer Experience",
    description:
      "Connect customer feedback with service recovery, ownership and measurable experience outcomes.",
    points: [
      "Capture customer feedback",
      "Identify and route negative signals",
      "Track service recovery actions",
      "Measure experience trends",
    ],
  },

  {
    slug: "quality-compliance",
    title: "Quality & Compliance",
    description:
      "Turn audits, corrective actions, compliance deadlines and evidence into visible, accountable workflows.",
    points: [
      "Audit plans and scorecards",
      "CAPA and corrective action tracking",
      "Compliance calendars",
      "Evidence and expiry visibility",
    ],
  },

  {
    slug: "engineering-maintenance",
    title: "Engineering & Maintenance",
    description:
      "Move from reactive follow-up to a structured asset, maintenance and service lifecycle.",
    points: [
      "Central asset register",
      "Preventive maintenance",
      "Breakdown and corrective-action tracking",
      "Contract and warranty visibility",
    ],
  },

  {
    slug: "people-operations",
    title: "People & Workplace Operations",
    description:
      "Bring employee requests, workplace services, tasks and operational workflows into one accountable system.",
    points: [
      "Employee service requests",
      "Task ownership and TAT",
      "Workplace service workflows",
      "Performance and recurring-issue visibility",
    ],
  },

  {
    slug: "manufacturing-operations",
    title: "Manufacturing & Industrial Operations",
    description:
      "Connect operational requests, inspections, maintenance, assets and compliance across industrial environments.",
    points: [
      "Production and support requests",
      "Inspection and checklist workflows",
      "Asset and maintenance tracking",
      "Compliance and evidence management",
    ],
  },

  {
    slug: "hospitality-operations",
    title: "Hospitality & Service Operations",
    description:
      "Coordinate guest requests, service teams, maintenance, feedback and operational tasks through measurable workflows.",
    points: [
      "Guest and service requests",
      "Department task management",
      "Maintenance and asset workflows",
      "Feedback and service recovery",
    ],
  },

  {
    slug: "management-command-centre",
    title: "Management Command Centre",
    description:
      "Give leadership a unified view of work, people, assets, service performance, compliance and operational exceptions.",
    points: [
      "Real-time operational visibility",
      "Department and team performance",
      "Operational exception tracking",
      "Cross-functional decision support",
    ],
  },
];
