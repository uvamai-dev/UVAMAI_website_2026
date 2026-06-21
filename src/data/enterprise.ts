export const company = {
  name: "UVAMAI",
  domain: "uvam.ai",
  email: "info@uvam.ai",
  phone: "+61 489 222 678",
  promise:
    "Technology with meaning. Platforms with trust. Transformation with measurable operating value.",
  story:
    "UVAMAI is rooted in a Tamil idea of using meaningful comparison and story to make complex ideas understandable. We apply that principle to enterprise technology, turning fragmented operations into intelligent, secure and lasting platforms."
};

export const meaningTranslations = [
  { code: "en", label: "English", script: "Meaning", phrase: "Technology with meaning." },
  { code: "ta", label: "Tamil", script: "உவமை", phrase: "Meaning through story and comparison." },
  { code: "hi", label: "Hindi", script: "अर्थ", phrase: "Understanding that creates trust." },
  { code: "ar", label: "Arabic", script: "معنى", phrase: "Trust remains universal.", dir: "rtl" },
  { code: "zh", label: "Mandarin", script: "意义", phrase: "A clear form for complex change." },
  { code: "es", label: "Spanish", script: "Sentido", phrase: "Technology with human purpose." },
  { code: "fr", label: "French", script: "Sens", phrase: "Transformation with clarity." },
  { code: "pt", label: "Portuguese", script: "Significado", phrase: "Platforms built to last." },
  { code: "id", label: "Indonesian", script: "Makna", phrase: "Clear systems for real work." },
  { code: "ja", label: "Japanese", script: "意味", phrase: "Precision, trust and continuity." }
];

