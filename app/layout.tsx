import React from "react"
import type { Metadata } from 'next'
import { Inter, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/header'
import { ScrollToTop } from '@/components/scroll-to-top'
import './globals.css'
// Header is an async server component — it must live here in the layout,
// NOT inside any "use client" page. All pages share this single instance.

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans',
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Sajawat Interiors | Pokhara',
  description: 'Immersive interior design for homes, cafés, offices, and hospitality spaces in Pokhara, Nepal.',
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-BXFvUsoRqPfmQg9wVzT7VpQnkxJzMn.png',
    shortcut: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-BXFvUsoRqPfmQg9wVzT7VpQnkxJzMn.png',
    apple: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-BXFvUsoRqPfmQg9wVzT7VpQnkxJzMn.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${dmSans.variable} font-sans antialiased bg-background text-foreground`}>
        <Header />
        {children}
        <Analytics />
        <ScrollToTop />
      </body>
    </html>
  )
}
