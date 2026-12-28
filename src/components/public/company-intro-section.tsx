import Link from "next/link";
import { Globe2, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getButtonClassName } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { ProjectBrief } from "./home/project-brief";

export function CompanyIntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-brand-midnight text-brand-white scroll-mt-16 py-16 lg:py-22"
    >
      <Container className="grid gap-8 px-[5.5%] md:grid-cols-[2fr_3fr] md:gap-[6%] lg:px-8">
        <div>
          <h2
            id="about-heading"
            className="text-3xl font-semibold tracking-[-.045em] md:text-[2.65rem]"
          >
            Meet {siteConfig.founder.name}
          </h2>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-300">
            <Globe2 size={17} aria-hidden="true" />
            Pakistan · Working worldwide
          </p>
        </div>
        <div>
          <p className="text-xl leading-relaxed tracking-tight text-slate-100">
            I’m {siteConfig.founder.name}, the founder and developer behind DataVerse
            Technologies. I work with business owners to turn the way they handle
            inquiries, bookings, and orders into software their teams can use.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            You’ll work with me directly. We’ll walk through each prototype together so
            you can see exactly what changes for your customers and your team.
          </p>
          <div className="mt-6 flex gap-6 text-sky-300">
            <Link href="/founder" className="hover:underline">
              About Umair
            </Link>
            <Link href="/about" className="hover:underline">
              Why DataVerse
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HomepageContact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-brand-midnight text-brand-white scroll-mt-20 bg-[radial-gradient(ellipse_55%_95%_at_bottom,#142d56,transparent)] px-5 py-20 text-center lg:py-28"
    >
      <h2
        id="contact-heading"
        className="text-4xl font-semibold tracking-[-.05em] text-balance lg:text-6xl"
      >
        What would you like to build?
      </h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ProjectBrief />
        <a
          className={getButtonClassName({
            size: "lg",
            variant: "outline",
            className: "rounded-xl px-4 text-sm lg:text-base",
          })}
          href={"mailto:" + siteConfig.provisionalContact.email}
        >
          <Mail size={17} aria-hidden="true" />
          Email us
        </a>
      </div>
    </section>
  );
}