export const services = [
  {
    slug: "ai-data",
    title: "AI, Data and Intelligent Platforms",
    eyebrow: "Responsible intelligence",
    summary:
      "AI-enabled systems that help people automate work, improve decisions and govern information responsibly.",
    story:
      "A leadership team has data in spreadsheets, SaaS tools and inboxes, but every decision still depends on manual chasing. UVAMAI turns that scattered information into governed data flows, intelligent assistants and reviewable recommendations so people can act with confidence.",
    painPoints: [
      "Teams cannot trust which version of the data is current.",
      "Reporting takes days because information is copied between tools.",
      "AI experiments stay isolated because there is no governance path."
    ],
    approach:
      "We start with the decision the customer needs to improve, then design the data foundation, automation boundaries and human review points around that outcome. The result is an intelligent platform that explains its work instead of hiding it.",
    workflow: ["Connect trusted sources", "Structure knowledge and rules", "Generate governed insights", "Route decisions for human review"],
    beforeAfter: {
      before: ["Manual reports", "Disconnected data", "Unclear AI accountability"],
      after: ["Shared operating intelligence", "Auditable recommendations", "Faster decisions with human control"]
    },
    capabilities: [
      "AI and machine learning",
      "Knowledge assistants",
      "Predictive insights",
      "Workflow automation",
      "Data platforms",
      "Responsible AI adoption"
    ],
    outcomes: ["Faster decisions", "Less manual work", "Better operational visibility", "Clear AI governance"],
    trust: "AI features are designed with consent, data boundaries, human review and auditable outputs.",
    visual: { label: "Insight workflow", src: "/videos/ai-retail.mp4", alt: "AI data workflow animation" }
  },
  {
    slug: "digital-products",
    title: "Digital Product Engineering",
    eyebrow: "From idea to platform",
    summary:
      "Secure, scalable web, mobile and SaaS products engineered for real users and long operating life.",
    story:
      "A growing organization has a promising product idea, but users are stuck between prototypes, manual service work and fragile integrations. UVAMAI shapes that idea into a usable platform with product thinking, secure engineering and a delivery path that can keep improving after launch.",
    painPoints: [
      "A prototype exists, but the path to a reliable product is unclear.",
      "Users need one simple workflow, not another fragmented tool.",
      "Delivery teams need reusable architecture instead of one-off fixes."
    ],
    approach:
      "We map the customer journey, define the first meaningful workflow, build the platform foundation and make releases measurable. The product becomes a working operating surface rather than a static website or isolated app.",
    workflow: ["Understand the user journey", "Prototype the core workflow", "Engineer secure foundations", "Launch and improve with evidence"],
    beforeAfter: {
      before: ["Ideas trapped in slides", "Manual onboarding", "Fragile integrations"],
      after: ["Usable product journeys", "Reusable product architecture", "Clear release learning loops"]
    },
    capabilities: [
      "SaaS engineering",
      "Application modernization",
      "API and integration engineering",
      "UX and product design",
      "Rapid prototyping",
      "Platform architecture"
    ],
    outcomes: ["Launch faster", "Reduce rework", "Build reusable foundations", "Improve user adoption"],
    trust: "Products include secure defaults, validation, observability and maintainable delivery patterns.",
    visual: { label: "Product delivery flow", src: "/videos/uvamai-intro.mp4", alt: "Digital product workflow animation" }
  },
  {
    slug: "cloud-operations",
    title: "Cloud, Infrastructure and Operations",
    eyebrow: "Reliable foundations",
    summary:
      "Cloud and operating foundations that keep organizations connected, observable and ready to grow.",
    story:
      "A business is growing, but its infrastructure is difficult to monitor, change and recover. UVAMAI creates cloud foundations that make service health visible, automate repeatable operations and give teams a calmer path from incident response to continual improvement.",
    painPoints: [
      "Incidents are discovered by customers before teams see them.",
      "Deployments feel risky because environments are inconsistent.",
      "Recovery plans exist, but they are not practiced or observable."
    ],
    approach:
      "We design the cloud operating model around reliability, observability and ownership. Teams get repeatable deployment paths, clearer service signals and operating routines that keep systems ready for growth.",
    workflow: ["Assess current operations", "Design cloud landing patterns", "Automate delivery and recovery", "Monitor service health continuously"],
    beforeAfter: {
      before: ["Reactive support", "Manual environment drift", "Hidden service risk"],
      after: ["Observable systems", "Repeatable operations", "Clear ownership during change"]
    },
    capabilities: [
      "Cloud architecture",
      "Migration planning",
      "Managed infrastructure",
      "Observability",
      "Automation",
      "Service management"
    ],
    outcomes: ["Better uptime", "Clearer operations", "Lower operational friction", "Improved change confidence"],
    trust: "Operations are designed around monitoring, recovery, change control and accountable ownership.",
    visual: { label: "Cloud operating loop", src: "/videos/uvamai-intro.mp4", alt: "Cloud operations workflow animation" }
  },
  {
    slug: "cybersecurity-trust",
    title: "Cybersecurity and Trust",
    eyebrow: "Trust by design",
    summary:
      "Security, privacy and governance practices built into products from the start, not added at the end.",
    story:
      "A customer wants to move faster with digital platforms and AI, but every new workflow raises questions about access, privacy and evidence. UVAMAI builds trust controls into the product journey so security becomes part of daily work rather than a late-stage blocker.",
    painPoints: [
      "Access rules are unclear across teams, tenants and roles.",
      "Privacy expectations are not visible inside product workflows.",
      "Security evidence is difficult to explain to customers or auditors."
    ],
    approach:
      "We translate trust requirements into product behavior: role-aware interfaces, safer defaults, explicit data boundaries, reviewable AI outputs and plain-language status notes that customers can understand.",
    workflow: ["Map sensitive workflows", "Define role and data boundaries", "Build secure-by-design controls", "Publish evidence and readiness status"],
    beforeAfter: {
      before: ["Security added late", "Ambiguous data access", "Hard-to-explain controls"],
      after: ["Trust visible in workflows", "Role-aware access", "Clear security and privacy evidence"]
    },
    capabilities: [
      "Security-by-design",
      "Identity and access",
      "Privacy controls",
      "Compliance readiness",
      "Vulnerability response",
      "Secure AI adoption"
    ],
    outcomes: ["Reduced risk", "Clearer governance", "Customer confidence", "Safer AI adoption"],
    trust: "Claims are status-labeled as implemented, in progress, planned or customer configurable.",
    visual: { label: "Trust control journey", alt: "Security and trust workflow animation" }
  },
  {
    slug: "transformation",
    title: "Transformation and Consulting",
    eyebrow: "People, process, platform",
    summary:
      "Technology strategy and delivery support that aligns teams, processes and digital platforms.",
    story:
      "A leadership team knows it needs transformation, but competing priorities, legacy processes and unclear ownership make progress difficult. UVAMAI turns strategy into a practical journey that connects people, process and platform change around visible outcomes.",
    painPoints: [
      "Teams agree on the ambition but not the operating path.",
      "Process changes do not stick because tools and habits stay fragmented.",
      "Progress is reported as activity instead of customer or business outcomes."
    ],
    approach:
      "We frame transformation as a sequence of meaningful operating stories. Each stage defines the customer outcome, the process shift, the platform change and the evidence that shows whether the change is working.",
    workflow: ["Clarify the operating story", "Prioritize change moments", "Align process and platform", "Measure adoption and improve"],
    beforeAfter: {
      before: ["Competing initiatives", "Low adoption", "Activity-led reporting"],
      after: ["Outcome-led roadmap", "Aligned teams", "Sustainable adoption rhythms"]
    },
    capabilities: [
      "Digital strategy",
      "Operating model design",
      "Program delivery",
      "Process improvement",
      "Adoption planning",
      "Continuous improvement"
    ],
    outcomes: ["Clearer priorities", "Aligned teams", "Sustainable adoption", "Better executive visibility"],
    trust: "Transformation work is framed around measurable outcomes and honest implementation readiness.",
    visual: { label: "Transformation roadmap", alt: "Transformation workflow animation" }
  }
];

