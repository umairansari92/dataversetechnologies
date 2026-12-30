import { BusinessDemos } from "@/components/public/demos/business-demos";
import { buildPageMetadata } from "@/lib/seo";
import styles from "@/components/public/demos/demos.module.css";

export const metadata = buildPageMetadata({
  title: "Interactive Demos",
  description:
    "Try interactive examples of DataVerse web applications, AI automation, chatbot development and SaaS development using sample data.",
  path: "/interactive-demos",
  noIndex: process.env.VERCEL_ENV === "preview",
});

function SignalLines() {
  return (
    <svg className={styles.traces} viewBox="0 0 400 220" aria-hidden="true" fill="none">
      <path d="M0 20H105L161 76H274 M0 74H95L122 101H338 M0 124H58L85 151H159L186 124H255 M0 193H132L162 163H223L239 147H297" />
      <path className={styles.pulse} d="M0 74H95L122 101H338" pathLength="100" />
      <circle cx="274" cy="76" r="3" />
      <circle cx="338" cy="101" r="4" />
      <circle cx="255" cy="124" r="3" />
      <circle cx="297" cy="147" r="3" />
    </svg>
  );
}

export default function InteractiveDemosPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <SignalLines />
        <SignalLines />
        <div className="frame enter relative">
          <p className="lens">Interactive demos</p>
          <h1 className="display">
            Try the software <span className="aurora">we build.</span>
          </h1>
          <p className="lead">
            Explore a sales dashboard, route an inquiry, chat with an assistant or
            manage a subscription.
          </p>
        </div>
      </header>
      <div className={"frame " + styles.container}>
        <BusinessDemos />
      </div>
    </div>
  );
}
