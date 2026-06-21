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
    capabilities: [
      "AI and machine learning",
      "Knowledge assistants",
      "Predictive insights",
      "Workflow automation",
      "Data platforms",
      "Responsible AI adoption"
    ],
    outcomes: ["Faster decisions", "Less manual work", "Better operational visibility"],
    trust: "AI features are designed with consent, data boundaries, human review and auditable outputs."
  },
  {
    slug: "digital-products",
    title: "Digital Product Engineering",
    eyebrow: "From idea to platform",
    summary:
      "Secure, scalable web, mobile and SaaS products engineered for real users and long operating life.",
    capabilities: [
      "SaaS engineering",
      "Application modernization",
      "API and integration engineering",
      "UX and product design",
      "Rapid prototyping",
      "Platform architecture"
    ],
    outcomes: ["Launch faster", "Reduce rework", "Build reusable foundations"],
    trust: "Products include secure defaults, validation, observability and maintainable delivery patterns."
  },
  {
    slug: "cloud-operations",
    title: "Cloud, Infrastructure and Operations",
    eyebrow: "Reliable foundations",
    summary:
      "Cloud and operating foundations that keep organizations connected, observable and ready to grow.",
    capabilities: [
      "Cloud architecture",
      "Migration planning",
      "Managed infrastructure",
      "Observability",
      "Automation",
      "Service management"
    ],
    outcomes: ["Better uptime", "Clearer operations", "Lower operational friction"],
    trust: "Operations are designed around monitoring, recovery, change control and accountable ownership."
  },
  {
    slug: "cybersecurity-trust",
    title: "Cybersecurity and Trust",
    eyebrow: "Trust by design",
    summary:
      "Security, privacy and governance practices built into products from the start, not added at the end.",
    capabilities: [
      "Security-by-design",
      "Identity and access",
      "Privacy controls",
      "Compliance readiness",
      "Vulnerability response",
      "Secure AI adoption"
    ],
    outcomes: ["Reduced risk", "Clearer governance", "Customer confidence"],
    trust: "Claims are status-labeled as implemented, in progress, planned or customer configurable."
  },
  {
    slug: "transformation",
    title: "Transformation and Consulting",
    eyebrow: "People, process, platform",
    summary:
      "Technology strategy and delivery support that aligns teams, processes and digital platforms.",
    capabilities: [
      "Digital strategy",
      "Operating model design",
      "Program delivery",
      "Process improvement",
      "Adoption planning",
      "Continuous improvement"
    ],
    outcomes: ["Clearer priorities", "Aligned teams", "Sustainable adoption"],
    trust: "Transformation work is framed around measurable outcomes and honest implementation readiness."
  }
];

export const industries = [
  {
    slug: "education",
    title: "Education",
    summary:
      "Connected admissions, learning administration, communication and insight for institutions.",
    challenges: ["Disconnected student data", "Manual administration", "Parent communication gaps"],
    products: ["MIRAI Campus", "MIRAI CRM"]
  },
  {
    slug: "growing-enterprises",
    title: "Growing Enterprises",
    summary:
      "Practical platforms that help growing organizations standardize work without slowing momentum.",
    challenges: ["Manual operations", "Scaling systems", "Limited reporting"],
    products: ["MIRAI Projects", "MIRAI HRMS", "MIRAI CRM"]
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
    products: ["MIRAI Projects", "MIRAI CRM"]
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
