import type { Metadata } from "next"
import { Adamina, Castoro_Titling } from "next/font/google"
import { SpeedInsights } from '@vercel/speed-insights/next'
import "./globals.css"

const adamina = Adamina({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-adamina"
})

const castoro = Castoro_Titling({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-castoro"
})

export const metadata: Metadata = {
  title: "The Goddess Of Nails",
  description: "Professional nail care",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${adamina.variable} ${castoro.variable}`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
