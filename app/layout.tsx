import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@/components/analytics"
import CustomCursor from "@/components/custom-cursor"
import ClientLayout from "./client"
import { Suspense } from "react"

export const metadata: Metadata = {
  metadataBase: new URL("https://kimhorp.github.io/portfolio"),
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
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Phoeurn Kimhor | Data Science Student",
    description:
      "Portfolio of Phoeurn Kimhor, a data science student specializing in machine learning, statistical modeling, and turning data into actionable insights.",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Suspense>
        <ClientLayout>{children}</ClientLayout>
      </Suspense>
      <CustomCursor />
      <Analytics />
    </>
  )
}


import './globals.css'