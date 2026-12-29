import type { Metadata } from "next";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "./globals.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://quickops.in").replace(/\/+$/, "");
const siteTitle = "QuickOps — Technology Consulting & Digital Engineering";
const siteDescription =
  "QuickOps brings strategy, design and engineering together to build dependable digital products.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | QuickOps",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "QuickOps",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/brand/quickops-logo.png",
        alt: "QuickOps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/brand/quickops-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "QuickOps",
  url: siteUrl,
  logo: `${siteUrl}/brand/quickops-logo.png`,
  description: siteDescription,
  email: "hello@quickops.in",
  telephone: "+91-76220-55040",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gandhinagar",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/quickops-india/",
    "https://www.instagram.com/quickopsindia/",
    "https://x.com/quickopsindia",
    "https://www.behance.net/quickops",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
