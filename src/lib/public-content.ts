import type { ServiceDivisionId, ServiceSlug } from "@/lib/site-config";

/**
 * Structured public content layer for DataVerse Technologies.
 * Kept separate from page components so future MongoDB/CMS integration
 * can replace these readers without rewriting UI pages.
 *
 * Strict honesty rule: zero fabricated projects, articles, client logos,
 * testimonials, awards, or unverified metrics.
 */

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  divisionId: ServiceDivisionId;
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  businessProblems: readonly string[];
  solutionsAndCapabilities: readonly string[];
  useCases: readonly string[];
  deliverablesAndScope: readonly string[];
  suitableCustomers: readonly string[];
  deliveryApproach: readonly string[];
  faqs: readonly ServiceFaq[];
}

export interface PortfolioCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  industry: string;
  summary: string;
  technologies: readonly string[];
  liveUrl?: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
}

export interface IndustryDetail {
  id: string;
  title: string;
  summary: string;
  commonChallenges: readonly string[];
  relevantSolutions: readonly string[];
}

export interface ProcessPhaseDetail {
  stepNumber: string;
  title: string;
  summary: string;
  clientCollaboration: string;
  keyOutputs: readonly string[];
}

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "website-development": {
    slug: "website-development",
    divisionId: "web-development",
    title: "Website Development & Modernization",
    seoTitle: "Website Development & Modernization",
    seoDescription:
      "Modern, responsive business websites and website redesigns engineered for clarity, speed, accessibility, and search visibility.",
    intro:
      "Your website is often the first place international clients evaluate your credibility. We build new business websites and modernize outdated sites into fast, structured, search-ready digital platforms.",
    businessProblems: [
      "Outdated or template-looking websites that undermine trust with serious buyers.",
      "Slow page loads, bloated third-party scripts, and poor mobile usability.",
      "Unclear service messaging that fails to guide visitors toward a concrete enquiry.",
      "Weak technical SEO foundations (missing metadata, poor heading structure, unindexed pages).",
    ],
    solutionsAndCapabilities: [
      "Corporate and service-business websites built with Next.js App Router and TypeScript.",
      "Full redesign and structural modernization of legacy HTML/CSS or slow CMS sites.",
      "Clean, responsive layouts tailored for desktop, tablet, and mobile screens.",
      "Technical SEO structure, semantic HTML, optimized assets, and WCAG 2.2 AA focus.",
    ],
    useCases: [
      "Replacing an outdated portfolio or brochure site with a credible company website.",
      "Launching an international-facing website for a growing service business.",
      "Modernizing navigation, service architecture, and enquiry conversion paths.",
    ],
    deliverablesAndScope: [
      "Information architecture and responsive page layouts",
      "Reusable component system and brand design tokens",
      "Technical SEO setup (metadata, canonicals, sitemap, robots, structured data)",
      "Deployment configuration and launch verification checklist",
    ],
    suitableCustomers: [
      "Small and medium-sized businesses",
      "Professional and service-based firms",
      "Startups preparing for customer outreach",
      "Organizations outgrowing legacy static sites",
    ],
    deliveryApproach: [
      "Audit existing content and clarify positioning before designing layouts.",
      "Build server-rendered pages by default for fast initial load and crawlability.",
      "Verify responsiveness, keyboard accessibility, and clean builds before launch.",
    ],
    faqs: [
      {
        question:
          "Can you modernize our existing website without losing important content?",
        answer:
          "Yes. We audit existing pages, preserve verified brand assets and useful copy, and restructure navigation and URLs cleanly.",
      },
      {
        question: "Do you build responsive mobile and tablet layouts?",
        answer:
          "Yes. Every website is designed and verified across mobile, tablet, and desktop viewports with zero horizontal overflow.",
      },
      {
        question: "Will the website be ready for search engines?",
        answer:
          "We implement technical SEO fundamentals, unique metadata, semantic headings, clean URLs, XML sitemaps, and fast rendering, using only accurate content.",
      },
    ],
  },
  "custom-web-applications": {
    slug: "custom-web-applications",
    divisionId: "web-development",
    title: "Custom Web Applications",
    seoTitle: "Custom Web Applications & Portals",
    seoDescription:
      "Bespoke business web applications, SaaS platforms, and client or employee portals built with strict TypeScript and server-side security.",
    intro:
      "When off-the-shelf tools force your team into awkward workarounds, a custom web application lets you model your exact workflows, roles, and data securely in the browser.",
    businessProblems: [
      "Disconnected spreadsheets and manual email threads managing core operations.",
      "Off-the-shelf SaaS tools that charge per seat while missing key workflow rules.",
      "Lack of dedicated client or employee portals for status tracking and document sharing.",
    ],
    solutionsAndCapabilities: [
      "Custom business web applications and SaaS MVPs built on Next.js and TypeScript.",
      "Client portals and internal employee portals with role-based access control.",
      "Independent client-side UX validation paired with strict server-side validation.",
      "Structured API boundaries and modular database architecture.",
    ],
    useCases: [
      "Client portals for submitting requests, viewing progress, and accessing records.",
      "Internal operations portals replacing multi-sheet Excel workflows.",
      "Focused SaaS platforms built around a clear, validated product scope.",
    ],
    deliverablesAndScope: [
      "System architecture, data modeling, and role/permission matrix",
      "Responsive application UI with loading, empty, and error states",
      "Server-side Route Handlers, validation schemas, and auth boundaries",
      "Documentation and verification test coverage for critical flows",
    ],
    suitableCustomers: [
      "Startups and entrepreneurs launching web products",
      "Growing SMBs needing tailored internal or client portals",
      "Agencies seeking a reliable full-stack build partner",
    ],
    deliveryApproach: [
      "Define user roles, trust boundaries, and core workflows before writing application code.",
      "Enforce authentication, authorization, and input validation strictly on the server.",
      "Deliver in testable milestones so you can review working software early.",
    ],
    faqs: [
      {
        question: "How do you keep custom web applications secure?",
        answer:
          "We design around server-side authorization, strict input validation, HTTP-only session cookies, and least-privilege data access.",
      },
      {
        question: "Can a custom web application start small and expand later?",
        answer:
          "Yes. We organize modules cleanly by domain so new features and roles can be added without rewriting the foundation.",
      },
    ],
  },
  "ai-chatbots-agents": {
    slug: "ai-chatbots-agents",
    divisionId: "ai-solutions",
    title: "AI Chatbots & AI Agents",
    seoTitle: "AI Chatbots & Business AI Agents",
    seoDescription:
      "Practical customer support assistants, website AI assistants, and lead-generation chatbots tailored to your business context.",
    intro:
      "Visitors expect quick, accurate answers even outside office hours. We build focused AI chatbots and business-specific AI agents that handle enquiries, qualify leads, and escalate cleanly to your team.",
    businessProblems: [
      "Slow response times causing prospective international clients to leave.",
      "Support teams repeatedly answering the same service, pricing, or policy questions.",
      "Unstructured website enquiries arriving without budget, timeline, or context.",
    ],
    solutionsAndCapabilities: [
      "Website AI assistants grounded in your approved business services and FAQs.",
      "Lead-generation and enquiry-qualification chatbots with structured handoff.",
      "Customer support assistants with clear fallback to human contact channels.",
      "Controlled prompt boundaries and input/output validation.",
    ],
    useCases: [
      "24/7 website assistant answering service questions and capturing project briefs.",
      "E-commerce or service-business support assistant guiding visitors to the right page.",
      "Internal knowledge assistant helping staff retrieve documented procedures.",
    ],
    deliverablesAndScope: [
      "Conversation flow design and approved knowledge-source structuring",
      "Website chat interface integrated cleanly with your brand design",
      "Lead-capture handoff and fallback escalation rules",
      "Testing against off-topic prompts, edge cases, and mobile usability",
    ],
    suitableCustomers: [
      "Service businesses serving international time zones",
      "E-commerce stores handling high volumes of pre-sale questions",
      "Educational institutions managing admissions and course enquiries",
    ],
    deliveryApproach: [
      "Start from your real FAQs, service scope, and escalation rules, never generic hype.",
      "Keep responses grounded in approved information with transparent human handoff.",
      "Monitor performance impact so chat widgets never slow down initial page load.",
    ],
    faqs: [
      {
        question: "Will the chatbot make up answers about our pricing or policies?",
        answer:
          "We design assistants around approved business context and clear fallback rules so uncertain requests route directly to your team.",
      },
      {
        question: "Can it work alongside our existing contact workflow?",
        answer:
          "Yes. Qualified enquiries can be structured and routed into your email or CRM workflow.",
      },
    ],
  },
  "ai-integration": {
    slug: "ai-integration",
    divisionId: "ai-solutions",
    title: "AI Integration & System Integration",
    seoTitle: "AI Integration & System Integration",
    seoDescription:
      "Integrate AI features, third-party APIs, and connected workflows directly into your existing website and business systems.",
    intro:
      "You do not always need to replace existing software to benefit from AI or automation. We integrate AI capabilities and external APIs into the websites and systems your team already uses.",
    businessProblems: [
      "Isolated tools that require manual copy-pasting between website, email, and CRM.",
      "Existing websites or portals lacking intelligent search, drafting, or classification features.",
      "Fragile third-party scripts hurting site performance or leaking unvalidated data.",
    ],
    solutionsAndCapabilities: [
      "Adding AI-powered features (summarization, routing, classification, drafting) into existing apps.",
      "Connecting business systems through reliable server-side API integrations.",
      "Strict response validation, timeouts, and fail-safe error handling for external APIs.",
      "Keeping API keys and integration secrets strictly server-side.",
    ],
    useCases: [
      "Enriching and routing incoming contact inquiries before they reach your inbox.",
      "Connecting a website frontend to an external CRM, booking tool, or notification service.",
      "Integrating AI-assisted workflows into an existing internal portal.",
    ],
    deliverablesAndScope: [
      "Integration architecture and API contract mapping",
      "Server-side integration wrappers with schema validation and timeouts",
      "Error-handling and fallback behavior when external services are unavailable",
      "Documentation of environment variables and operational limits",
    ],
    suitableCustomers: [
      "Businesses with an established website or web app needing AI/API capabilities",
      "Operations teams connecting multiple cloud tools",
      "Agencies needing reliable backend integration engineering",
    ],
    deliveryApproach: [
      "Audit existing APIs, rate limits, and data formats first.",
      "Treat every third-party response as untrusted until validated on the server.",
      "Keep integrations modular so providers can be swapped without UI rewrites.",
    ],
    faqs: [
      {
        question:
          "Do we need to rebuild our entire platform to add AI or API integrations?",
        answer:
          "Not necessarily. Where your existing system exposes clean APIs or webhooks, we can integrate incrementally.",
      },
      {
        question: "How are third-party API keys protected?",
        answer:
          "All provider keys remain strictly in server-side environment variables and are never exposed in client-side code.",
      },
    ],
  },
  "business-automation": {
    slug: "business-automation",
    divisionId: "business-automation",
    title: "Business Process Automation",
    seoTitle: "Business Process Automation & Workflows",
    seoDescription:
      "Automate repetitive tasks, customer enquiry handling, and lead management workflows to save time and reduce manual errors.",
    intro:
      "Manual handoffs slow down response times and create avoidable mistakes. We design practical business process automation that keeps enquiries, leads, and routine operations moving reliably.",
    businessProblems: [
      "Leads sitting unanswered because notifications or follow-ups depend on manual checks.",
      "Staff spending hours on repetitive data entry, status updates, or formatting tasks.",
      "Inconsistent onboarding and operational checklists across projects or clients.",
    ],
    solutionsAndCapabilities: [
      "Automated enquiry capture, validation, routing, and instant acknowledgement.",
      "Structured lead management pipelines with status tracking and follow-up reminders.",
      "Automated operational notifications, summaries, and recurring workflow triggers.",
      "Auditability so teams can see what ran and handle exceptions cleanly.",
    ],
    useCases: [
      "Automating website quote requests into a tracked CRM pipeline.",
      "Routing student or client applications to the right staff member automatically.",
      "Eliminating repetitive spreadsheet updates between sales and delivery.",
    ],
    deliverablesAndScope: [
      "Workflow mapping identifying bottlenecks and manual handoffs",
      "Automated workflow implementation with validation and failure alerts",
      "Admin visibility into workflow status and exception handling",
      "Clear operational documentation for your team",
    ],
    suitableCustomers: [
      "Small and medium businesses scaling beyond manual spreadsheets",
      "Service businesses handling recurring client enquiries",
      "Educational and administrative teams managing high-volume requests",
    ],
    deliveryApproach: [
      "Simplify and clarify the process first, never automate a broken workflow as-is.",
      "Build idempotent, validated steps with clear error logging.",
      "Test failure and edge cases before turning automation loose on live operations.",
    ],
    faqs: [
      {
        question: "What kind of business tasks are best suited for automation?",
        answer:
          "High-frequency, rule-based tasks such as enquiry routing, lead status updates, notifications, and structured data handoffs.",
      },
      {
        question: "What happens if an external step in a workflow fails?",
        answer:
          "We design explicit error handling and logging so failures are surfaced rather than silently dropped.",
      },
    ],
  },
  "business-management-software": {
    slug: "business-management-software",
    divisionId: "business-automation",
    title: "Custom Business Management Software",
    seoTitle: "Custom Business Management Software",
    seoDescription:
      "Tailored CRM systems, management dashboards, booking platforms, school management, HR, and business tracking software.",
    intro:
      "Every growing organization eventually hits the limits of generic spreadsheets and disconnected tools. We build custom business management software tailored to how your team actually operates.",
    businessProblems: [
      "Lack of visibility across leads, bookings, students, staff, or active projects.",
      "Scattered spreadsheets causing version conflicts and permission mistakes.",
      "Paying for bloated enterprise suites where your team uses only 10% of features.",
    ],
    solutionsAndCapabilities: [
      "Custom CRM systems with structured pipelines, notes, and follow-up tracking.",
      "Operational management dashboards built directly into your business software.",
      "Booking and reservation systems, school management systems, and HR/recruitment tools.",
      "Role-based permissions, audit logs, and secure data lifecycle management.",
    ],
    useCases: [
      "School or academy management portal for admissions, records, and staff workflows.",
      "Service-business CRM tracking enquiries from initial contact to proposal and delivery.",
      "Booking, scheduling, and internal resource-tracking applications.",
    ],
    deliverablesAndScope: [
      "Domain data model, user roles, and access-control specification",
      "Clean, responsive management interface and built-in operational dashboards",
      "Server-side business rules, validation, and activity logging",
      "Deployment, backup guidance, and team onboarding documentation",
    ],
    suitableCustomers: [
      "Educational institutions (schools, academies, training centers)",
      "Service businesses needing bespoke CRM or booking software",
      "SMBs consolidating operations into a single owned platform",
    ],
    deliveryApproach: [
      "Map real user roles and daily tasks before designing screens.",
      "Keep dashboards focused on actionable operational metrics inside the software.",
      "Protect sensitive business and customer records with strict server-side authorization.",
    ],
    faqs: [
      {
        question: "Do you offer standalone Data Analytics consulting?",
        answer:
          "No. Operational dashboards and reporting are built directly as part of custom business management software rather than as a separate standalone analytics service.",
      },
      {
        question: "Can we control what different staff members can view or edit?",
        answer:
          "Yes. Role-based access control is designed into the server layer so permissions are enforced consistently.",
      },
    ],
  },
};

