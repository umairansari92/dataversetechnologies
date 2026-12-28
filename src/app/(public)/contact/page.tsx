import { buildPageMetadata } from "@/lib/seo";
import { ContactSection } from "@/components/public/contact-cta-section";
import { FAQ } from "@/components/public/faq";

export const metadata = buildPageMetadata({
  title: "Contact & Project Inquiries",
  description:
    "Start a conversation with DataVerse Technologies about web development, AI solutions, or business process automation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactSection page />
      <FAQ />
    </>
  );
}
