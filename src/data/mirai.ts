export type MiraiProductStatus = "Live Trial" | "In Development" | "Preview" | "Access Pending";

export type MiraiProduct = {
  slug: string;
  name: string;
  shortName: string;
  status: MiraiProductStatus;
  promise: string;
  audience: string[];
  modules: string[];
  trialSteps: {
    title: string;
    description: string;
  }[];
  roles: string[];
  goals: string[];
  color: string;
  object: "network" | "people" | "campus" | "journey" | "emerging";
  appEnvKey?: string;
  trialEnvKey?: string;
  repo?: string;
  story: string;
  painPoints: string[];
  approach: string;
  workflow: string[];
  outcomes: string[];
  beforeAfter: {
    before: string[];
    after: string[];
  };
  trustNote: string;
  visual: {
    label: string;
    src?: string;
    alt?: string;
  };
  sourceNote?: string;
};

export const miraiProducts: MiraiProduct[] = [
  {
    slug: "projects",
    name: "MIRAI Projects",
    shortName: "Projects",
    status: "Live Trial",
    promise: "Deliver work with visibility, accountability and control.",
    audience: ["Founders", "Delivery leads", "PMOs", "Service teams"],
    modules: ["Projects", "Boards", "Tasks", "SLA", "Reports", "Agents", "Imports", "Audit"],
    roles: ["Founder", "Delivery Lead", "Project Manager", "Service Owner"],
    goals: ["Create a project", "Track delivery", "Inspect risk", "Report outcomes"],
    color: "#6ee7f9",
    object: "network",
    repo: "https://github.com/uvamai/Mirai-Task.git",
    appEnvKey: "NEXT_PUBLIC_MIRAI_PROJECTS_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_PROJECTS_TRIAL_URL",
    story:
      "A delivery team is growing, but work is split across boards, spreadsheets, service requests and status meetings. MIRAI Projects gives the team one operating map for projects, tasks, SLAs, imports, reporting and agent-assisted delivery signals.",
    painPoints: [
      "Leaders cannot see delivery risk until commitments slip.",
      "Teams lose time reconciling boards, lists, calendars and reports.",
      "Service requests and project work do not share one accountability model."
    ],
    approach:
      "MIRAI Projects connects project commitments, board execution, task metadata, SLA signals, imports, reports, webhooks and audit trails so delivery teams can see ownership and risk in one place.",
    workflow: ["Create the project map", "Load boards, tasks and imports", "Track SLA and delivery signals", "Report outcomes and audit activity"],
    outcomes: ["Clearer delivery visibility", "Earlier risk discovery", "Less manual status chasing", "Stronger accountability across service work"],
    beforeAfter: {
      before: ["Status hidden in separate tools", "Manual spreadsheet imports", "Late SLA and risk discovery"],
      after: ["Unified delivery workspace", "Mapped work intake", "Visible reports, agents and audit trails"]
    },
    trustNote: "Repo documentation confirms multi-tenant SaaS foundations, JWT auth, per-tenant subscriptions, project limits, audit export, webhook signing and plan-tier controls.",
    visual: { label: "Delivery operating loop", alt: "MIRAI Projects workflow animation" },
    trialSteps: [
      {
        title: "Create the operating map",
        description: "Start with a project, owner, delivery rhythm and visible outcome."
      },
      {
        title: "Align the commitments",
        description: "Connect milestones, tasks and service expectations in one delivery view."
      },
      {
        title: "Surface risk early",
        description: "Review blockers, overdue work and ownership before delivery slips."
      },
      {
        title: "Launch the workspace",
        description: "Continue into the MIRAI Projects trial or request a guided demo."
      }
    ]
  },
  {
    slug: "hrms",
    name: "MIRAI HRMS",
    shortName: "HRMS",
    status: "Live Trial",
    promise: "Support every stage of the employee journey.",
    audience: ["HR managers", "Operations teams", "Growing companies"],
    modules: ["Requisitions", "Candidates", "Interviews", "Onboarding", "Employees", "Leave", "Appraisals", "Audit"],
    roles: ["HR Executive", "Corporate HR", "HR Manager", "Hiring Manager", "Interviewer", "Employee"],
    goals: ["Manage hiring", "Track onboarding", "Run employee self-service", "Review performance"],
    color: "#f7c873",
    object: "people",
    repo: "https://github.com/uvamai/MIRAI.git",
    appEnvKey: "NEXT_PUBLIC_MIRAI_HRMS_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_HRMS_TRIAL_URL",
    story:
      "An HR team is hiring, onboarding and supporting employees through email, files and disconnected approvals. MIRAI HRMS turns the workforce lifecycle into a role-aware operating system for recruitment, employee service, leave, appraisal and audit-ready HR operations.",
    painPoints: [
      "Hiring handoffs are slow because candidate, interview and approval context is fragmented.",
      "Employees need self-service, but HR still handles routine requests manually.",
      "Managers need appraisal and leave visibility without chasing HR spreadsheets."
    ],
    approach:
      "MIRAI HRMS follows the employee journey from requisition to offboarding, with staff roles, employee portal flows, leave policies, appraisal cycles, onboarding and audit behavior shaped around daily HR work.",
    workflow: ["Open requisitions", "Move candidates through interviews", "Onboard employees into self-service", "Manage leave, appraisal and audit"],
    outcomes: ["More visible hiring pipelines", "Fewer manual HR handoffs", "Clearer employee self-service", "Better manager and HR accountability"],
    beforeAfter: {
      before: ["Recruitment spread across inboxes", "Manual leave and appraisal follow-up", "Role confusion in HR workflows"],
      after: ["Lifecycle HR workspace", "Employee self-service portal", "Role-aware dashboards and audit trails"]
    },
    trustNote: "Repo documentation describes role-based dashboards, JWT-secured staff and employee flows, production Docker topology, health checks and controlled bootstrap provisioning.",
    visual: { label: "Employee lifecycle flow", alt: "MIRAI HRMS workflow animation" },
    trialSteps: [
      {
        title: "Map the workforce",
        description: "See people, roles and skills as an operating system for growth."
      },
      {
        title: "Simplify daily HR",
        description: "Walk through attendance, leave and employee profile workflows."
      },
      {
        title: "Connect performance",
        description: "Review progress, capability and workforce signals without manual chasing."
      },
      {
        title: "Launch the workspace",
        description: "Continue into the MIRAI HRMS trial or request a guided demo."
      }
    ]
  },
  {
    slug: "campus",
    name: "MIRAI Campus",
    shortName: "Campus",
    status: "Live Trial",
    promise: "Make education administration simpler, more connected and more intelligent.",
    audience: ["Schools", "Colleges", "Training institutions", "Education groups"],
    modules: ["Admissions", "Students", "Teachers", "Attendance", "Fees", "Exams", "Timetables", "AI assistant"],
    roles: ["Administrator", "Principal", "HOD", "Teacher", "Student", "Parent", "Accountant"],
    goals: ["Manage admissions", "Connect students", "Track fees", "Improve parent communication"],
    color: "#a3e635",
    object: "campus",
    repo: "https://github.com/uvamai/MIRAI-Campus.git",
    appEnvKey: "NEXT_PUBLIC_MIRAI_CAMPUS_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_CAMPUS_TRIAL_URL",
    story:
      "An institution is serving students, parents, teachers and administrators, but each group sees a different fragment of the truth. MIRAI Campus connects academic, fee, attendance, exam and communication workflows through role-based dashboards.",
    painPoints: [
      "Admissions, attendance, marks and fees are handled in separate operating routines.",
      "Parents and students need timely visibility without increasing staff workload.",
      "Academic teams need insight signals without compromising role boundaries."
    ],
    approach:
      "MIRAI Campus uses shared academic data, role portals, timetable checks, attendance registers, fee ledgers, report cards and AI-ready academic assistance to keep the institution connected.",
    workflow: ["Admit and organize students", "Run attendance and timetable routines", "Track exams, fees and reports", "Use AI-ready academic support"],
    outcomes: ["More connected administration", "Clearer parent and student visibility", "Less repeated data entry", "Better academic operating signals"],
    beforeAfter: {
      before: ["Disconnected student records", "Manual fee and attendance follow-up", "Limited parent visibility"],
      after: ["Role-based campus portals", "Connected academic and fee workflows", "AI-ready education insights"]
    },
    trustNote: "Repo documentation describes role-based dashboards, normalized PostgreSQL data, JWT guards, Zod validation, payment audits and optional AI assistant support.",
    visual: { label: "Connected campus journey", alt: "MIRAI Campus workflow animation" },
    trialSteps: [
      {
        title: "Connect the institution",
        description: "Begin with students, teachers, families and administrators in one view."
      },
      {
        title: "Simplify administration",
        description: "Walk through admissions, attendance and fee-management signals."
      },
      {
        title: "Improve visibility",
        description: "See how role-based views reduce confusion for every stakeholder."
      },
      {
        title: "Launch the workspace",
        description: "Continue into the MIRAI Campus trial or request a guided demo."
      }
    ]
  },
  {
    slug: "license-manager",
    name: "MIRAI License Manager",
    shortName: "License Manager",
    status: "Access Pending",
    promise: "Govern product access, entitlements and customer subscription boundaries.",
    audience: ["SaaS operators", "Product owners", "Customer success teams", "Platform administrators"],
    modules: ["Products", "Tenants", "Entitlements", "Subscriptions", "License checks", "Audit"],
    roles: ["Platform Admin", "Product Owner", "Customer Success", "Tenant Admin"],
    goals: ["Define product access", "Control tenant entitlements", "Support subscription governance", "Inspect license state"],
    color: "#38bdf8",
    object: "emerging",
    repo: "https://github.com/uvamai/License-Manager.git",
    story:
      "A SaaS organization is growing across products, tenants and plans, but access control depends on manual configuration and scattered subscription notes. MIRAI License Manager is positioned as the control layer for product entitlements and customer license status.",
    painPoints: [
      "Teams cannot quickly confirm what a tenant is entitled to use.",
      "Feature access decisions are difficult to audit across products.",
      "Customer success and product teams need one license view."
    ],
    approach:
      "The page will present License Manager as the entitlement and governance layer for the MIRAI product estate while detailed implementation claims wait for repository access.",
    workflow: ["Register products", "Assign tenant entitlements", "Check license status", "Review access and audit signals"],
    outcomes: ["Clearer product access control", "Stronger subscription governance", "Faster license support", "More consistent tenant boundaries"],
    beforeAfter: {
      before: ["Manual entitlement notes", "Unclear access status", "Slow customer support checks"],
      after: ["Central license view", "Tenant-aware entitlement checks", "Auditable product access decisions"]
    },
    trustNote: "Detailed repo-derived claims are intentionally limited until the License Manager repository is accessible to the connected GitHub app.",
    visual: { label: "License governance flow", alt: "MIRAI License Manager workflow animation" },
    sourceNote: "Content source pending: uvamai/License-Manager was provided, but repository access was not available during implementation planning.",
    trialSteps: [
      {
        title: "Review product estate",
        description: "Map products, tenants and entitlement boundaries."
      },
      {
        title: "Plan license governance",
        description: "Define what customer access should look like across MIRAI products."
      }
    ]
  },
  {
    slug: "hospital-management-system",
    name: "MIRAI Hospital Management System",
    shortName: "Hospital",
    status: "Preview",
    promise: "Connect patient, clinical, administrative and financial workflows in one hospital operating view.",
    audience: ["Hospitals", "Clinics", "Healthcare groups", "Care operations leaders"],
    modules: ["Patients", "Appointments", "EMR/EHR", "Doctors", "Labs", "Pharmacy", "Billing", "Wards"],
    roles: ["Hospital Admin", "Doctor", "Nurse", "Reception", "Lab Technician", "Pharmacist", "Billing Officer"],
    goals: ["Coordinate patient flow", "Reduce administrative friction", "Improve care-team visibility", "Govern healthcare data access"],
    color: "#2dd4bf",
    object: "emerging",
    story:
      "A hospital team needs to coordinate patients, appointments, clinical notes, diagnostics, pharmacy, wards and billing without losing context between departments. MIRAI Hospital Management System is planned as a preview product for unified healthcare operations.",
    painPoints: [
      "Patient information is repeated between reception, care teams, labs and billing.",
      "Departments need the right patient context without exposing unnecessary data.",
      "Operational leaders need visibility into appointments, beds, diagnostics and billing flow."
    ],
    approach:
      "The placeholder product story follows standard hospital information system patterns: secure patient records, appointment coordination, clinical workflows, lab/pharmacy integration, ward visibility, billing and role-based healthcare access.",
    workflow: ["Register and schedule patients", "Coordinate clinical and diagnostic work", "Connect pharmacy, ward and billing updates", "Review operational healthcare signals"],
    outcomes: ["More coordinated patient flow", "Reduced duplicate administration", "Clearer care-team context", "Better operational visibility"],
    beforeAfter: {
      before: ["Fragmented patient journey", "Manual department handoffs", "Limited view of beds, labs and billing"],
      after: ["Connected care operations", "Role-based patient context", "Unified hospital workflow visibility"]
    },
    trustNote: "Healthcare claims are preview-only and avoid unsupported clinical, diagnostic or compliance promises until a product repository and implementation evidence are provided.",
    visual: { label: "Hospital operating journey", src: "/videos/ai-healthcare.mp4", alt: "Hospital workflow animation" },
    sourceNote: "Preview content based on common hospital information system patterns because the product repository was listed as a placeholder.",
    trialSteps: [
      {
        title: "Map the patient journey",
        description: "Follow a patient from registration through appointment, clinical care and billing."
      },
      {
        title: "Connect departments",
        description: "Show how labs, pharmacy, wards and billing can share operational context."
      }
    ]
  },
  {
    slug: "crm",
    name: "MIRAI CRM",
    shortName: "CRM",
    status: "In Development",
    promise: "Turn every interaction into a lasting customer relationship.",
    audience: ["Sales teams", "Service businesses", "Support teams", "Growth leaders"],
    modules: ["Leads", "Pipeline", "Follow-up", "Customer history", "Service handoff"],
    roles: ["Sales Lead", "Customer Success", "Founder", "Support Manager"],
    goals: ["Capture leads", "Manage pipeline", "Improve follow-up", "Understand customers"],
    color: "#c4b5fd",
    object: "journey",
    appEnvKey: "NEXT_PUBLIC_MIRAI_CRM_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_CRM_TRIAL_URL",
    story:
      "A customer-facing team has leads, service notes and follow-ups spread across tools. MIRAI CRM is positioned to connect relationship history, pipeline movement and service handoff in one customer journey.",
    painPoints: ["Leads lose context between sales and service.", "Follow-up depends on memory and manual reminders.", "Customer history is hard to reuse."],
    approach:
      "MIRAI CRM will present customer operations as a connected journey from first enquiry to service delivery and long-term relationship management.",
    workflow: ["Capture enquiry", "Qualify and move pipeline", "Schedule follow-up", "Connect service handoff"],
    outcomes: ["Better follow-up discipline", "Clearer customer context", "Smoother sales-to-service handoff"],
    beforeAfter: {
      before: ["Scattered lead notes", "Missed follow-up", "Disconnected service context"],
      after: ["Shared customer timeline", "Visible pipeline actions", "Connected relationship workflow"]
    },
    trustNote: "CRM remains in development until a repo or live prototype is provided.",
    visual: { label: "Customer journey flow", alt: "MIRAI CRM workflow animation" },
    sourceNote: "Repo-backed product details pending.",
    trialSteps: [
      {
        title: "Capture the journey",
        description: "Start from enquiry and follow the customer through every interaction."
      }
    ]
  },
  {
    slug: "opstrust",
    name: "OpsTrust",
    shortName: "OpsTrust",
    status: "In Development",
    promise: "Make IT operations more visible, governed and accountable.",
    audience: ["IT leaders", "Operations teams", "Service providers"],
    modules: ["Service visibility", "Controls", "Signals", "Readiness"],
    roles: ["IT Lead", "Operations Lead"],
    goals: ["Join innovation pilot", "Shape roadmap"],
    color: "#93c5fd",
    object: "emerging",
    story:
      "An IT operations team needs a clearer way to explain service health, readiness and controls. OpsTrust is an innovation path for governed operations visibility.",
    painPoints: ["Service readiness is hard to explain.", "Controls live outside daily operations.", "Leaders need trustworthy operational signals."],
    approach:
      "OpsTrust will focus on service visibility, readiness controls and operating evidence for IT teams.",
    workflow: ["Map services", "Track controls", "Review readiness signals", "Plan improvement"],
    outcomes: ["Clearer service accountability", "Better readiness conversations", "More visible control evidence"],
    beforeAfter: {
      before: ["Readiness hidden in documents", "Unclear service health", "Reactive governance"],
      after: ["Visible service signals", "Control-aware operations", "Evidence-led improvement"]
    },
    trustNote: "OpsTrust is not presented as a finished product. Register interest to shape the roadmap.",
    visual: { label: "Operations trust loop", alt: "OpsTrust workflow animation" },
    trialSteps: [
      {
        title: "Join the innovation pilot",
        description: "OpsTrust is not presented as a finished product. Register interest to shape the roadmap."
      }
    ]
  },
  {
    slug: "aiops",
    name: "AIOps",
    shortName: "AIOps",
    status: "In Development",
    promise: "Use AI to detect, explain and improve operating signals.",
    audience: ["Cloud teams", "Platform teams", "Managed service teams"],
    modules: ["Signals", "Patterns", "Recommendations", "Governance"],
    roles: ["Platform Lead", "Service Owner"],
    goals: ["Join innovation pilot", "Discuss readiness"],
    color: "#f0abfc",
    object: "emerging",
    story:
      "A platform team sees alerts, metrics and logs, but still needs human effort to connect signals into explanations. AIOps is an innovation path for explainable operating intelligence.",
    painPoints: ["Too many alerts compete for attention.", "Patterns are hard to explain across systems.", "AI recommendations need governance and review."],
    approach:
      "AIOps will focus on signal grouping, pattern explanation and governed recommendations that assist operators without removing human accountability.",
    workflow: ["Collect operating signals", "Detect patterns", "Explain likely causes", "Recommend reviewed actions"],
    outcomes: ["Better signal clarity", "Faster incident understanding", "Governed AI assistance for operations"],
    beforeAfter: {
      before: ["Alert overload", "Manual diagnosis", "Unreviewed AI experiments"],
      after: ["Explained operating patterns", "Prioritized signals", "Human-reviewed recommendations"]
    },
    trustNote: "AIOps is emerging. Register interest for a controlled pilot conversation.",
    visual: { label: "AIOps signal journey", alt: "AIOps workflow animation" },
    trialSteps: [
      {
        title: "Join the innovation pilot",
        description: "AIOps is emerging. Register interest for a controlled pilot conversation."
      }
    ]
  }
];

export function getMiraiProduct(slug: string) {
  return miraiProducts.find((product) => product.slug === slug);
}