export const publishedCaseStudies: readonly PortfolioCaseStudy[] = [];

export const industryDetails: readonly IndustryDetail[] = [
  {
    id: "startups",
    title: "Startups & Entrepreneurs",
    summary:
      "Turn validated product ideas into focused, maintainable web platforms without over-engineering or agency overhead.",
    commonChallenges: [
      "Shipping a credible, reliable v1 quickly without accumulating brittle technical debt.",
      "Balancing clean user experience with proper authentication and data security.",
      "Building an architecture that can evolve smoothly as real users adopt the product.",
    ],
    relevantSolutions: [
      "Custom Web Applications & SaaS MVPs",
      "Website Development & Modernization",
      "AI Integration & Workflow Automation",
    ],
  },
  {
    id: "smbs",
    title: "Small & Medium Businesses",
    summary:
      "Replace outdated websites and manual spreadsheets with modern digital presence and streamlined internal operations.",
    commonChallenges: [
      "Outdated websites that do not reflect the real quality of the business.",
      "Slow manual enquiry handling causing missed leads.",
      "Disconnected spreadsheets for customer tracking, bookings, or operations.",
    ],
    relevantSolutions: [
      "Website Development & Modernization",
      "Business Process Automation",
      "Custom Business Management Software",
    ],
  },
  {
    id: "education",
    title: "Education & Educational Institutions",
    summary:
      "Support schools, academies, and training institutions with clear web platforms, automated admissions enquiries, and tailored management software.",
    commonChallenges: [
      "High seasonal volume of repetitive admissions and course enquiries.",
      "Manual student, attendance, or administrative record tracking.",
      "Outdated institutional websites that are hard to navigate on mobile devices.",
    ],
    relevantSolutions: [
      "Custom Business Management Software (School Systems)",
      "AI Chatbots & Automated Enquiry Handling",
      "Website Development & Modernization",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Businesses",
    summary:
      "Improve customer responsiveness and operational consistency across storefronts, support assistants, and backend workflows.",
    commonChallenges: [
      "Repetitive pre-sale and order-status customer questions.",
      "Manual handoffs between web enquiries, inventory, and support tools.",
      "Slow mobile storefronts affecting customer trust.",
    ],
    relevantSolutions: [
      "AI Chatbots & Support Assistants",
      "AI Integration & System Integration",
      "Website Modernization & Performance Optimization",
    ],
  },
  {
    id: "professional-services",
    title: "Professional & Service Businesses",
    summary:
      "Present a credible international brand, streamline client bookings, and manage enquiries in a structured pipeline.",
    commonChallenges: [
      "Generic websites that fail to communicate expertise and outcomes.",
      "Back-and-forth scheduling and unorganized client intake.",
      "Lack of structured follow-up on incoming project enquiries.",
    ],
    relevantSolutions: [
      "Website Development & Modernization",
      "Booking & CRM Management Software",
      "Business Process Automation",
    ],
  },
  {
    id: "international-and-agencies",
    title: "Agencies & Technology Partners",
    summary:
      "Dependable remote engineering capacity for agencies and international teams needing clean Next.js, AI, or automation delivery.",
    commonChallenges: [
      "Overflow project deadlines requiring disciplined TypeScript and Next.js execution.",
      "Integrating AI or automation features into existing client builds safely.",
      "Maintaining strict code quality, security standards, and documentation.",
    ],
    relevantSolutions: [
      "Custom Web Applications",
      "AI Integration & System Integration",
      "Contract Full-Stack Delivery",
    ],
  },
];

export const processPhases: readonly ProcessPhaseDetail[] = [
  {
    stepNumber: "01",
    title: "Discovery",
    summary:
      "Show us how a customer places an order or makes a booking today. We’ll identify where time is lost and who needs a better way to work.",
    clientCollaboration: "You confirm the problem and the outcome that matters most.",
    keyOutputs: ["A map of the current workflow", "User roles and existing tools"],
  },
  {
    stepNumber: "02",
    title: "Planning",
    summary:
      "We agree on the first release, the tools it needs to connect to and what can wait.",
    clientCollaboration:
      "You review the scope, cost and milestones before development.",
    keyOutputs: [
      "Project scope and acceptance criteria",
      "Architecture and access requirements",
    ],
  },
  {
    stepNumber: "03",
    title: "Design",
    summary:
      "Try the key screens on desktop and mobile while changes are easy to make.",
    clientCollaboration: "Confirm the wording, navigation and main customer journey.",
    keyOutputs: ["Screen designs", "A walkthrough of priority tasks"],
  },
  {
    stepNumber: "04",
    title: "Development",
    summary:
      "We build each approved feature, connect it to your systems and share a working version for review.",
    clientCollaboration:
      "Use the private preview to test a real task from start to finish.",
    keyOutputs: [
      "Responsive interface and working prototype",
      "Connected features and input validation",
    ],
  },
  {
    stepNumber: "05",
    title: "Testing",
    summary:
      "We test common tasks and exceptions, including failed payments or missed appointments when relevant. We also check security, speed and accessibility.",
    clientCollaboration:
      "You try the release candidate and flag anything that still feels unclear.",
    keyOutputs: [
      "Cross-device and keyboard checks",
      "Build, security and search checks",
    ],
  },
  {
    stepNumber: "06",
    title: "Launch",
    summary:
      "After approval, we publish the release and check the live customer journey.",
    clientCollaboration: "Choose a release window and confirm the go-live checklist.",
    keyOutputs: ["Release plan", "Live checks"],
  },
  {
    stepNumber: "07",
    title: "Support",
    summary:
      "We show your team how to manage the product and agree on updates and support.",
    clientCollaboration:
      "We walk through everyday updates and agree on any ongoing support.",
    keyOutputs: ["Launch verification", "Handover notes and maintenance options"],
  },
];
export const founderProfile = {
  name: "Umair",
  role: "Founder & Lead Developer",
  location: "Pakistan (Serving Clients Worldwide)",
  summary:
    "Umair founded DataVerse Technologies to help businesses solve practical operational and digital challenges, combining full-stack web development, AI solutions, and workflow automation.",
  focusAreas: [
    "Full-stack web development with modern React, Next.js, and TypeScript",
    "Practical AI chatbots, conversational agents, and system integrations",
    "Business process automation and custom management software",
    "Security-minded architecture and technical SEO foundations",
  ],
  workingModel: [
    "Direct founder involvement from discovery through technical delivery",
    "Remote, contract-based, and project-based engagements worldwide",
    "Team-based delivery with trusted specialists when project scope requires it",
    "Honest communication focused on practical business outcomes",
  ],
} as const;
