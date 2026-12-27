/**
 * Centralized brand, navigation, service, and provisional contact configuration
 * for DataVerse Technologies.
 *
 * No secrets belong in this file.
 * Provisional contact values retained from `legacy/` must be verified by the owner
 * before final production launch (tracked under PEN-005).
 */

export interface NavigationLink {
  label: string;
  href: string;
}

export type ServiceSlug =
  | "website-development"
  | "custom-web-applications"
  | "ai-chatbots-agents"
  | "ai-integration"
  | "business-automation"
  | "business-management-software";

export interface CoreService {
  id: string;
  slug: ServiceSlug;
  divisionId: ServiceDivisionId;
  number: string;
  title: string;
  summary: string;
  businessOutcomes: readonly string[];
}

export type ServiceDivisionId =
  "web-development" | "ai-solutions" | "business-automation";

export interface ServiceDivision {
  id: ServiceDivisionId;
  number: string;
  title: string;
  tagline: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (vercelProductionHost ? `https://${vercelProductionHost}` : undefined);

function resolveConfiguredSiteUrl(): string | undefined {
  if (!configuredSiteUrl) {
    return undefined;
  }

  try {
    const parsedUrl = new URL(configuredSiteUrl);
    if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
      return parsedUrl.origin;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export const siteConfig = {
  name: "DataVerse Technologies",
  slogan: "Innovate. Automate. Accelerate.",
  positioning: "Web Development | AI Solutions | Business Automation",
  eyebrow: "Web Development · AI Solutions · Business Automation",
  heroHeadline: "We Build Digital Solutions That Move Businesses Forward.",
  heroSupportingText:
    "We turn business challenges into practical digital products, intelligent AI solutions and automated workflows.",
  coreMessage:
    "We don't just build digital products. We solve business problems through technology.",
  description:
    "Founder-led digital solutions company delivering web development, AI solutions, and business automation for organizations in Pakistan and worldwide.",
  configuredUrl: resolveConfiguredSiteUrl(),
  founder: {
    name: "Umair",
    location: "Pakistan (Serving Clients Worldwide)",
  },
  /**
   * Provisional contact details retained from the legacy portfolio.
   * Verify official company details before production launch (PEN-005).
   */
  provisionalContact: {
    email: "dataversetechnologies6@gmail.com",
    whatsAppUrl: "https://api.whatsapp.com/send?phone=923138624722",
    phoneDisplay: "+92 313 8624722",
    linkedInUrl: "https://www.linkedin.com/in/umair-ansari-a55251b2/",
    gitHubUrl: "https://github.com/umairansari92",
    isVerifiedForProduction: false,
  },
} as const;

export const primaryNavigationLinks: readonly NavigationLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/insights" },
] as const;

export const serviceDivisions: readonly ServiceDivision[] = [
  {
    id: "web-development",
    number: "01",
    title: "Web Development",
    tagline: "Fast, credible digital platforms built to convert and scale.",
    description:
      "Modern business websites and custom web applications engineered for clarity, reliability, performance, and organic search visibility.",
  },
  {
    id: "ai-solutions",
    number: "02",
    title: "AI Solutions",
    tagline: "Practical AI applied to real customer and operational workflows.",
    description:
      "Intelligent assistants and system integrations that handle enquiries, automate repetitive support, and connect AI into existing tools.",
  },
  {
    id: "business-automation",
    number: "03",
    title: "Business Automation",
    tagline: "Streamlined operations that save time and reduce manual errors.",
    description:
      "Automated workflows and tailored internal management software that bring visibility and consistency to day-to-day business processes.",
  },
] as const;

export const coreServices: readonly CoreService[] = [
  {
    id: "website-development-modernization",
    slug: "website-development",
    divisionId: "web-development",
    number: "01",
    title: "Website Development & Modernization",
    summary:
      "Replace outdated, slow, or underperforming sites with clean, responsive business websites engineered for international credibility and search readiness.",
    businessOutcomes: [
      "Professional corporate positioning",
      "Responsive mobile-first experience",
      "Performance & SEO modernization",
    ],
  },
  {
    id: "custom-web-applications",
    slug: "custom-web-applications",
    divisionId: "web-development",
    number: "02",
    title: "Custom Web Applications",
    summary:
      "Tailored web platforms, SaaS products, and client or employee portals built around your exact operational requirements and security boundaries.",
    businessOutcomes: [
      "Business-specific web platforms",
      "Client & employee self-service portals",
      "Maintainable full-stack architecture",
    ],
  },
  {
    id: "ai-chatbots-ai-agents",
    slug: "ai-chatbots-agents",
    divisionId: "ai-solutions",
    number: "03",
    title: "AI Chatbots & AI Agents",
    summary:
      "Conversational assistants that answer customer questions, qualify leads, and automate enquiry handling around the clock using your business context.",
    businessOutcomes: [
      "24/7 customer enquiry handling",
      "Structured lead qualification",
      "Business-specific AI assistants",
    ],
  },
  {
    id: "ai-integration-system-integration",
    slug: "ai-integration",
    divisionId: "ai-solutions",
    number: "04",
    title: "AI Integration & System Integration",
    summary:
      "Connect AI capabilities, APIs, and third-party services directly into your existing websites, software, and operational workflows without disrupting teams.",
    businessOutcomes: [
      "AI features inside existing platforms",
      "Reliable API & tool connections",
      "Unified operational workflows",
    ],
  },
  {
    id: "business-process-automation",
    slug: "business-automation",
    divisionId: "business-automation",
    number: "05",
    title: "Business Process Automation",
    summary:
      "Eliminate repetitive manual handoffs by automating customer enquiries, lead routing, notifications, and recurring back-office tasks.",
    businessOutcomes: [
      "Faster enquiry-to-response workflows",
      "Reduced manual data entry & errors",
      "Repeatable operational processes",
    ],
  },
  {
    id: "custom-business-management-software",
    slug: "business-management-software",
    divisionId: "business-automation",
    number: "06",
    title: "Custom Business Management Software",
    summary:
      "Purpose-built internal software including CRM systems, management dashboards, booking platforms, school management, HR, and tracking tools.",
    businessOutcomes: [
      "CRM & pipeline management",
      "School, HR & booking systems",
      "Operational dashboards built in",
    ],
  },
] as const;

export const industriesServed: readonly IndustryItem[] = [
  {
    id: "smbs",
    title: "Small & Medium Businesses",
    description:
      "Modernizing online presence, streamlining enquiries, and replacing fragile spreadsheets with practical systems.",
  },
  {
    id: "startups",
    title: "Startups & Entrepreneurs",
    description:
      "Turning validated ideas into clean, scalable web platforms and focused digital MVPs ready for real users.",
  },
  {
    id: "education",
    title: "Educational Institutions",
    description:
      "Web platforms, enquiry automation, and tailored management software for schools, academies, and training centers.",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Businesses",
    description:
      "High-clarity storefronts, automated customer support assistants, and integrated order or lead workflows.",
  },
  {
    id: "professional-services",
    title: "Professional & Service Businesses",
    description:
      "Credible service websites, booking and reservation systems, and structured lead management pipelines.",
  },
  {
    id: "international-and-agencies",
    title: "International Companies & Agencies",
    description:
      "Remote contract delivery and dependable technical partnership across web, AI, and automation engagements.",
  },
] as const;

export const developmentProcessSteps: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Discovery & Requirements",
    description:
      "We start by understanding your business goals, operational bottlenecks, and audience before recommending any technology.",
  },
  {
    stepNumber: "02",
    title: "Planning & Solution Design",
    description:
      "You receive a practical solution plan defining deliverables, security boundaries, SEO structure, and realistic milestones.",
  },
  {
    stepNumber: "03",
    title: "Development & Integration",
    description:
      "Solutions are built in clean, maintainable increments with strict typing, validation, accessibility, and regular progress reviews.",
  },
  {
    stepNumber: "04",
    title: "Testing, Deployment & Ongoing Support",
    description:
      "We deploy after verification checks, provide clear handover documentation, and support ongoing maintenance or enhancements.",
  },
] as const;

export const companyValuePillars = [
  {
    title: "Business-First Thinking",
    description:
      "Technology is selected to solve a concrete business problem — never added simply to follow a trend.",
  },
  {
    title: "Direct Founder-Led Accountability",
    description:
      "Work directly with Umair on discovery, architecture, and delivery — with collaborative specialists brought in when project scope calls for it.",
  },
  {
    title: "Security, SEO & Maintainability",
    description:
      "Every platform is engineered with clean code, server-side security boundaries, fast performance, and long-term maintainability.",
  },
] as const;
