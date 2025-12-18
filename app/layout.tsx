import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _playfair = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "The Wedding Of Rizky & Dinda - Ringvitation",
  description:
    "Undangan pernikahan Rizky Pratama & Dinda Permatasari - Minggu, 12 Oktober 2025 di Gedung Joglo Belawan, Purwakarta",
  generator: "v0.app",
  keywords: ["undangan pernikahan", "wedding invitation", "Rizky", "Dinda", "Purwakarta", "online invitation"],
  openGraph: {
    title: "The Wedding Of Rizky & Dinda",
    description: "Undangan pernikahan Rizky Pratama & Dinda Permatasari - Minggu, 12 Oktober 2025",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#f43f5e",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`font-sans antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
