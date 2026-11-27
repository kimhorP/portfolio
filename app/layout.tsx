import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@/components/analytics"
import ClientLayout from "./client"
import { Suspense } from "react"
import { SITE_URL } from "@/lib/site"

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Phoeurn Kimhor | Data Science Student",
  description:
    "Portfolio of Phoeurn Kimhor, a data science student specializing in machine learning, statistical modeling, and turning data into actionable insights.",
  keywords: [
    "Phoeurn Kimhor",
    "Data Science",
    "Machine Learning",
    "Python",
    "Statistical Modeling",
    "NLP",
    "Data Analysis",
  ],
  authors: [{ name: "Phoeurn Kimhor" }],
  creator: "Phoeurn Kimhor",
  icons: {
    icon: [{ url: `${base}/favicon.png`, type: "image/png" }],
    apple: [{ url: `${base}/apple-touch-icon.png` }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Phoeurn Kimhor | Data Science Student",
    description:
      "Portfolio of Phoeurn Kimhor, a data science student specializing in machine learning, statistical modeling, and turning data into actionable insights.",
    url: "/",
    siteName: "Phoeurn Kimhor Portfolio",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Phoeurn Kimhor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Phoeurn Kimhor | Data Science Student",
    description:
      "Portfolio of Phoeurn Kimhor, a data science student specializing in machine learning, statistical modeling, and turning data into actionable insights.",
    images: ["/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.dev'
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Phoeurn Kimhor",
  jobTitle: "Data Science Student",
  description: "Data science student specializing in machine learning, statistical modeling, and data analysis.",
  url: SITE_URL,
  sameAs: [
    "https://github.com/kimhorP",
    "https://www.linkedin.com/in/kimhor-phoeurn",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Suspense>
        <ClientLayout>{children}</ClientLayout>
      </Suspense>
      <Analytics />
    </>
  )
}


import './globals.css'