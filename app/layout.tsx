import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#06090f",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Santhoshkumar A | Senior Full-Stack Software Engineer",
  description:
    "Senior Full-Stack Software Engineer with 5 years of experience architecting high-throughput Node.js, TypeScript, GraphQL, Kafka, and React/Next.js systems.",
  keywords: [
    "Santhoshkumar A",
    "Senior Full-Stack Software Engineer",
    "Node.js",
    "TypeScript",
    "GraphQL",
    "Next.js",
    "React",
    "PostgreSQL",
    "Redis",
    "Apache Kafka",
    "System Design",
    "Bengaluru",
  ],
  authors: [{ name: "Santhoshkumar A" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Santhoshkumar A — Senior Full-Stack Software Engineer",
    description:
      "Building high-throughput backend systems & scalable web applications. 40% reduction in GraphQL over-fetching, 30% faster PostgreSQL latency, 50% less frontend dev effort.",
    siteName: "Santhoshkumar A Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santhoshkumar A | Senior Full-Stack Software Engineer",
    description:
      "5 years architecting Node.js, TypeScript, GraphQL, Kafka & React/Next.js systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#06090f] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
