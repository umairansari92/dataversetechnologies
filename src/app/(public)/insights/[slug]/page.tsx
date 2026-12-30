import { notFound } from "next/navigation";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { buildPageMetadata } from "@/lib/seo";
type GuidePageProps = { params: Promise<{ slug: string }> };
function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: GuidePageProps) {
  const guide = getGuide((await params).slug);
  return buildPageMetadata({
    title: guide.title,
    description: guide.intro,
    path: "/insights/" + guide.slug,
  });
}
export default async function GuidePage({ params }: GuidePageProps) {
  const guide = getGuide((await params).slug);
  return (
    <article className="frame band max-w-[47rem]">
      <Link className="jump mb-8" href="/insights">
        All guides
      </Link>
      <p className="lens">{guide.category}</p>
      <h1 className="heading">{guide.title}</h1>
      <p className="lead">{guide.intro}</p>
      {guide.sections.map(([title, copy]) => (
        <section key={title} className="mt-10">
          <h2 className="subheading">{title}</h2>
          <p className="text-detail mt-3 text-lg leading-relaxed">{copy}</p>
        </section>
      ))}
      <Link href="/contact" className="action primary mt-10">
        Discuss your project
      </Link>
    </article>
  );
}
