// Retain approved public work until the owner activates the published database catalog.
export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  features: readonly string[];
  technologies: readonly string[];
  status: string;
  featured: boolean;
  image?: string;
  alt?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "cvifypro",
    title: "CVifyPro",
    category: "AI career platform",
    status: "Founder product",
    featured: true,
    image: "cvify",
    alt: "CVifyPro resume and application dashboard",
    summary:
      "Job seekers can tailor a resume to a role and keep their application materials together.",
    features: [
      "Resume builder and layout selection",
      "Job description matching and resume analysis",
      "Cover letters and public portfolios",
    ],
    technologies: ["React", "Redux Toolkit", "Recharts", "Next.js"],
  },
  {
    slug: "edu-liaquatabad",
    title: "Edu Liaquatabad",
    category: "Education management",
    status: "Portfolio project",
    featured: true,
    summary:
      "School staff can manage attendance, student records and exams from role-specific dashboards.",
    features: [
      "Separate access for teachers, students and parents",
      "Student verification and attendance records",
      "Exam management and school directory",
    ],
    technologies: ["React", "Redux Toolkit", "Recharts", "Next.js"],
  },
  {
    slug: "lifesync-hub",
    title: "LifeSync Hub",
    category: "Personal productivity",
    status: "Personal project",
    featured: true,
    image: "lifesync",
    alt: "LifeSync home screen introducing finance and planning features",
    summary:
      "One workspace brings expenses, notes and daily plans together so users can review their day at a glance.",
    features: [
      "Expense tracking and summaries",
      "Daily task planning and notes",
      "Shopping lists and habit tracking",
    ],
    technologies: ["React", "React Router", "Tailwind CSS", "Recharts"],
  },
  {
    slug: "nikhaar",
    title: "Nikhaar",
    category: "Beauty business website",
    status: "Portfolio project",
    featured: true,
    image: "nikhaar",
    alt: "Nikhaar beauty website with service categories and makeup photography",
    summary:
      "Visitors can browse beauty services and compare treatment options before contacting the salon.",
    features: [
      "Responsive service catalog",
      "Image carousel and service photography",
      "Salon information and contact links",
    ],
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
  },
];
export function featuredProjects(records: readonly Project[]) {
  return records.filter((project) => project.featured).slice(0, 4);
}
