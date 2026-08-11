import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "DevCenterPoint — Digital Products, Software & Intelligent Systems",
  description:
    "DevCenterPoint designs and engineers software products, SaaS platforms, AI-powered systems, and digital experiences built for real-world complexity. From architecture to deployment.",
  keywords: [
    "software development",
    "SaaS platform development",
    "AI systems",
    "healthcare technology",
    "e-commerce solutions",
    "ERP development",
    "CRM platform",
    "digital product company",
    "DevCenterPoint",
  ],
  authors: [{ name: "DevCenterPoint" }],
  creator: "DevCenterPoint",
  publisher: "DevCenterPoint",
  metadataBase: new URL("https://devcenterpoint.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devcenterpoint.com",
    siteName: "DevCenterPoint",
    title: "DevCenterPoint — Digital Products, Software & Intelligent Systems",
    description:
      "We design and engineer software products that operate at scale — from SaaS platforms and AI systems to commerce infrastructure and healthcare technology.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DevCenterPoint — Digital Product Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@devcenterpoint",
    creator: "@devcenterpoint",
    title: "DevCenterPoint — Digital Products, Software & Intelligent Systems",
    description: "We design and engineer software products that operate at scale.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable}`}
      suppressHydrationWarning
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <body>
        {/* No-flash theme init: runs before paint via inline script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('dcp-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
