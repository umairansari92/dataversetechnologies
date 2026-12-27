/**
 * Centralized brand and site configuration for DataVerse Technologies.
 * Values here reflect approved positioning only — no hardcoded secrets.
 */
export const siteConfig = {
  name: "DataVerse Technologies",
  tagline: "Innovate. Automate. Accelerate.",
  positioning: "Web Development | AI Solutions | Business Automation",
  description:
    "We turn business challenges into practical digital products, intelligent AI solutions and automated workflows.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  founder: {
    name: "Umair",
  },
  divisions: [
    {
      id: "web-development",
      title: "Web Development",
      services: ["Website Development & Modernization", "Custom Web Applications"],
    },
    {
      id: "ai-solutions",
      title: "AI Solutions",
      services: ["AI Chatbots & AI Agents", "AI Integration & System Integration"],
    },
    {
      id: "business-automation",
      title: "Business Automation",
      services: ["Business Process Automation", "Custom Business Management Software"],
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
