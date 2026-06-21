export type MiraiProductStatus = "Live Trial" | "In Development";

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
};

export const miraiProducts: MiraiProduct[] = [
  {
    slug: "projects",
    name: "MIRAI Projects",
    shortName: "Projects",
    status: "Live Trial",
    promise: "Deliver work with visibility, accountability and control.",
    audience: ["Founders", "Delivery leads", "PMOs", "Service teams"],
    modules: ["Commitments", "Milestones", "Tasks", "Risks", "Service outcomes"],
    roles: ["Founder", "Delivery Lead", "Project Manager", "Service Owner"],
    goals: ["Create a project", "Track delivery", "Inspect risk", "Report outcomes"],
    color: "#6ee7f9",
    object: "network",
    appEnvKey: "NEXT_PUBLIC_MIRAI_PROJECTS_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_PROJECTS_TRIAL_URL",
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
    modules: ["People", "Attendance", "Leave", "Skills", "Performance", "Insights"],
    roles: ["HR Manager", "Operations Manager", "Founder", "People Lead"],
    goals: ["Manage employee records", "Track attendance", "Review performance", "Plan workforce"],
    color: "#f7c873",
    object: "people",
    appEnvKey: "NEXT_PUBLIC_MIRAI_HRMS_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_HRMS_TRIAL_URL",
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
    modules: ["Admissions", "Students", "Teachers", "Fees", "Attendance", "Families"],
    roles: ["Administrator", "Principal", "Teacher", "Admissions Lead"],
    goals: ["Manage admissions", "Connect students", "Track fees", "Improve parent communication"],
    color: "#a3e635",
    object: "campus",
    appEnvKey: "NEXT_PUBLIC_MIRAI_CAMPUS_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_CAMPUS_TRIAL_URL",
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
    slug: "crm",
    name: "MIRAI CRM",
    shortName: "CRM",
    status: "Live Trial",
    promise: "Turn every interaction into a lasting customer relationship.",
    audience: ["Sales teams", "Service businesses", "Support teams", "Growth leaders"],
    modules: ["Leads", "Pipeline", "Follow-up", "Customer history", "Service handoff"],
    roles: ["Sales Lead", "Customer Success", "Founder", "Support Manager"],
    goals: ["Capture leads", "Manage pipeline", "Improve follow-up", "Understand customers"],
    color: "#c4b5fd",
    object: "journey",
    appEnvKey: "NEXT_PUBLIC_MIRAI_CRM_URL",
    trialEnvKey: "NEXT_PUBLIC_MIRAI_CRM_TRIAL_URL",
    trialSteps: [
      {
        title: "Capture the journey",
        description: "Start from enquiry and follow the customer through every interaction."
      },
      {
        title: "Make follow-up visible",
        description: "See pipeline, reminders and customer context in one relationship flow."
      },
      {
        title: "Connect delivery",
        description: "Bridge sales, support and service delivery without losing context."
      },
      {
        title: "Launch the workspace",
        description: "Continue into the MIRAI CRM trial or request a guided demo."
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
