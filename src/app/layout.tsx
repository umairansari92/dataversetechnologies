import { cookies } from "next/headers";
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteConfig.configuredUrl
    ? { metadataBase: new URL(siteConfig.configuredUrl) }
    : {}),
  title: {
    default: `${siteConfig.name} | ${siteConfig.positioning}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  ...(siteConfig.configuredUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.slogan}`,
    description: siteConfig.description,
    ...(siteConfig.configuredUrl ? { url: siteConfig.configuredUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.slogan}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const preference = (await cookies()).get("dv-theme")?.value;
  const theme = preference === "sage" ? "sage" : "charcoal";
  return (
    <html
      lang="en"
      data-theme={theme}
      data-theme-effect="dissolve"
      className={`${manrope.variable} ${inter.variable}`}
    >
      <body className="bg-background text-foreground font-sans antialiased">
        <a
          href="#main-content"
          className="bg-brand-blue text-background focus-visible:ring-brand-sky sr-only rounded-md px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:ring-2 focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
