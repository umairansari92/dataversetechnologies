export const sectors = [
  {
    id: "education",
    title: "Education",
    description:
      "Manage admissions, attendance and parent updates from one school portal.",
    service: "business-management-software",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    description:
      "Give reception a shared schedule and let patients request appointments online.",
    service: "custom-web-applications",
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    description:
      "Connect your storefront to stock records and send order updates automatically.",
    service: "business-automation",
  },
  {
    id: "professional-services",
    title: "Professional Services",
    description:
      "Collect quote requests and give clients a secure place to approve work.",
    service: "website-development",
  },
  {
    id: "startups",
    title: "Startups",
    description:
      "Test a product with a focused first release, then add subscriptions and team accounts.",
    service: "custom-web-applications",
  },
  {
    id: "international-and-agencies",
    title: "Digital Agencies",
    description:
      "Get development support for client websites and integrations under your own brand.",
    service: "ai-integration",
  },
] as const;

export const solutionLinks = sectors.map(({ title, id }) => ({
  label: title,
  href: "/industries#" + id,
}));
