import type { Metadata } from "next";
import { Inter } from "next/font/google";

import Analytics from "@/components/Analytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.mdbillinghouston.com";
const PHONE = "+1-832-660-6657";
const EMAIL = "contact@mdbillinghouston.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MD Billing Experts | Medical Billing Services in Houston, TX",
    template: "%s | MD Billing Experts",
  },
  description:
    "Houston medical billing and RCM for independent practices. 95% first-pass acceptance, 24–48 hour claim turnaround, 20+ years. Free Revenue Leakage Analysis.",
  keywords: [
    "medical billing Houston",
    "medical billing services Texas",
    "medical billing company Houston",
    "medical billing company Texas",
    "Houston medical billing",
    "Texas medical billing",
    "revenue cycle management Houston",
    "RCM Houston",
    "outsourced medical billing Houston",
    "medical coding Houston",
    "credentialing services Houston",
    "AR follow-up Houston",
    "denial management Texas",
    "eClinicalWorks billing",
    "Athenahealth billing services",
    "internal medicine billing Houston",
    "cardiology billing Houston",
    "pediatrics billing Houston",
    "Sugar Land medical billing",
    "Katy medical billing",
    "The Woodlands medical billing",
    "Pearland medical billing",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "MD Billing Experts",
    title: "MD Billing Experts | Medical Billing Services in Houston, TX",
    description:
      "95% first-pass acceptance. 24–48 hour claim turnaround. 20+ years serving Texas practices.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MD Billing Experts | Medical Billing Services in Houston, TX",
    description:
      "Houston-based medical billing and RCM for independent Texas practices.",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  authors: [{ name: "MD Billing Experts" }],
  creator: "MD Billing Experts",
  publisher: "MD Billing Experts",
  category: "Medical Billing Services",
};

