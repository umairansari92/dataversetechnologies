import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { InquiryForm } from "./home/inquiry-form";
import styles from "./sections.module.css";

export function ContactCtaSection({
  inline = false,
  description = "Bring one task your team repeats or one question customers keep asking. We’ll work out where to start.",
}: {
  inline?: boolean;
  description?: string;
}) {
  return (
    <section className={"band " + styles.finish} aria-labelledby="next-heading">
      <div className="frame">
        <p className="lens">Next step</p>
        <h2 id="next-heading" className="heading reveal">
          What would you like to make easier?
        </h2>
        <p className="lead">{description}</p>
        <div className="actions">
          <Link className="action primary" href={inline ? "#contact" : "/contact"}>
            Let’s talk <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className="jump ml-2" href="/interactive-demos">
            Try the demos <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function ContactSection({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  const { email, whatsAppUrl, phoneDisplay } = siteConfig.provisionalContact;
  return (
    <section id="contact" className="band" aria-labelledby="contact-heading">
      <div className="frame split">
        <div>
          <p className="lens">Contact</p>
          <Title id="contact-heading" className={page ? "display" : "heading"}>
            Tell us about your project.
          </Title>
          <p className="lead">
            Send us a short description of what you need, or contact us by email or
            WhatsApp.
          </p>
          <div className="mt-6 flex flex-col items-start">
            <a
              className="jump max-w-full text-left [overflow-wrap:anywhere]"
              href={"mailto:" + email}
            >
              <Mail className="shrink-0" aria-hidden="true" />
              {email}
            </a>
            <a
              className="jump"
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              WhatsApp · {phoneDisplay}
            </a>
          </div>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