export const industries = [
  {
    slug: "education",
    title: "Education",
    summary:
      "Connected admissions, learning administration, communication and insight for institutions.",
    challenges: ["Disconnected student data", "Manual administration", "Parent communication gaps"],
    products: ["MIRAI Campus", "MIRAI License Manager"]
  },
  {
    slug: "growing-enterprises",
    title: "Growing Enterprises",
    summary:
      "Practical platforms that help growing organizations standardize work without slowing momentum.",
    challenges: ["Manual operations", "Scaling systems", "Limited reporting"],
    products: ["MIRAI Projects", "MIRAI HRMS", "MIRAI License Manager"]
  },
  {
    slug: "it-service-organisations",
    title: "IT Service Organisations",
    summary:
      "Delivery visibility, customer accountability and operational control for service teams.",
    challenges: ["Project visibility", "Service handoff", "Capacity planning"],
    products: ["MIRAI Projects", "OpsTrust"]
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    summary:
      "Secure workflow and data foundations for care-adjacent operations and digital service delivery.",
    challenges: ["Privacy-sensitive workflows", "Fragmented tools", "Operational reporting"],
    products: ["MIRAI Hospital Management System", "MIRAI Projects", "MIRAI License Manager"]
  },
  {
    slug: "retail",
    title: "Retail",
    summary:
      "Customer, operations and decision platforms for multi-channel retail growth.",
    challenges: ["Customer journey gaps", "Inventory visibility", "Manual follow-up"],
    products: ["MIRAI CRM", "MIRAI Projects"]
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    summary:
      "Client operations, delivery governance and knowledge workflows for expert teams.",
    challenges: ["Client visibility", "Repeatable delivery", "Knowledge reuse"],
    products: ["MIRAI Projects", "MIRAI CRM"]
  }
];

export const trustItems = [
  {
    title: "Customer data ownership",
    status: "Implemented",
    text: "Customer data remains customer-owned. UVAMAI product experiences should make data boundaries clear."
  },
  {
    title: "Secure-by-design engineering",
    status: "Implemented",
    text: "New public surfaces follow validation, safe rendering, security headers and least-privilege integration patterns."
  },
  {
    title: "Responsible AI principles",
    status: "In Progress",
    text: "AI features are introduced with human oversight, source grounding, privacy review and clear non-autonomous boundaries."
  },
  {
    title: "Vulnerability reporting",
    status: "Planned",
    text: "A plain-language vulnerability reporting path will be published as the product estate matures."
  },
  {
    title: "Trial access controls",
    status: "Customer Configurable",
    text: "MIRAI product trials can be gated by configured URLs, access request flows and customer-specific onboarding."
  },
  {
    title: "Accessibility",
    status: "In Progress",
    text: "The public website targets WCAG 2.2 AA with semantic content, keyboard navigation and reduced-motion support."
  }
];

export const challengeRoutes = [
  {
    key: "automate",
    label: "Automate manual operations",
    recommendation: "Start with AI, Data and Intelligent Platforms plus MIRAI Projects.",
    href: "/services/ai-data"
  },
  {
    key: "product",
    label: "Build a digital product",
    recommendation: "Explore Digital Product Engineering and book a product discovery session.",
    href: "/services/digital-products"
  },
  {
    key: "operations",
    label: "Improve IT operations",
    recommendation: "Review Cloud, Infrastructure and Operations with the OpsTrust innovation path.",
    href: "/services/cloud-operations"
  },
  {
    key: "secure-ai",
    label: "Adopt AI securely",
    recommendation: "Begin with Cybersecurity and Trust plus the Responsible AI principles.",
    href: "/responsible-ai"
  },
  {
    key: "education",
    label: "Transform education management",
    recommendation: "Explore MIRAI Campus and the education industry pathway.",
    href: "/mirai-products/campus"
  },
  {
    key: "customer",
    label: "Improve customer operations",
    recommendation: "Explore MIRAI CRM and customer journey modernization.",
    href: "/mirai-products/crm"
  },
  {
    key: "healthcare",
    label: "Connect healthcare operations",
    recommendation: "Explore the MIRAI Hospital Management System preview for patient, clinical and administrative flow.",
    href: "/mirai-products/hospital-management-system"
  },
  {
    key: "license",
    label: "Govern product access",
    recommendation: "Explore MIRAI License Manager for tenant entitlements and product access control.",
    href: "/mirai-products/license-manager"
  }
];

export const publicNav = [
  { label: "Story", href: "/story" },
  { label: "Services", href: "/services" },
  { label: "MIRAI", href: "/mirai-products" },
  { label: "Industries", href: "/industries" },
  { label: "Trust", href: "/trust" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" }
];
