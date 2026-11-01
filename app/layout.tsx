import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

// NEW – local, self-hosted fonts
import { Fira_Code, VT323, Permanent_Marker } from "next/font/google"

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

const vt323 = VT323({
  subsets: ["latin"],
  variable: "--font-vt323",
  weight: "400",
  display: "swap",
})

const brush = Permanent_Marker({
  subsets: ["latin"],
  variable: "--font-brush",
  weight: "400",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Zakaria Goumri - Backend Software Engineer Portfolio",
  description:
    "Portfolio of Zakaria Goumri, Backend Software Engineer with 2+ years of experience in Node.js, NestJS, and PostgreSQL. Specialized in microservices architecture and scalable systems.",
    generator: 'v0.app',
  icons: { icon: "/itachi.png" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${firaCode.variable} ${vt323.variable} ${brush.variable}`}>
      <body className="font-mono bg-[#0d0b10] text-[#f7d6c1] antialiased">{children}</body>
    </html>
  )
}
