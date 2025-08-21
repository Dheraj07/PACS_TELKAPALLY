import type React from "react"
import type { Metadata } from "next"
import { Inter, Merriweather } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-merriweather",
})

export const metadata: Metadata = {
  title: "PACS Telkapally - Primary Agriculture Cooperative Credit Society Ltd.",
  description:
    "Official website of Primary Agriculture Cooperative Credit Society Ltd., Telkapally. Established 1987, serving agricultural community with credit services, agricultural inputs, and government initiatives.",
  keywords:
    "PACS, Telkapally, Agriculture, Cooperative, Credit Society, Telangana, Farmers, Agricultural Loans, Government Services",
  authors: [{ name: "PACS Telkapally" }],
  creator: "PACS Telkapally",
  publisher: "Primary Agriculture Cooperative Credit Society Ltd.",
  robots: "index, follow",
  openGraph: {
    title: "PACS Telkapally - Primary Agriculture Cooperative Credit Society Ltd.",
    description: "Official government website serving agricultural community since 1987",
    type: "website",
    locale: "en_IN",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
