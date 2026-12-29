import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { site } from "@/content/site";
import "./globals.css";

const manrope = localFont({ src: "../fonts/manrope.woff2", variable: "--font-manrope", weight: "200 800" });
const anek = localFont({ src: "../fonts/anek-kannada.woff2", variable: "--font-anek", weight: "100 800", preload: false });

const title = "HappyDent Family Dental Care | Dental Clinic in Laggere, Bengaluru";
const description =
  "Family dental care in Laggere, Bengaluru with Dr. Vinutha. Friendly consultations and clear explanations, beside Laggere Arch on Laggere Main Road. Request an appointment on WhatsApp.";

export const metadata: Metadata = {
  ...(site.url && { metadataBase: new URL(site.url) }),
  title: { default: title, template: "%s | HappyDent, Laggere, Bengaluru" },
  description,
  keywords: [
    "Dental Clinic in Laggere", "Dentist in Laggere Bengaluru", "Family Dental Care in Bengaluru",
    "Dental Clinic near Rajeshwari Nagar", "Dentist near Laggere Main Road",
  ],
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: site.name },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#102A43" };

/**
 * Verified details only. Opening hours are left out until the clinic confirms them, and the
 * rating is left out because Google does not allow businesses to mark up reviews of themselves.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.name,
  alternateName: site.kannadaName,
  telephone: site.phone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: ["Laggere", "Rajeshwari Nagar", "Bengaluru"],
  hasMap: site.maps.listing,
  employee: { "@type": "Person", name: site.doctor.name, jobTitle: "Dentist" },
  ...(site.url && { url: site.url }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${manrope.variable} ${anek.variable} antialiased`}>
      <body>
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <a href="#main" className="fixed top-3 left-3 z-[90] -translate-y-24 rounded-full bg-white px-5 py-3 font-bold text-navy focus:translate-y-0">Skip to content</a>
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
