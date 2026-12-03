import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import { Providers } from "@/components/site/Providers";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic", // only ever used italic — don't ship the upright file
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Full stack developer building multi-tenant platforms, payment systems and AI products with Next.js, NestJS, Angular, Node.js, PostgreSQL and AWS.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "NestJS",
    "Angular",
    "React",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "Noida",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    siteName: `${profile.name} — Portfolio`,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

const personId = new URL("/#person", siteUrl).toString();

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl.toString(),
  mainEntity: {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl.toString(),
    image: new URL("/opengraph-image", siteUrl).toString(),
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Rajkiya Engineering College, Bijnor" },
    knowsAbout: ["Next.js", "NestJS", "Angular", "React", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "AWS"],
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.hackerrank],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrains.variable} ${instrument.variable}`}>
      <body className="grain min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          // Static, author-controlled object — safe to inline. `<` is escaped defensively.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