// JSON-LD graph: Organization + MedicalBusiness (LocalBusiness subtype) + WebSite.
// Multiple linked entities help Google + AI search engines (ChatGPT,
// Perplexity, Gemini, Claude) understand the business as a single coherent
// record. @id values let entities cross-reference each other.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "MD Billing Experts",
      alternateName: ["MDBilling Houston", "MD Billing Houston"],
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 500,
        height: 500,
      },
      image: `${SITE_URL}/logo.png`,
      telephone: PHONE,
      email: EMAIL,
      description:
        "Houston-based medical billing and revenue cycle management company serving independent physician practices across Texas. 20+ years of experience, 95% first-pass claim acceptance, certified coders.",
      foundingLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Houston",
          addressRegion: "TX",
          addressCountry: "US",
        },
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: PHONE,
          email: EMAIL,
          contactType: "sales",
          areaServed: "US-TX",
          availableLanguage: ["English"],
        },
      ],
      // Social and third-party profile URLs — major signal for AI search
      // engines for entity disambiguation. Add LinkedIn, BBB, Clutch, etc.
      // here as they come online.
      sameAs: [
        "https://share.google/46U90uVuiCKg85ene", // Google Business Profile
        "https://www.linkedin.com/company/md-billing-experts/",
        // "https://www.bbb.org/us/tx/houston/profile/...",
      ],
    },
    {
      "@type": ["MedicalBusiness", "LocalBusiness", "ProfessionalService"],
      "@id": `${SITE_URL}/#localbusiness`,
      name: "MD Billing Experts",
      url: SITE_URL,
      telephone: PHONE,
      email: EMAIL,
      image: `${SITE_URL}/logo.png`,
      logo: `${SITE_URL}/logo.png`,
      priceRange: "$$",
      currenciesAccepted: "USD",
      paymentAccepted: ["Invoice", "ACH", "Wire Transfer"],
      // Service-area business — registered address is in Cypress, TX
      // (Greater Houston metro, Harris County). No street address shown
      // because it's not a walk-in location. Coordinates approximate the
      // Cypress, TX area to keep schema consistent with the real GBP
      // record — mismatches between site and GBP trigger "deceptive
      // content" suspensions.
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cypress",
        addressRegion: "TX",
        postalCode: "77429",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 29.9691,
        longitude: -95.6972,
      },
      // Service-area business — serves Texas + listed metros, no walk-in office.
      areaServed: [
        { "@type": "State", name: "Texas" },
        { "@type": "City", name: "Houston" },
        { "@type": "City", name: "Sugar Land" },
        { "@type": "City", name: "Katy" },
        { "@type": "City", name: "The Woodlands" },
        { "@type": "City", name: "Pearland" },
        { "@type": "City", name: "Cypress" },
        { "@type": "City", name: "Spring" },
        { "@type": "City", name: "Conroe" },
        { "@type": "City", name: "League City" },
        { "@type": "City", name: "Galveston" },
      ],
      serviceArea: {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: 29.7604,
          longitude: -95.3698,
        },
        geoRadius: 200000, // 200km — covers greater Houston metro
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "09:00",
          closes: "17:00",
        },
      ],
      knowsAbout: [
        "Medical billing",
        "Revenue cycle management",
        "Medical coding",
        "ICD-10 coding",
        "CPT coding",
        "Provider credentialing",
        "Insurance eligibility verification",
        "Denial management",
        "Accounts receivable management",
        "HIPAA compliance",
        "Medicare billing",
        "Texas Medicaid (TMHP) billing",
        "eClinicalWorks billing",
        "Athenahealth billing",
        "Internal medicine billing",
        "Pediatric billing",
        "Cardiology billing",
        "Hospitalist billing",
        "Nephrology billing",
      ],
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Free Revenue Leakage Analysis",
            description:
              "One-page diagnostic report showing three specific revenue leaks at your practice with dollar estimates. Delivered in 3 business days.",
            url: `${SITE_URL}/revenue-leakage-analysis`,
          },
          price: "0",
          priceCurrency: "USD",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Medical Billing Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Revenue Cycle Management",
              url: `${SITE_URL}/services/revenue-cycle-management`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Medical Coding",
              url: `${SITE_URL}/services/medical-coding`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Provider Credentialing & Enrollment",
              url: `${SITE_URL}/services/credentialing`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AR & Denial Management",
              url: `${SITE_URL}/services/ar-denial-management`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Eligibility Verification",
              url: `${SITE_URL}/services/eligibility-verification`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Patient Billing",
              url: `${SITE_URL}/services/patient-billing`,
            },
          },
        ],
      },
      description:
        "Medical billing and revenue cycle management services for independent physician practices in Houston and across Texas. Specialties include internal medicine, pediatrics, cardiology, hospitalist, rehabilitation, senior living, pulmonary, geriatrics, and nephrology.",
      slogan:
        "Houston-based medical billing for independent practices that want to keep more of what they earn.",
      // Real client testimonials shown on the homepage. No numeric star
      // ratings are included because clients provided written quotes only —
      // inventing ratingValue would violate Google's review guidelines and
      // risk a "deceptive content" penalty, so aggregateRating is omitted.
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Dr. Rajesh Rethnam" },
          reviewBody:
            "MD Billing has handled my billing since the day I opened my practice — going on 18 years now. They know pulmonary and sleep coding inside out, my claims go out clean, and I've never had to worry about the money side of my practice.",
          itemReviewed: { "@id": `${SITE_URL}/#localbusiness` },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Travis W. Hird" },
          reviewBody:
            "MD Billing has handled billing for me and my nurse practitioner across all of our rehab facilities for the past 4 years. Claims go out clean, nothing gets lost between locations, and I can focus on patient care instead of chasing payments.",
          itemReviewed: { "@id": `${SITE_URL}/#localbusiness` },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Dr. Balbir Chahal" },
          reviewBody:
            "For 15 years, MD Billing has handled everything — my clinic, my hospital work, and my nursing home visits. Nothing slips through the cracks, my claims go out clean, and I've never had to think twice about who's handling my revenue.",
          itemReviewed: { "@id": `${SITE_URL}/#localbusiness` },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Dr. Amit Annaminni" },
          reviewBody:
            "What sets MD Billing apart is that they took the time to learn the details of my pulmonary hospital procedures — the complex ones most billers get wrong. Over 4 years we've built a real partnership; they capture every procedure accurately and it shows in how clean my claims go out.",
          itemReviewed: { "@id": `${SITE_URL}/#localbusiness` },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Dr. Lipsen" },
          reviewBody:
            "I came to MD Billing after a bad experience with a previous biller I couldn't trust with my money. Sixteen years later, they've never once given me a reason to worry — every dollar is accounted for, the reporting is transparent, and I finally sleep at night.",
          itemReviewed: { "@id": `${SITE_URL}/#localbusiness` },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "MD Billing Experts",
      description:
        "Medical billing and revenue cycle management for independent Texas practices.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
